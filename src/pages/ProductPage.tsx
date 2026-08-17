import { motion } from 'motion/react';
import { Star, CheckCircle, Leaf, BookOpen, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types';

interface ProductPageProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductPage({ product, onAddToCart }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-10 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute inset-0 bg-accent/20 rounded-[3rem] -rotate-3 transition-transform group-hover:rotate-0"></div>
          <div className="relative bg-white dark:bg-background-dark p-6 rounded-[3rem] border-4 border-primary shadow-[12px_12px_0px_0px_#7B3F00] dark:shadow-[12px_12px_0px_0px_#FFD700]">
            <img
              alt={product.name}
              className="w-full aspect-square object-cover rounded-2xl border-4 border-primary"
              src={product.image}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-secondary text-primary p-4 rounded-2xl border-4 border-primary font-display rotate-12">
            LIMITED BATCH!
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <nav className="flex text-sm font-heading font-bold uppercase opacity-60 mb-4 gap-2">
              <a href="#" className="hover:text-accent">Shop</a> <span>/</span> <a href="#" className="hover:text-accent">Dark Series</a>
            </nav>
            <h1 className="font-display text-6xl md:text-7xl leading-none text-primary dark:text-secondary mb-4">
              {product.name.split(' ').map((word, i) => (
                <span key={i}>{word}<br /></span>
              ))}
            </h1>
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl">${product.price.toFixed(2)}</span>
              <div className="flex items-center text-secondary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-6 h-6 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                ))}
                <span className="text-primary dark:text-orange-100 font-heading font-bold ml-2">({product.reviews} Reviews)</span>
              </div>
            </div>
          </div>

          <p className="font-heading text-xl leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex border border-primary/20 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-5 py-3 bg-surface hover:bg-background font-body font-medium text-primary transition-colors"
                >
                  −
                </button>
                <span className="px-5 py-3 bg-surface font-body font-semibold text-primary border-x border-primary/10">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-5 py-3 bg-surface hover:bg-background font-body font-medium text-primary transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => onAddToCart(product, quantity)}
                className="flex-1 bg-accent text-white px-8 py-4 rounded-xl font-body font-semibold text-base tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(198,139,44,0.35)] active:scale-[0.97]"
              >
                Add to Basket
              </button>
            </div>
            <p className="text-sm font-heading font-bold flex items-center gap-2 opacity-70">
              <CheckCircle className="w-5 h-5 text-green-600" />
              In stock and ready for magical delivery
            </p>
          </div>
        </div>
      </div>

      {/* Flavor Spectrum */}
      <section className="bg-accent/10 py-20 px-6 border-y-4 border-primary mt-32 -mx-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl text-center mb-16">THE FLAVOR SPECTRUM</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-24 h-24 bg-white dark:bg-background-dark border-4 border-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
                <Leaf className="w-12 h-12 text-green-500" />
              </div>
              <h3 className="font-display text-xl mb-2">Refreshing Mint</h3>
              <p className="font-heading opacity-80">Hand-picked wild peppermint for a cooling breeze in every bite.</p>
            </div>
            <div className="text-center group">
              <div className="w-24 h-24 bg-white dark:bg-background-dark border-4 border-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:-rotate-12 transition-transform">
                <Zap className="w-12 h-12 text-primary dark:text-secondary" />
              </div>
              <h3 className="font-display text-xl mb-2">70% Dark Cacao</h3>
              <p className="font-heading opacity-80">Deep, earthy single-origin beans sourced from ancient forests.</p>
            </div>
            <div className="text-center group">
              <div className="w-24 h-24 bg-white dark:bg-background-dark border-4 border-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-12 h-12 text-secondary" />
              </div>
              <h3 className="font-display text-xl mb-2">Magical Sparkles</h3>
              <p className="font-heading opacity-80">Ethically sourced edible glitter that dances on the tongue.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Legend Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="relative z-10 bg-white dark:bg-orange-950 p-4 rounded-2xl border-4 border-primary shadow-2xl rotate-2">
              <img
                alt="The Legend of Mint"
                className="rounded-xl w-full h-[500px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXT50rOFx4XjB9nxzYS5hS3OK5G0ezx6vYTLnNyCOx7NCwz11zGNA10el6nfzOZtbkEmGV4y4UsZeFCZysl7O3ouyuXDH9XwQ1LRGAtBOYDObDZWKUpQB8wUOneyISjNjpXceKPNE90tW1GTF95S2GZfbuV9y0iXoqQ0JgZH7qV3g9v1505glCw9JHwYVVdFxk42TS8q36r8p6KwziC-kPLZVRZNcpUPSnYBIEZ80RHtsy6a4e2u_qSi9D2nDKrblnYpZAh1ekFzPU"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-secondary border-4 border-primary rounded-full flex items-center justify-center animate-bounce">
                <BookOpen className="w-10 h-10 text-primary" />
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="font-display text-5xl leading-tight">THE LEGEND OF <br /><span className="text-secondary dark:text-accent">THE MINT</span></h2>
            <div className="space-y-6 font-heading text-lg leading-relaxed">
              <p>It is said that the first mint leaf grew from a silver tear shed by the Moon Goddess when she tasted the bitterness of the first cacao bean.</p>
              <p>She touched the ground, and a vibrant green sprout appeared, carrying the cooling essence of the night sky. We harvest these celestial leaves under the light of the waxing moon to ensure their magic remains potent.</p>
              <p>Every 'Mystic Mint' bar is tempered by starlight, ensuring that the cooling finish linger just long enough to leave you dreaming of the cosmos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pairings Section */}
      <section className="bg-primary text-white py-20 px-6 -mx-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl mb-12 text-center">PERFECT PAIRINGS</h2>
          <div className="flex overflow-x-auto gap-8 pb-8 no-scrollbar">
            {[
              { name: 'Ethiopian Roast', desc: "Bright citrus notes that elevate the peppermint's zing.", image: '/images/ethiopian-roast.png' },
              { name: 'Vintage Syrah', desc: 'Rich dark fruits that wrap around the 70% cacao core.', image: '/images/vintage-syrah.png' },
              { name: 'Earl Grey Tea', desc: 'Bergamot oil blends beautifully with our wild mint oils.', image: '/images/earl-grey-tea.png' },
              { name: 'Vanilla Bean', desc: 'Shave it over artisan vanilla for a galactic sundae.', image: '/images/vanilla-bean.png' },
            ].map((pairing, i) => (
              <div key={i} className="min-w-[280px] flex-shrink-0 bg-white/10 p-5 rounded-2xl border border-white/15 hover:border-accent/50 transition-colors group">
                <div className="aspect-square rounded-xl mb-5 overflow-hidden">
                  <img src={pairing.image} alt={pairing.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="font-heading text-xl mb-2 text-surface">{pairing.name}</h3>
                <p className="font-body text-sm opacity-70 text-surface/80">{pairing.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 px-6 bg-white dark:bg-background-dark -mx-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <h2 className="font-display text-4xl">VOICES FROM THE MYTH</h2>
            <button className="bg-white dark:bg-primary text-primary dark:text-secondary px-8 py-3 rounded-full font-display border-4 border-primary dark:border-secondary hover:bg-secondary hover:text-primary transition-all">LEAVE A TALE</button>
          </div>
          <div className="space-y-12">
            {[
              { title: '"Truly Out of This World!"', text: '"I\'ve never tasted mint chocolate that felt so... fresh? It\'s like biting into a snowy mountain top made of the finest cacao. The sparkles are just the cherry on top."', author: 'Starlight_Traveler99', rating: 5 },
              { title: '"The Perfect Evening Ritual"', text: '"I save a square for my evening tea. The Peppermint is strong but doesn\'t overpower the chocolate. My only complaint is that the bar disappears too fast!"', author: 'Cocoa_Connoisseur', rating: 4.5 },
            ].map((review, i) => (
              <div key={i} className="border-b-4 border-primary pb-8">
                <div className="flex gap-1 mb-4 text-secondary">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className={`w-5 h-5 ${j < Math.floor(review.rating) ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <h4 className="font-display text-xl mb-2">{review.title}</h4>
                <p className="font-heading text-lg opacity-80 mb-4">{review.text}</p>
                <p className="font-display text-sm opacity-60">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
