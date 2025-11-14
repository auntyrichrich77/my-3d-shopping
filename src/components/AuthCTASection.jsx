import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { LogIn, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export const AuthCTASection = () => {
  return (
    <section id="auth" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-border/60 bg-secondary/80 p-12 text-center backdrop-blur"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-accent/10 to-transparent" />
          <div className="relative z-10 space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Join The Nexus</p>
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
              Log In or Create An Account To Unlock Concierge Checkout
            </h2>
            <p className="mx-auto max-w-2xl text-base text-muted-foreground">
              Save your immersive experiences, sync carts across devices, and access members-only drops tailored to your
              preferences.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 glow-primary" asChild>
                <Link to="/login">
                  <LogIn className="mr-2 h-5 w-5" />
                  Log In
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/60 text-primary hover:bg-primary/10" asChild>
                <Link to="/signup">
                  <UserPlus className="mr-2 h-5 w-5" />
                  Create Account
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


