import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-deepcharcoal text-warmcream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">
              Stationery Co.
            </h3>
            <p className="text-sm text-warmcream/70 mb-4">
              Premium wholesale and retail stationery for professionals, 
              creatives, and businesses worldwide.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-burntorange hover:text-softgold transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-burntorange hover:text-softgold transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-burntorange hover:text-softgold transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products?category=notebooks" className="text-warmcream/80 hover:text-burntorange hover:underline transition-colors">
                  Notebooks & Pads
                </Link>
              </li>
              <li>
                <Link href="/products?category=pens" className="text-warmcream/80 hover:text-burntorange hover:underline transition-colors">
                  Pens & Writing
                </Link>
              </li>
              <li>
                <Link href="/products?category=accessories" className="text-warmcream/80 hover:text-burntorange hover:underline transition-colors">
                  Desk Accessories
                </Link>
              </li>
              <li>
                <Link href="/products?category=gifts" className="text-warmcream/80 hover:text-burntorange hover:underline transition-colors">
                  Gift Sets
                </Link>
              </li>
            </ul>
          </div>

          {/* Wholesale */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Wholesale</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/wholesale" className="text-warmcream/80 hover:text-burntorange hover:underline transition-colors">
                  Bulk Orders
                </Link>
              </li>
              <li>
                <Link href="/wholesale#pricing" className="text-warmcream/80 hover:text-burntorange hover:underline transition-colors">
                  Pricing Tiers
                </Link>
              </li>
              <li>
                <Link href="/wholesale#faq" className="text-warmcream/80 hover:text-burntorange hover:underline transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-warmcream/80 hover:text-burntorange hover:underline transition-colors">
                  Request Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Stay Updated</h4>
            <p className="text-xs text-warmcream/70 mb-4">
              Subscribe for new products, exclusive offers, and stationery tips.
            </p>
            <form className="space-y-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 bg-deepcharcoal border border-neutral rounded text-warmcream placeholder:text-warmcream/50 focus:outline-none focus:border-burntorange focus:ring-1 focus:ring-burntorange"
                required
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-burntorange text-white font-medium rounded hover:brightness-110 transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-neutral/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-warmcream/70">
              © {new Date().getFullYear()} Stationery Co. All rights reserved.
            </p>
            <div className="flex space-x-6 text-xs">
              <Link href="/privacy" className="text-warmcream/70 hover:text-burntorange transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-warmcream/70 hover:text-burntorange transition-colors">
                Terms of Service
              </Link>
              <Link href="/shipping" className="text-warmcream/70 hover:text-burntorange transition-colors">
                Shipping Info
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
