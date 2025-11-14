import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { sections as sectionData } from "@/data/sections";
import { useCart } from "@/context/CartContext";
import { ScrollArea } from "@/components/ui/scroll-area";

const getSectionImages = (products) => products.flatMap((product) =>
  product.images.map((src, index) => ({
    src,
    alt: `${product.name} gallery image ${index + 1}`,
    product,
  })),
);

export const ProductsGrid = () => {
  const [openSection, setOpenSection] = useState(null);
  const { addToCart } = useCart();

  const sections = useMemo(
    () =>
      sectionData.map((section) => ({
        ...section,
        images: getSectionImages(section.products),
      })),
    [],
  );

  const handleAddToCart = (product, section) => {
    addToCart({
      ...product,
      sectionTitle: section.title,
      badge: section.badge,
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <section id="products" className="py-24 relative">
      <div className="absolute inset-x-0 -top-40 h-80 gradient-glow pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 uppercase tracking-[0.2em] bg-primary/20 text-primary border-primary/40">
            Curated Sections
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Explore the <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">NEXUS Lab</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Tap a collection to enter an immersive gallery of every angle, finish, and configuration.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {sections.map((section, sectionIndex) => {
            const isOpen = openSection === section.id;
            const previewImages = section.images.slice(0, 6);

            return (
              <Dialog
                key={section.id}
                open={isOpen}
                onOpenChange={(open) => setOpenSection(open ? section.id : null)}
              >
                <DialogContent className="max-w-5xl bg-secondary/90 backdrop-blur-xl border border-border/60 space-y-6 max-h-[90vh] overflow-hidden">
                  <ScrollArea className="h-full max-h-[75vh] pr-4">
                    <div className="flex flex-col gap-6 pb-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <DialogClose asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
                          >
                            <ArrowLeft className="h-4 w-4" />
                            Return to collections
                          </Button>
                        </DialogClose>
                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground/80">
                          <Sparkles className="h-3.5 w-3.5" />
                          Immersive Preview
                        </div>
                      </div>
                      <DialogHeader>
                        <DialogTitle className="text-3xl font-semibold">{section.title}</DialogTitle>
                        <DialogDescription className="text-base text-muted-foreground">
                          {section.description}
                        </DialogDescription>
                      </DialogHeader>

                      <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
                        <div className="relative">
                          <Carousel opts={{ align: "start", loop: true }}>
                            <CarouselContent>
                              {section.images.map(({ src, alt, product }, imageIndex) => (
                                <CarouselItem key={`${section.id}-${imageIndex}`}>
                                  <div className="relative aspect-video overflow-hidden rounded-3xl border border-border/40 bg-secondary/60">
                                    <img
                                      src={src}
                                      alt={alt}
                                      className="h-full w-full object-cover"
                                      loading="lazy"
                                    />
                                    <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-black/60 px-4 py-2 text-sm text-white backdrop-blur">
                                      {product.name} · ${product.price}
                                    </div>
                                  </div>
                                </CarouselItem>
                              ))}
                            </CarouselContent>
                            <CarouselPrevious className="hidden sm:flex border-border/60 bg-background/80 backdrop-blur" />
                            <CarouselNext className="hidden sm:flex border-border/60 bg-background/80 backdrop-blur" />
                          </Carousel>
                        </div>

                        <div className="flex flex-col gap-4">
                          {section.products.map((product) => (
                            <div
                              key={product.name}
                              className="rounded-2xl border border-border/50 bg-background/40 p-4"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-lg font-semibold">{product.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {section.badge} signature drop
                                  </p>
                                </div>
                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${section.highlight}`}>
                                  ${product.price}
                                </span>
                              </div>
                              <div className="mt-4 grid grid-cols-3 gap-2">
                                {product.images.map((src, thumbIndex) => (
                                  <button
                                    key={`${product.name}-thumb-${thumbIndex}`}
                                    type="button"
                                    className="group relative aspect-square overflow-hidden rounded-xl border border-border/40"
                                    onClick={() => {
                                      setOpenSection(section.id);
                                    }}
                                  >
                                    <img
                                      src={src}
                                      alt={`${product.name} thumbnail ${thumbIndex + 1}`}
                                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                      loading="lazy"
                                    />
                                  </button>
                                ))}
                              </div>
                              <Button
                                variant="ghost"
                                className="mt-4 w-full border border-dashed border-border/60"
                                onClick={() => handleAddToCart(product, section)}
                              >
                                Add {product.name} to cart
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                  <DialogFooter className="flex justify-end">
                    <DialogClose asChild>
                      <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                        Close preview
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>

                <motion.button
                  type="button"
                  onClick={() => setOpenSection(section.id)}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: sectionIndex * 0.1 }}
                  className={`group relative overflow-hidden rounded-3xl border px-6 py-8 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 ${section.accentClass}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-background/40 via-background/10 to-transparent" />
                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                      <Badge className="uppercase tracking-[0.2em] bg-black/40 text-white border-white/20">
                        {section.badge}
                      </Badge>
                      <span className="text-sm text-muted-foreground">Tap to explore</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-semibold">{section.title}</h3>
                      <p className="mt-2 text-muted-foreground">{section.description}</p>
                    </div>

                    <div className="relative rounded-2xl border border-border/40 bg-background/40 p-4">
                      <motion.div
                        className="flex gap-4"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
                      >
                        {[...previewImages, ...previewImages].map((image, imageIndex) => (
                          <div
                            key={`${section.id}-preview-${imageIndex}`}
                            className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-2xl border border-border/50"
                          >
                            <img
                              src={image.src}
                              alt={image.alt}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          </div>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </motion.button>
              </Dialog>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group relative overflow-hidden rounded-3xl border border-border/60 bg-secondary/80 p-8 shadow-xl backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-accent/10 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <Badge className="flex items-center gap-2 bg-primary/20 text-primary">
                  <ShieldCheck className="h-4 w-4" />
                  Nexus Trust
                </Badge>
                <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Concierge Tier
                </span>
              </div>
              <div>
                <h3 className="text-3xl font-semibold leading-tight text-foreground">
                  Elevate Your Shopping Ritual
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Enjoy white-glove delivery, adaptive fit calibration, and lifetime firmware upgrades. Join the NEXUS Access Pass for private showroom immersions and limited edition drops.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Immersion score", value: "98%" },
                  { label: "Concierge cities", value: "42" },
                  { label: "Member retention", value: "92%" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border/50 bg-background/50 p-4 text-center transition-all group-hover:border-primary/40 group-hover:text-primary"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
                    <p className="mt-2 text-xl font-semibold">{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button className="bg-primary hover:bg-primary/90">
                  Join Access Pass
                </Button>
                <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                  Schedule virtual concierge
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
