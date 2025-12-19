import { Facebook, Instagram, Twitter } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between space-y-12">
        
        <div className="text-center">
          <h2 className="font-display text-2xl tracking-[0.2em] text-white uppercase mb-2">Hethel</h2>
          <span className="font-serif italic text-primary/60 text-sm">Paris • London • New York</span>
        </div>

        <nav className="flex flex-wrap justify-center gap-8 md:gap-16">
          <a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-xs tracking-widest">About</a>
          <a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-xs tracking-widest">Collection</a>
          <a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-xs tracking-widest">Contact</a>
          <a href="#" className="text-gray-400 hover:text-primary transition-colors uppercase text-xs tracking-widest">Press</a>
        </nav>

        <div className="flex gap-6">
          <a href="#" className="p-3 rounded-full border border-white/10 hover:border-primary hover:text-primary text-gray-400 transition-all duration-300">
            <Instagram size={18} />
          </a>
          <a href="#" className="p-3 rounded-full border border-white/10 hover:border-primary hover:text-primary text-gray-400 transition-all duration-300">
            <Twitter size={18} />
          </a>
          <a href="#" className="p-3 rounded-full border border-white/10 hover:border-primary hover:text-primary text-gray-400 transition-all duration-300">
            <Facebook size={18} />
          </a>
        </div>

        <div className="text-center pt-8 border-t border-white/5 w-full">
          <p className="text-gray-600 text-xs font-light">
            © {new Date().getFullYear()} Hethel Perfume. All rights reserved. <br />
            Designed for the exceptional.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
