import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useState } from "react";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";

interface ProductCardProps {
  id: string;
  name: string;
  tagline: string;
  image: string;
  price: string;
  description: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
}

export function ProductCard({ name, tagline, image, price, description, notes }: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <motion.div 
          whileHover={{ y: -10 }}
          className="group relative cursor-pointer"
        >
          <div className="glass-panel p-6 rounded-sm h-full flex flex-col items-center justify-between overflow-hidden transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-[0_0_40px_rgba(0,255,255,0.05)]">
            
            {/* Image Container */}
            <div className="relative w-full aspect-square mb-6 flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <img
                src={image}
                alt={name}
                loading="lazy"
                className="w-full h-full object-contain relative z-10 drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Text Content */}
            <div className="text-center w-full z-10 space-y-2">
              <h3 className="font-display text-xl tracking-widest text-foreground group-hover:text-primary transition-colors duration-300">
                {name}
              </h3>
              <p className="font-serif text-muted-foreground italic text-sm">
                {tagline}
              </p>
              
              <div className="pt-4 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                <span className="text-xs uppercase tracking-[0.2em] border-b border-primary/50 pb-1 text-primary/80">
                  View Details
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </DialogTrigger>

      <DialogContent className="max-w-4xl bg-black/95 border-white/10 p-0 overflow-hidden shadow-2xl backdrop-blur-xl">
        <VisuallyHidden.Root>
            <DialogTitle>{name} Details</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
        </VisuallyHidden.Root>
        <div className="grid md:grid-cols-2 h-full">
          {/* Left: Image */}
          <div className="relative bg-gradient-to-b from-gray-900 to-black p-12 flex items-center justify-center">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
             <img src={image} alt={name} loading="lazy" className="w-full max-w-sm drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative z-10" />
          </div>

          {/* Right: Details */}
          <div className="p-8 md:p-12 flex flex-col justify-center space-y-8 bg-black/50">
            <div>
              <h2 className="font-display text-3xl md:text-5xl text-white tracking-wider mb-2">{name}</h2>
              <p className="font-serif italic text-primary/70 text-lg">{tagline}</p>
            </div>

            <p className="font-sans text-gray-400 leading-relaxed font-light">
              {description}
            </p>

            <div className="space-y-6 border-t border-white/5 pt-6">
              <div className="grid grid-cols-[100px_1fr] items-baseline gap-4">
                <span className="text-xs uppercase tracking-widest text-primary/60 font-semibold">Top Notes</span>
                <span className="font-serif text-gray-300">{notes.top}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] items-baseline gap-4">
                <span className="text-xs uppercase tracking-widest text-primary/60 font-semibold">Heart Notes</span>
                <span className="font-serif text-gray-300">{notes.heart}</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] items-baseline gap-4">
                <span className="text-xs uppercase tracking-widest text-primary/60 font-semibold">Base Notes</span>
                <span className="font-serif text-gray-300">{notes.base}</span>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <span className="font-display text-2xl text-white">{price}</span>
              <Button disabled className="bg-primary/20 text-primary hover:bg-primary/30 border border-primary/20 tracking-widest uppercase text-xs px-8 py-6">
                Coming Soon
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
