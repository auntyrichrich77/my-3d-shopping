import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Martha K.",
    title: "VR Retailer · Lusaka",
    quote:
      "The immersive previews help my clients choose accessories before launch day. Checkout is seamless and the delivery team handles every detail.",
    rating: 5,
  },
  {
    name: "Tinashe M.",
    title: "Drone Photographer · Ndola",
    quote:
      "I can inspect every drone component before I buy. Nexus delivered to my door in the Copperbelt within 48 hours.",
    rating: 5,
  },
  {
    name: "Grace L.",
    title: "Tech Enthusiast · Livingstone",
    quote:
      "Being able to compare finishes in 3D saved me so much time. The concierge follow-up call made sure I was set up perfectly.",
    rating: 4,
  },
];

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-24 bg-secondary/40">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col items-center gap-4 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-2 text-sm text-muted-foreground">
            <Quote className="h-4 w-4 text-primary" />
            Verified Experiences
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold">What Explorers Are Saying</h2>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Nexus members across Zambia trust our futuristic retail journeys, from first preview to doorstep delivery.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map(({ name, title, quote, rating }, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-border/60 bg-background/70 p-8 backdrop-blur">
                <div className="mb-4 flex items-center gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className={`h-4 w-4 ${starIndex < rating ? "fill-primary/80" : "text-muted-foreground"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{quote}</p>
                <div className="mt-6">
                  <p className="text-base font-semibold text-foreground">{name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


