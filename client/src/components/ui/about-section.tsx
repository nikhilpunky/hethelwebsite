import { motion } from "framer-motion";

function AboutSection() {
  return (
    <section className="py-32 px-4 bg-gradient-to-b from-black to-gray-950 relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="space-y-8">
            <h2 className="font-display text-4xl md:text-6xl text-white leading-tight">
              Where Mystery <br /> Meets <span className="text-primary italic font-serif">Luxury</span>
            </h2>
            <div className="h-1 w-24 bg-primary" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="space-y-6 text-lg font-light text-gray-300 leading-relaxed"
        >
          <p>
            <span className="text-primary font-serif italic text-2xl mr-1">Hethel</span> was born from a desire to capture the uncapturable. The fleeting moment of a stolen glance, the silence of midnight, the electric charge of attraction.
          </p>
          <p>
            We do not create perfumes; we distill emotions into liquid form. Our scents are designed for those who walk in confidence and leave an unforgettable impression.
          </p>
          <p>
            Crafted with rare ingredients sourced from the most exclusive corners of the world, every bottle is a testament to the art of perfumery. Dark, sensual, and undeniably premium.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
