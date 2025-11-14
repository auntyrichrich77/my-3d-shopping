import { useMemo, useState } from "react";
import { ShoppingCart, Search, Minus, Plus, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { allProducts } from "@/data/sections";
import { useCart } from "@/context/CartContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const experienceCopy = {
  ar: {
    title: "Augmented Reality",
    description:
      "Project holographic product previews into your space with millimeter accuracy and spatial audio cues.",
  },
  vr: {
    title: "Immersive VR",
    description:
      "Traverse a volumetric showroom filled with interactive stations, smart mirrors, and real-time lighting.",
  },
  holo: {
    title: "Holographic Hub",
    description:
      "Summon a 360° hologram to manipulate materials, finishes, and accessories with hand gestures.",
  },
};

const paymentOptions = [
  { value: "airtel", label: "Airtel Money" },
  { value: "mtn", label: "MTN MoMo" },
  { value: "zamtel", label: "Zamtel Kwacha" },
];

const checkoutInitialState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  deliveryNotes: "",
  paymentMethod: paymentOptions[0].value,
  paymentAccount: "",
};

export const Header = () => {
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [experienceMode, setExperienceMode] = useState("ar");
  const [ambience, setAmbience] = useState(60);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState(checkoutInitialState);

  const {
    items: cartItems,
    totalItems,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    addToCart,
  } = useCart();

  const productCatalog = useMemo(() => allProducts, []);

  const ambienceGradient = useMemo(
    () =>
      `linear-gradient(135deg, hsla(190, 95%, 55%, ${ambience / 100}), hsla(280, 85%, 60%, ${
        ambience / 120
      }))`,
    [ambience],
  );

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);

    if (!value.trim()) {
      setSearchResult(null);
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();

    if (!query) {
      setSearchResult(null);
      return;
    }

    const match = productCatalog.find((product) =>
      product.name.toLowerCase().includes(query.toLowerCase()),
    );

    if (match) {
      setSearchResult({ status: "found", product: match, term: query });
    } else {
      setSearchResult({ status: "not-found", term: query });
    }
  };

  const handleClearSearch = () => {
    setSearchTerm("");
    setSearchResult(null);
  };

  const handleLaunchExperience = () => {
    toast.success(`Launching ${experienceCopy[experienceMode].title} with ambience ${ambience}%`);
    setExperienceOpen(false);
  };

  const handleQuickAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleCheckoutFieldChange = (field) => (event) => {
    const value = event?.target?.value ?? event;
    setCheckoutForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCheckoutOpenChange = (open) => {
    setCheckoutOpen(open);
    if (!open) {
      setCheckoutForm(checkoutInitialState);
    }
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    const requiredFields = ["name", "phone", "address", "paymentAccount"];
    const missingField = requiredFields.find((field) => !checkoutForm[field].trim());

    if (missingField) {
      toast.error("Please complete all required fields to continue.");
      return;
    }

    toast.success(
      `Thanks ${checkoutForm.name}! We'll process your ${checkoutForm.paymentMethod.toUpperCase()} payment shortly.`,
    );
    clearCart();
    handleCheckoutOpenChange(false);
    setCartOpen(false);
  };

  const renderSearchResult = (variant = "desktop") => {
    if (!searchResult) {
      return null;
    }

    const containerClass =
      variant === "mobile"
        ? "mt-4 rounded-2xl border border-border/60 bg-background/95 p-4 shadow-xl backdrop-blur"
        : "absolute left-0 right-0 top-full mt-2 rounded-2xl border border-border/60 bg-background/95 p-4 shadow-xl backdrop-blur";
    const imageSizeClass = variant === "mobile" ? "h-20 w-20" : "h-16 w-16";

    if (searchResult.status === "found") {
      const previewImage = searchResult.product.images?.[0];
      return (
        <div className={containerClass} aria-live="assertive">
          <div className="flex items-center gap-4">
            <div className={`${imageSizeClass} overflow-hidden rounded-xl border border-border/60 bg-secondary/60`}>
              {previewImage ? (
                <img
                  src={previewImage}
                  alt={`${searchResult.product.name} preview`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                  No preview
                </div>
              )}
            </div>
            <div className="flex-1 space-y-2">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {searchResult.product.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  Available · ${searchResult.product.price} · {searchResult.product.sectionTitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="border-border/60 bg-background/80 backdrop-blur"
                >
                  <a href="#products">View in collections</a>
                </Button>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => handleQuickAddToCart(searchResult.product)}
                >
                  Add to cart
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-muted-foreground hover:text-primary"
                  onClick={handleClearSearch}
                >
                  Clear
                </Button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={containerClass} aria-live="assertive">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">
              {`"${searchResult.term}" is currently unavailable`}
            </p>
            <p className="text-xs text-muted-foreground">
              Try another query or browse our featured drops below.
            </p>
          </div>
          <Button
            size="sm"
            variant="ghost"
            className="text-muted-foreground hover:text-primary"
            onClick={handleClearSearch}
          >
            Dismiss
          </Button>
        </div>
      </div>
    );
  };

  const renderCartContent = () => {
    if (cartItems.length === 0) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-4 text-center text-muted-foreground">
          <ShoppingCart className="h-10 w-10" />
          <div>
            <p className="text-sm font-semibold text-foreground">Your cart is empty</p>
            <p className="text-xs">Browse the collections and add products to begin checkout.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setCartOpen(false)}>
            Explore products
          </Button>
        </div>
      );
    }

    return (
      <div className="flex h-full flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto pr-2">
          {cartItems.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="rounded-2xl border border-border/60 bg-background/70 p-4 backdrop-blur"
            >
              <div className="flex items-start gap-3">
                <div className="h-16 w-16 overflow-hidden rounded-xl border border-border/50 bg-secondary/60">
                  <img
                    src={product.images?.[0]}
                    alt={`${product.name} thumbnail`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {product.sectionTitle} · ${product.price}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => removeFromCart(product.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Remove {product.name}</span>
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-3 py-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                        <span className="sr-only">Decrease quantity</span>
                      </Button>
                      <span className="text-sm font-medium">{quantity}</span>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                        <span className="sr-only">Increase quantity</span>
                      </Button>
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      ${(product.price * quantity).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-4 rounded-2xl border border-border/60 bg-secondary/80 p-4 backdrop-blur">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold text-foreground">
              ${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Taxes and shipping calculated at checkout. Unlock concierge delivery with the Access Pass.
          </p>
          <div className="flex flex-col gap-2">
            <Button
              className="w-full bg-primary hover:bg-primary/90"
              onClick={() => {
                setCartOpen(false);
                handleCheckoutOpenChange(true);
              }}
            >
              Proceed to checkout
            </Button>
            <Button variant="ghost" className="w-full text-muted-foreground hover:text-primary" onClick={clearCart}>
              Clear cart
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="container mx-auto px-4 h-20 flex items-center gap-6">
        <motion.a
          href="#top"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        >
          NEXUS
        </motion.a>

        <div className="hidden md:flex flex-1 justify-center">
          <form
            onSubmit={handleSearchSubmit}
            className="relative w-full max-w-md"
            role="search"
            aria-label="Product search"
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search immersive gear, drops, or collections"
              className="bg-secondary/60 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-primary/60"
            />
            <span className="sr-only" aria-live="polite">
              {searchResult?.status === "found"
                ? `${searchResult.product.name} is available.`
                : searchResult?.status === "not-found"
                  ? `${searchResult.term} is not available.`
                  : ""}
            </span>
            {renderSearchResult("desktop")}
          </form>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <NavigationMenu className="hidden md:flex rounded-full border border-border/60 bg-background/60 px-1 py-1 backdrop-blur-xl">
            <NavigationMenuList className="flex items-center gap-1 text-sm font-medium">
              {[
                { href: "#products", label: "Products" },
                { href: "#featured", label: "Featured" },
                { href: "#about", label: "About" },
              ].map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink
                    href={link.href}
                    className="inline-flex items-center rounded-full px-4 py-2 text-foreground/80 transition-colors hover:bg-primary/10 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <Dialog open={experienceOpen} onOpenChange={setExperienceOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="hidden md:inline-flex border-border/60 bg-background/60 backdrop-blur hover:border-primary/60"
              >
                Interactive Mode
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl border-border/70 bg-secondary/90 backdrop-blur-xl">
              <DialogHeader>
                <DialogTitle>Launch Interactive Experience</DialogTitle>
                <DialogDescription>
                  Choose how you want to explore NEXUS products and fine-tune the mood lighting before you enter.
                </DialogDescription>
              </DialogHeader>

              <Tabs
                value={experienceMode}
                onValueChange={setExperienceMode}
                className="space-y-6"
              >
                <TabsList className="grid grid-cols-3">
                  <TabsTrigger value="ar">AR Studio</TabsTrigger>
                  <TabsTrigger value="vr">VR Voyage</TabsTrigger>
                  <TabsTrigger value="holo">Holo Hub</TabsTrigger>
                </TabsList>
                {Object.entries(experienceCopy).map(([key, value]) => (
                  <TabsContent key={key} value={key}>
                    <div className="rounded-2xl border border-border/60 bg-background/40 p-6">
                      <h3 className="text-xl font-semibold">{value.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Ambient Glow</span>
                  <span className="text-sm font-semibold text-primary">{ambience}%</span>
                </div>
                <Slider
                  value={[ambience]}
                  max={100}
                  step={5}
                  onValueChange={(value) => setAmbience(value[0])}
                />
                <div
                  className="h-20 rounded-2xl border border-border/60"
                  style={{ backgroundImage: ambienceGradient }}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="ghost" onClick={() => setExperienceOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleLaunchExperience} className="bg-primary hover:bg-primary/90">
                  Launch Experience
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-foreground/80 hover:text-primary"
              >
            <Search className="h-5 w-5" />
          </Button>
            </SheetTrigger>
            <SheetContent side="top" className="border-border/60 bg-background/95 backdrop-blur-xl">
              <div className="space-y-6 pb-6">
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative"
                  role="search"
                  aria-label="Product search"
                >
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder="Search immersive gear, drops, or collections"
                    className="bg-secondary/60 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-primary/60"
                  />
                  {renderSearchResult("mobile")}
                </form>
                <div className="flex flex-col gap-3">
                  {[
                    { href: "#products", label: "Products" },
                    { href: "#featured", label: "Featured" },
                    { href: "#about", label: "About" },
                  ].map((link) => (
                    <a
                      key={`mobile-${link.href}`}
                      href={link.href}
                      className="rounded-full border border-border/60 px-4 py-3 text-center text-sm font-semibold text-foreground/80 transition-all hover:border-primary/60 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <Button
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => setExperienceOpen(true)}
                >
                  Interactive Mode
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          <Sheet open={cartOpen} onOpenChange={setCartOpen}>
            <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="relative text-foreground/80 hover:text-primary"
          >
            <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
                <span className="sr-only">Open cart</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex h-full w-full flex-col gap-6 border-border/80 bg-background/95 px-6 py-8 text-left sm:max-w-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Cart</p>
                  <h2 className="text-2xl font-semibold text-foreground">Ready for checkout</h2>
                </div>
                {totalItems > 0 && (
                  <span className="rounded-full border border-border/60 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {totalItems} item{totalItems === 1 ? "" : "s"}
              </span>
            )}
              </div>
              {renderCartContent()}
            </SheetContent>
          </Sheet>

          <Dialog open={checkoutOpen} onOpenChange={handleCheckoutOpenChange}>
            <DialogContent className="max-w-2xl border-border/70 bg-background/95 backdrop-blur-xl max-h-[90vh] overflow-y-auto sm:max-h-[85vh]">
              <DialogHeader>
                <DialogTitle className="text-2xl font-semibold">Secure Your Order</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Provide your delivery details and preferred payment channel. A concierge will confirm once your
                  transfer is received.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="checkout-name">Full name *</Label>
                    <Input
                      id="checkout-name"
                      placeholder="Jane Doe"
                      value={checkoutForm.name}
                      onChange={handleCheckoutFieldChange("name")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="checkout-email">Email</Label>
                    <Input
                      id="checkout-email"
                      type="email"
                      placeholder="jane@nexus.io"
                      value={checkoutForm.email}
                      onChange={handleCheckoutFieldChange("email")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="checkout-phone">Phone number *</Label>
                    <Input
                      id="checkout-phone"
                      placeholder="+260 XXX XXX XXX"
                      value={checkoutForm.phone}
                      onChange={handleCheckoutFieldChange("phone")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="checkout-city">City / Province</Label>
                    <Input
                      id="checkout-city"
                      placeholder="Lusaka, Zambia"
                      value={checkoutForm.city}
                      onChange={handleCheckoutFieldChange("city")}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="checkout-address">Delivery address *</Label>
                  <Textarea
                    id="checkout-address"
                    placeholder="Apartment, street, building or business details"
                    value={checkoutForm.address}
                    onChange={handleCheckoutFieldChange("address")}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Preferred payment method *</Label>
                  <RadioGroup
                    value={checkoutForm.paymentMethod}
                    onValueChange={handleCheckoutFieldChange("paymentMethod")}
                    className="md:grid-cols-3"
                  >
                    {paymentOptions.map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/80 px-4 py-3 transition hover:border-primary/60"
                      >
                        <RadioGroupItem value={option.value} id={`pay-${option.value}`} />
                        <Label htmlFor={`pay-${option.value}`} className="text-sm font-medium">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="checkout-account">
                    Mobile wallet number / payment reference *
                  </Label>
                  <Input
                    id="checkout-account"
                    placeholder="e.g. 097XXXXXXXX"
                    value={checkoutForm.paymentAccount}
                    onChange={handleCheckoutFieldChange("paymentAccount")}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="checkout-delivery-notes">Delivery notes</Label>
                  <Textarea
                    id="checkout-delivery-notes"
                    placeholder="Gate instructions, delivery window, or concierge contact."
                    value={checkoutForm.deliveryNotes}
                    onChange={handleCheckoutFieldChange("deliveryNotes")}
                  />
                </div>

                <DialogFooter className="flex items-center justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => handleCheckoutOpenChange(false)}
                    className="text-muted-foreground hover:text-primary"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    Confirm order
          </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

        </div>
      </div>
    </motion.header>
  );
};
