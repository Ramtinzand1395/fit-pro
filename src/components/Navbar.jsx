import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { navLinks } from "../data/nav";
import Button from "./Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={clsx(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled ? "glass-strong py-3" : "py-5 bg-transparent"
        )}
      >
        <div className="container-custom flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center">
              <span className="text-void font-black text-lg">F</span>
            </div>
            <div>
              <span className="text-text font-black text-xl tracking-tight block leading-none">
                فیت‌پرو
              </span>
              <span className="text-text-dim text-[10px] tracking-widest uppercase">
                Premium Fitness
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text-muted hover:text-accent text-sm font-medium transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 right-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button href="#pricing" variant="outline" className="!py-2.5 !px-5 !text-xs">
              عضویت
            </Button>
            <Button href="#contact" className="!py-2.5 !px-5 !text-xs">
              مشاوره رایگان
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden w-10 h-10 glass rounded-xl flex items-center justify-center text-text"
            aria-label="منو"
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-void/90 backdrop-blur-xl"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute top-0 left-0 bottom-0 w-80 max-w-[85vw] glass-strong p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <span className="text-text font-black text-xl">فیت‌پرو</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center"
                  aria-label="بستن"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-6 flex-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="text-text text-2xl font-bold hover:text-accent transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <Button href="#contact" className="w-full justify-center">
                مشاوره رایگان
              </Button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
