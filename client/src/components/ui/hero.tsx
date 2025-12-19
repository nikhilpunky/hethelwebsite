import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/luxury_black_matte_hero_background_with_teal_glow.png";

function Hero() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-background flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-transparent to-black" />

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-6"
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-9xl tracking-[0.2em] text-foreground uppercase mix-blend-overlay opacity-90">
            Hethel
          </h1>
          <h2 className="font-serif text-2xl md:text-3xl text-primary/80 tracking-widest mt-2 uppercase">
            Perfume
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.5 }}
          className="relative inline-block mt-8"
        >
          <span className="font-serif italic text-3xl md:text-5xl text-white/90">
            Luxury in Every Drop
          </span>
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 animate-shimmer" style={{ backgroundSize: "200% 100%" }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16"
        >
          <div className="h-16 w-[1px] bg-gradient-to-b from-primary/0 via-primary to-primary/0 mx-auto" />
        </motion.div>
      </div>
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen" />
    </div>
  );
}

export default Hero;
