import { motion } from 'motion/react';
import { Sparkles, Leaf, Brush, PartyPopper } from 'lucide-react';
import { PRODUCTS, Product } from '../types';
import ProductCard from '../components/ProductCard';

interface HomePageProps {
  key?: string;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export default function HomePage({ onAddToCart, onProductClick }: HomePageProps) {
  const featuredProduct = PRODUCTS[0];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <header className="relative pt-20 pb-28 paper-texture celestial-dots overflow-hidden">
        {/* Decorative background layer — doesn't affect layout */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/40 pointer-events-none" />

        {/* ── STRICT FLEX CONTAINER ───────────────────────────────────────── */}
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 40px', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '48px', flexWrap: 'wrap' }}>

            {/* ── LEFT: Text Block ─────────────────────────────────────────── */}
            <motion.div
              style={{ flex: '1 1 400px', maxWidth: '520px', alignSelf: 'center' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="font-display text-[56px] md:text-[72px] leading-[1.15] tracking-[-0.01em] mb-5 text-primary font-medium">
                Magic in{' '}
                <span className="italic font-bold">Every Bite</span>
              </h1>

              <p className="text-lg md:text-xl mb-8 max-w-md font-body text-text-secondary leading-[1.6]">
                A celestial craft chocolate experience born from ancient myths and modern magic.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                <button
                  onClick={() => document.getElementById('flavors')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-accent text-white px-10 py-3.5 rounded-[10px] font-body font-semibold text-sm tracking-[0.04em] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(198,139,44,0.35)] active:scale-[0.97]"
                >
                  Shop the Collection
                </button>
                <button
                  onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-transparent text-text-secondary px-7 py-3.5 rounded-[10px] font-body font-medium text-sm tracking-[0.04em] border border-primary/15 transition-all duration-200 hover:bg-primary/5 hover:text-primary hover:border-transparent hover:-translate-y-0.5 active:scale-[0.97]"
                >
                  Discover Story
                </button>
              </div>
            </motion.div>

            {/* ── RIGHT: Product Card ──────────────────────────────────────── */}
            <motion.div
              style={{ flex: '0 0 450px', width: '450px', alignSelf: 'center' }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, type: 'spring', bounce: 0.3 }}
              className="cursor-pointer hero-floating"
              onClick={() => onProductClick(featuredProduct)}
            >
              {/* Radial spotlight card — decorative background only */}
              <div className="product-stage" style={{ padding: '32px 32px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Image container — fixed height so it never pushes layout */}
                <div style={{ width: '100%', height: '320px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    alt="Featured chocolate bar"
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                    className="drop-shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
                    src={featuredProduct.image}
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Product info — 16px gap, center-aligned */}
                <div style={{ marginTop: '16px', textAlign: 'center', width: '100%' }}>
                  <h3 className="font-heading text-2xl text-primary">{featuredProduct.name}</h3>
                  <p className="font-body text-sm text-text-secondary" style={{ marginTop: '4px' }}>{featuredProduct.tagline}</p>
                  <span className="font-body font-semibold text-xl text-accent" style={{ display: 'block', marginTop: '16px' }}>${featuredProduct.price.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
        {/* ── END FLEX CONTAINER ──────────────────────────────────────────── */}
      </header>

      {/* Gold divider — luxury signature */}
      <div className="gold-divider" />

      {/* Flavors Section */}
      <section id="flavors" className="bg-primary text-surface py-24 relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-[40px] mb-4 leading-tight">The Celestial Flavors</h2>
            <p className="font-body text-base opacity-70 max-w-lg mx-auto">Hand-crafted bars with unique character identities.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(1).map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onClick={onProductClick}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-24 overflow-hidden">
        <div className="container-custom grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden premium-shadow">
              <img
                alt="Cocoa harvesting"
                className="w-full h-[500px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXT50rOFx4XjB9nxzYS5hS3OK5G0ezx6vYTLnNyCOx7NCwz11zGNA10el6nfzOZtbkEmGV4y4UsZeFCZysl7O3ouyuXDH9XwQ1LRGAtBOYDObDZWKUpQB8wUOneyISjNjpXceKPNE90tW1GTF95S2GZfbuV9y0iXoqQ0JgZH7qV3g9v1505glCw9JHwYVVdFxk42TS8q36r8p6KwziC-kPLZVRZNcpUPSnYBIEZ80RHtsy6a4e2u_qSi9D2nDKrblnYpZAh1ekFzPU"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="font-heading text-[44px] mb-8 leading-[1.15] text-primary">Born in the <br /><span className="italic">Heart of Myth</span></h2>
            <div className="space-y-6 font-body text-lg leading-relaxed text-text-secondary">
              <p>Legend says the first cocoa bean fell from a shooting star, landing in a hidden valley where the animals spoke and the rivers flowed with liquid gold.</p>
              <p>At Cocoa Myth, we've spent decades chasing that legend, working with small-scale craft farmers who treat every tree like a sacred storyteller.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6">
                <div className="p-5 bg-surface rounded-xl border border-accent/10 premium-shadow">
                  <Leaf className="w-7 h-7 mb-2 text-accent" />
                  <p className="font-semibold text-sm text-primary">Ethically Sourced</p>
                  <p className="text-xs text-text-secondary mt-1">Direct trade from sacred groves.</p>
                </div>
                <div className="p-5 bg-surface rounded-xl border border-accent/10 premium-shadow">
                  <Brush className="w-7 h-7 mb-2 text-accent" />
                  <p className="font-semibold text-sm text-primary">Stone Ground</p>
                  <p className="text-xs text-text-secondary mt-1">Traditional craft techniques.</p>
                </div>
                <div className="p-5 bg-surface rounded-xl border border-accent/10 premium-shadow">
                  <Sparkles className="w-7 h-7 mb-2 text-accent" />
                  <p className="font-semibold text-sm text-primary">Myth Inspired</p>
                  <p className="text-xs text-text-secondary mt-1">Born from ancient magic.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section — refined */}
      <section className="container-custom mb-24">
        <div className="bg-surface rounded-2xl p-12 md:p-20 text-center relative overflow-hidden premium-shadow border border-accent/10">
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="font-heading text-[40px] mb-4 text-primary">Join the Myth</h2>
            <p className="font-body text-base text-text-secondary mb-8">Get early access to secret drops and mythological chocolate tales delivered to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                className="flex-1 px-6 py-4 rounded-xl border border-primary/15 bg-white font-body text-sm focus:ring-2 focus:ring-accent/30 outline-none placeholder-text-secondary/50"
                placeholder="Your email address"
                required
                type="email"
              />
              <button className="bg-accent text-white px-8 py-4 rounded-xl font-body font-semibold text-sm tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg whitespace-nowrap" type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
