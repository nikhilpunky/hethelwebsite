import { ProductCard } from "./product-card";
import { motion } from "framer-motion";
import bottle1 from "@assets/generated_images/luxury_perfume_bottle_black_and_teal.png";
import bottle2 from "@assets/generated_images/luxury_perfume_bottle_noir_edition.png";
import bottle3 from "@assets/generated_images/luxury_perfume_bottle_midnight_oud.png";

const products = [
  {
    id: "1",
    name: "Midnight Azure",
    tagline: "The Scent of Deep Waters",
    price: "$280.00",
    image: bottle1,
    description: "An aquatic mystery wrapped in velvet darkness. Midnight Azure captures the essence of a moonlit ocean, blending cool freshness with deep, sensual warmth.",
    notes: {
      top: "Bergamot, Sea Salt, Black Pepper",
      heart: "Blue Lotus, Iris, Driftwood",
      base: "Ambergris, Musk, Tonka Bean"
    }
  },
  {
    id: "2",
    name: "Velvet Noir",
    tagline: "Elegance in the Shadows",
    price: "$320.00",
    image: bottle2,
    description: "A bold statement of power and refinement. Velvet Noir is designed for the night, leaving a trail of undeniable charisma and sophistication.",
    notes: {
      top: "Saffron, Davana, Rum",
      heart: "Black Rose, Coffee, Truffle",
      base: "Oud Wood, Patchouli, Dark Chocolate"
    }
  },
  {
    id: "3",
    name: "Oud Mystique",
    tagline: "Ancient Secrets Reborn",
    price: "$450.00",
    image: bottle3,
    description: "Rare and precious, Oud Mystique is a journey into the exotic. A rich, resinous masterpiece that whispers of ancient temples and forbidden desires.",
    notes: {
      top: "Cardamom, Incense, Pink Pepper",
      heart: "Agarwood (Oud), Leather, Cypress",
      base: "Vetiver, Vanilla Absolute, Sandalwood"
    }
  },
  // Duplicating for grid demo purposes
  {
    id: "4",
    name: "Ciel Nocturne",
    tagline: "Starlight in a Bottle",
    price: "$295.00",
    image: bottle2,
    description: "Inspired by the infinite night sky. Ciel Nocturne is ethereal yet grounded, a perfect balance of light and dark elements.",
    notes: {
      top: "Lavender, Grapefruit, Mint",
      heart: "Jasmine, Metallic Notes, Cedar",
      base: "White Musk, Moss, Amber"
    }
  }
];

function ProductGrid() {
  return (
    <section className="py-32 px-4 bg-background relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-widest">The Collection</h2>
          <p className="font-serif text-muted-foreground italic max-w-2xl mx-auto">
            Curated scents for the discerning individual. Each bottle is a masterpiece of olfactory art.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;
