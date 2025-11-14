import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const productImages = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
  "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80",
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",
  "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
  "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80",
  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
  "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=400&q=80",
];

export const Scene3D = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full flex flex-col justify-center gap-8 overflow-hidden">
      {/* Top row - scrolling left to right */}
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{
            x: ["-100%", "0%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...productImages, ...productImages].map((img, index) => (
            <div
              key={`top-${index}`}
              className="flex-shrink-0 w-48 h-48 rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/20"
            >
              <img
                src={img}
                alt="Product"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Middle row - scrolling right to left */}
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{
            x: ["0%", "-100%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...productImages, ...productImages].map((img, index) => (
            <div
              key={`middle-${index}`}
              className="flex-shrink-0 w-48 h-48 rounded-2xl overflow-hidden shadow-2xl border-2 border-accent/20"
            >
              <img
                src={img}
                alt="Product"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom row - scrolling left to right (slower) */}
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{
            x: ["-100%", "0%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...productImages, ...productImages].map((img, index) => (
            <div
              key={`bottom-${index}`}
              className="flex-shrink-0 w-48 h-48 rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/30"
            >
              <img
                src={img}
                alt="Product"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>
      <div className="flex justify-end">
        <Button
          size="icon"
          variant="outline"
          className="rounded-full border-border/60 bg-background/70 backdrop-blur hover:border-primary/60"
          onClick={() => navigate("/products")}
        >
          <Compass className="h-5 w-5 text-primary" />
          <span className="sr-only">Explore products</span>
        </Button>
      </div>
    </div>
  );
};
