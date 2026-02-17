import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import brandLogo from "../../assets/DipandDashnew.jpeg";


const navLinks = [
  { href: "/", label: "Home" },
  { href: "/food", label: "Food & Drinks" },
  { href: "/games", label: "Gaming" },
  { href: "/experience", label: "Experience" },
  { href: "/app", label: "Get App" },
];
const logoConfig = {
  "/": {
    logo: brandLogo,
    title: "",
    subtitle: "",
  },
  "/food": {
    logo: brandLogo,
    title: "",
    subtitle: "",
  },
  "/games": {
    logo: brandLogo,
    title: "",
    subtitle: "",
  },
};


export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const currentConfig =
  logoConfig[location.pathname as keyof typeof logoConfig] ||
  logoConfig["/"];


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "glass-effect py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
{/* Logo */}
<Link to="/" className="flex items-center gap-4">
  {/* Dynamic Logo */}
  <img
    src={currentConfig.logo}
    alt={currentConfig.subtitle}
    className={`transition-all duration-300 ${
      isScrolled ? "h-14" : "h-20"
    } w-auto object-contain`}
  />

  {/* Dynamic Text */}
  <div className="leading-tight">
    <div className="font-display font-semibold text-lg md:text-xl text-white">
      {currentConfig.title}
    </div>
    <div className="text-sm md:text-base text-primary tracking-wide">
      {currentConfig.subtitle}
    </div>
  </div>
</Link>




          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  location.pathname === link.href
                    ? "text-primary bg-primary/10"
                    : "text-foreground-secondary hover:text-foreground hover:bg-surface"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center bg-surface hover:bg-surface-hover transition-colors"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div 
              className="absolute inset-0 bg-background/90 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 h-full w-3/4 max-w-sm bg-surface border-l border-border"
            >
              <div className="flex flex-col pt-24 px-6">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <Link
                      to={link.href}
                      className={`block py-4 text-xl font-display font-medium border-b border-border-subtle transition-colors ${
                        location.pathname === link.href
                          ? "text-primary"
                          : "text-foreground-secondary hover:text-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
