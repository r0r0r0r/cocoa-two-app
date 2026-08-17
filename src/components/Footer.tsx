import { Facebook, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-primary text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <a href="#" className="text-4xl font-display text-secondary mb-8 block">COCOA MYTH</a>
          <p className="font-heading text-lg max-w-md opacity-80 leading-relaxed">
            Crafting extraordinary chocolate experiences that bridge the gap between myth and reality. Sustainable, ethical, and purely magical.
          </p>
          <div className="flex gap-4 mt-8">
            <a href="#" className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-display text-xl mb-6 text-accent">EXPLORE</h4>
          <ul className="space-y-4 font-heading font-medium opacity-80">
            <li><a href="#" className="hover:text-accent transition-colors">The Catalog</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Our Process</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Wholesale</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Rewards Club</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-xl mb-6 text-accent">SUPPORT</h4>
          <ul className="space-y-4 font-heading font-medium opacity-80">
            <li><a href="#" className="hover:text-accent transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Track Order</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm font-heading opacity-60">
        <p>© 2024 COCOA MYTH CHOCOLATE CO. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:underline">PRIVACY POLICY</a>
          <a href="#" className="hover:underline">TERMS OF SERVICE</a>
        </div>
      </div>
    </footer>
  );
}
