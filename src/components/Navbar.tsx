import { motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-4 bg-white/95 backdrop-blur-md shadow-md" : "py-6 bg-transparent"
        }`}
    >
      <div className="container-custom flex items-center justify-between px-6">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-brand-primary border border-brand-accent/30 rounded-lg flex items-center justify-center group-hover:bg-brand-accent transition-colors">
            <span className="text-white font-display font-bold text-xl tracking-tighter">HEC</span>
          </div>
          <span className={`text-2xl font-display font-bold tracking-tight ${isScrolled ? "text-brand-primary" : "text-white"}`}>
            Houston <span className="text-brand-accent">Executive</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Services", "Training", "About Us", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${isScrolled ? "text-brand-primary hover:text-brand-accent" : "text-white/80 hover:text-white"
                }`}
            >
              {item}
            </a>
          ))}
          <button className={`px-8 py-3 rounded-full text-sm font-bold flex items-center gap-2 transition-all group ${isScrolled ? "bg-brand-primary text-white hover:bg-brand-accent" : "bg-white text-brand-primary hover:bg-brand-accent hover:text-white"
            }`}>
            Consult an Expert
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? "text-brand-primary" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-brand-primary" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white shadow-2xl p-8 flex flex-col gap-6 md:hidden border-t border-gray-100"
        >
          {["Services", "Training", "About Us", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-xl font-bold text-brand-primary border-b border-gray-50 pb-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="bg-brand-primary text-white px-6 py-4 rounded-full font-bold w-full shadow-lg">
            Consult an Expert
          </button>
        </motion.div>
      )}
    </nav>
  );
}

