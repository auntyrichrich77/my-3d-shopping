import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const ProductCard = ({ name, price, image, index, onAddToCart }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="glass group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative h-64 overflow-hidden"
        >
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
        
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2">{name}</h3>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">${price}</span>
            <Button
              onClick={onAddToCart}
              size="icon"
              className="bg-primary hover:bg-primary/90 glow-primary"
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
