import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { MapPin, Package, Sparkles } from "lucide-react";

const highlights = [
  {
    title: "Immersive Selection",
    description: "Explore interactive showcases that bring every finish, accessory, and configuration to life in 3D.",
    icon: Sparkles,
  },
  {
    title: "Curated Collections",
    description: "Shop futuristic wearables, optics, audio gear, control rigs, drones, and more—handpicked for enthusiasts.",
    icon: Package,
  },
  {
    title: "Nationwide Delivery",
    description: "From Lusaka to the Copperbelt and beyond, concierge couriers deliver anywhere in the country.",
    icon: MapPin,
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="absolute inset-x-0 -top-32 h-72 gradient-glow pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <Badge className="uppercase tracking-[0.2em] bg-primary/20 text-primary border-primary/40">
            How Nexus Works
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            From Virtual Showroom to Delivery At Your Door
          </h2>
          <p className="text-lg text-muted-foreground">
            We blend cinematic visuals with concierge logistics so you can shop futuristic tech without leaving home.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {highlights.map(({ title, description, icon: Icon }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-border/60 bg-secondary/80 p-8 backdrop-blur-xl">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


