import { MapPin, Twitter, Instagram, Facebook } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const footerLinks = {
  product: [
    { label: "Cities", href: "/tours" },
    { label: "Tours", href: "/tours" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "FAQ", href: "/#faq" },
  ],
  company: [
    { label: "About", href: "/" },
    { label: "Contact", href: "/" },
    { label: "Responsible AI", href: "/" },
    { label: "Privacy", href: "/" },
  ],
  support: [
    { label: "Help Center", href: "/" },
    { label: "Safety Tips", href: "/" },
    { label: "Accessibility", href: "/" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl p-2.5 shadow-lg shadow-cyan-500/25">
                <MapPin className="size-6 text-white" />
              </div>
              <span className="text-xl text-white">NeonPath</span>
            </div>
            <p className="text-neutral-400 leading-relaxed mb-8 max-w-sm">
              Explore cities like a local, one AR walk at a time. Curated tours and contextual language coaching for confident travelers.
            </p>
            <div className="flex gap-4">
              <a 
                href="/" 
                className="bg-neutral-900 hover:bg-neutral-800 p-3 rounded-xl border border-neutral-800 hover:border-cyan-500/50 transition-all group"
              >
                <Twitter className="size-5 text-neutral-400 group-hover:text-cyan-400 transition-colors" />
              </a>
              <a 
                href="/" 
                className="bg-neutral-900 hover:bg-neutral-800 p-3 rounded-xl border border-neutral-800 hover:border-cyan-500/50 transition-all group"
              >
                <Instagram className="size-5 text-neutral-400 group-hover:text-cyan-400 transition-colors" />
              </a>
              <a 
                href="/" 
                className="bg-neutral-900 hover:bg-neutral-800 p-3 rounded-xl border border-neutral-800 hover:border-cyan-500/50 transition-all group"
              >
                <Facebook className="size-5 text-neutral-400 group-hover:text-cyan-400 transition-colors" />
              </a>
            </div>
          </motion.div>
          
          {/* Product links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white mb-6">Product</h3>
            <ul className="space-y-4">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-neutral-400 hover:text-cyan-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Company links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white mb-6">Company</h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-neutral-400 hover:text-cyan-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Support links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-white mb-6">Support</h3>
            <ul className="space-y-4">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="text-neutral-400 hover:text-cyan-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-neutral-900 mt-16 pt-8 text-sm text-neutral-500 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>© 2025 NeonPath. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
