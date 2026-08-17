import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product) => void;
  onClick: (product: Product) => void;
  index: number;
}

export default function ProductCard({ product, onAddToCart, onClick, index }: ProductCardProps) {
  const rotations = ['rotate-2', '-rotate-2', 'rotate-1', '-rotate-1'];
  const hoverRotations = ['hover:rotate-0', 'hover:rotate-0', 'hover:rotate-3', 'hover:-rotate-3'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`group bg-surface p-6 rounded-[24px] premium-shadow border border-accent/20 transition-all duration-standard cursor-pointer hover:-translate-y-2 hover:shadow-2xl`}
      onClick={() => onClick(product)}
    >
      <div className="h-[320px] p-8 bg-background/30 rounded-xl mb-6 overflow-hidden flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-standard"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="space-y-1 mb-6">
        <h3 className="font-heading text-xl text-primary leading-tight">{product.name}</h3>
        <p className="font-body text-sm text-text-secondary">{product.tagline}</p>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-body font-semibold text-lg text-primary">${product.price.toFixed(2)}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="bg-accent text-white px-5 py-2.5 rounded-[10px] font-body font-medium text-xs tracking-wider transition-all duration-standard hover:shadow-lg active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
