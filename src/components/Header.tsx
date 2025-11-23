import { Button } from "./ui/button";
import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export function Header() {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  const navClass = (active: boolean) =>
    `relative transition-colors ${
      active
        ? "text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.7)] font-semibold"
        : "text-neutral-300 hover:text-white"
    } before:content-[''] before:absolute before:-bottom-2 before:left-0 before:right-0 before:h-[2px] before:bg-gradient-to-r before:from-cyan-400 before:via-teal-400 before:to-emerald-300 before:rounded-full before:transition-opacity before:duration-300 ${
      active ? "before:opacity-100" : "before:opacity-0"
    }`;

  const isTours = pathname.startsWith("/tours");
  const isCities = pathname === "/" && hash === "#tours";
  const isHow = pathname === "/" && hash === "#how-it-works";
  const isFaq = pathname === "/" && hash === "#faq";
  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-xl border-b border-white/5"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl p-2 shadow-lg shadow-cyan-500/25">
              <MapPin className="size-5 text-white" />
            </div>
            <Link to="/" className="text-xl text-white">NeonPath</Link>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/tours" className={navClass(isTours)}>Tours</Link>
            <Link to="/#how-it-works" className={navClass(isHow)}>How it works</Link>
            <Link to="/#tours" className={navClass(isCities)}>Cities</Link>
            <Link to="/#faq" className={navClass(isFaq)}>FAQ</Link>
          </nav>
          
          {/* CTA */}
          <div className="flex items-center gap-3">
            <Button
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white shadow-lg shadow-cyan-500/25"
              onClick={() => navigate("/tours")}
            >
              Get started
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
