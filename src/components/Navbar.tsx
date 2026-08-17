import { ShoppingBag, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
  onHomeClick: () => void;
  onNavClick: (section: string) => void;
}

export default function Navbar({ onCartClick, cartCount, onHomeClick, onNavClick }: NavbarProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="sticky top-0 z-50">
      <nav style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 40px', height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo left */}
        <button
          onClick={onHomeClick}
          className="text-[26px] font-display font-bold text-primary tracking-wide hover:opacity-80 transition-opacity"
        >
          Cocoa Myth
        </button>

        {/* Links center */}
        <div className="hidden md:flex items-center gap-9">
          {[{ label: 'Shop', section: 'flavors' }, { label: 'Story', section: 'story' }, { label: 'Find Us', section: 'footer' }].map(({ label, section }) => (
            <button
              key={label}
              onClick={() => onNavClick(section)}
              className="relative font-body font-medium text-xs uppercase tracking-[0.12em] text-text-secondary hover:text-primary transition-colors group"
            >
              {label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-accent transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* Icons right */}
        <div className="flex items-center gap-5">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-1.5 text-text-secondary hover:text-primary transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <div
            onClick={onCartClick}
            className="relative cursor-pointer text-text-secondary hover:text-primary transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-accent text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </nav>
      {/* Subtle bottom border */}
      <div className="container-custom"><div className="h-px bg-primary/8" /></div>
    </div>
  );
}
