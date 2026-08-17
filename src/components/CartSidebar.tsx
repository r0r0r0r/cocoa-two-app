import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBasket, Trash2, Plus, Minus, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function CartSidebar({ isOpen, onClose, items, onUpdateQuantity, onRemove }: CartSidebarProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 40;
  const progress = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const remaining = Math.max(freeShippingThreshold - subtotal, 0);
  const isEmpty = items.length === 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              right: 0,
              top: 0,
              height: '100%',
              width: '100%',
              maxWidth: '420px',
              backgroundColor: isEmpty ? '#FFF5E1' : '#FFF5E1',
              zIndex: 101,
              borderLeft: '4px solid #3B1F14',
              boxShadow: '-8px 0 40px rgba(0,0,0,0.12)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* ── HEADER ─────────────────────────────────────────────────── */}
            <div style={{
              padding: '20px 32px',
              borderBottom: '2px solid rgba(59,31,20,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#fff',
              flexShrink: 0,
            }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '10px', color: '#3B1F14', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                <ShoppingBasket style={{ width: '22px', height: '22px' }} />
                The Alchemist's Selection
              </h2>
              <button
                onClick={onClose}
                style={{ padding: '8px', borderRadius: '50%', border: 'none', background: 'transparent', cursor: 'pointer', color: '#3B1F14', transition: 'background 200ms' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#F3E8DA')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <X style={{ width: '22px', height: '22px' }} />
              </button>
            </div>

            {/* ── SHIPPING PROGRESS ──────────────────────────────────────── */}
            {!isEmpty && (
              <div style={{ padding: '16px 32px', backgroundColor: '#FFFBF5', borderBottom: '1px solid rgba(59,31,20,0.08)', flexShrink: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3B1F14' }}>
                    Almost Magic
                  </span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: '#5C3A2E' }}>
                    {remaining > 0 ? `$${remaining.toFixed(2)} to free shipping` : '✦ Free shipping unlocked!'}
                  </span>
                </div>
                {/* Progress bar: 8px tall, 4px radius, #E6D5B8 bg */}
                <div style={{ height: '8px', width: '100%', backgroundColor: '#E6D5B8', borderRadius: '4px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    style={{ height: '100%', backgroundColor: '#C68B2C', borderRadius: '4px' }}
                  />
                </div>
              </div>
            )}

            {/* ── CART ITEMS / EMPTY STATE ───────────────────────────────── */}
            <div style={{ flex: 1, overflowY: 'auto', padding: isEmpty ? '0' : '24px 32px', scrollbarWidth: 'none' }}>
              <AnimatePresence initial={false}>
                {isEmpty ? (
                  /* Empty state: full height, cream bg, centered content */
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: '100%',
                      gap: '24px',
                      padding: '0 32px',
                      textAlign: 'center',
                    }}
                  >
                    <ShoppingBasket style={{ width: '48px', height: '48px', color: '#C68B2C', opacity: 0.5 }} />
                    <div>
                      <p style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 600, color: '#3B1F14', marginBottom: '8px' }}>
                        Your cart is empty
                      </p>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#5C3A2E', opacity: 0.7 }}>
                        No chocolates here yet. Let's fix that.
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      style={{
                        backgroundColor: '#3B1F14',
                        color: '#fff',
                        padding: '12px 32px',
                        borderRadius: '10px',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 600,
                        fontSize: '13px',
                        letterSpacing: '1px',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 200ms',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#C68B2C')}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#3B1F14')}
                    >
                      Start Shopping
                    </button>
                  </motion.div>
                ) : (
                  /* Items list */
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        style={{ display: 'flex', gap: '16px' }}
                      >
                        {/* Thumbnail */}
                        <div style={{ width: '88px', height: '88px', borderRadius: '16px', border: '2px solid #3B1F14', overflow: 'hidden', flexShrink: 0 }} className={item.color}>
                          <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} referrerPolicy="no-referrer" />
                        </div>

                        {/* Info */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: '2px', paddingBottom: '2px' }}>
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color: '#3B1F14', lineHeight: 1.2 }}>{item.name}</h4>
                              <button
                                onClick={() => onRemove(item.id)}
                                style={{ color: 'rgba(59,31,20,0.35)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 200ms', padding: '2px' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#dc2626')}
                                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(59,31,20,0.35)')}
                              >
                                <Trash2 style={{ width: '16px', height: '16px' }} />
                              </button>
                            </div>
                            <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700, color: '#5C3A2E', opacity: 0.6, marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.tagline}</p>
                          </div>

                          {/* Qty + price */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', border: '2px solid #3B1F14', borderRadius: '8px', overflow: 'hidden', height: '32px', backgroundColor: '#fff' }}>
                              <button
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                style={{ padding: '0 8px', height: '100%', border: 'none', borderRight: '2px solid #3B1F14', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'background 200ms' }}
                                onMouseEnter={e => (e.currentTarget.style.background = '#F3E8DA')}
                                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                              >
                                <Minus style={{ width: '14px', height: '14px' }} />
                              </button>
                              <span style={{ padding: '0 12px', fontFamily: 'var(--font-display)', fontSize: '14px', color: '#3B1F14' }}>{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                style={{ padding: '0 8px', height: '100%', border: 'none', borderLeft: '2px solid #3B1F14', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'background 200ms' }}
                                onMouseEnter={e => (e.currentTarget.style.background = '#F3E8DA')}
                                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                              >
                                <Plus style={{ width: '14px', height: '14px' }} />
                              </button>
                            </div>
                            <span style={{ fontFamily: 'var(--font-display)', fontSize: '17px', color: '#3B1F14', fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* ── STICKY FOOTER — only shown when cart has items ─────────── */}
            {!isEmpty && (
              <div style={{
                padding: '24px 32px',
                backgroundColor: '#fff',
                borderTop: '2px solid #4A2C2A',
                flexShrink: 0,
                boxShadow: '0 -8px 24px rgba(0,0,0,0.06)',
              }}>
                {/* Totals */}
                <div style={{ marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '17px', color: '#3B1F14' }}>
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-body)', fontSize: '12px', color: '#5C3A2E', opacity: 0.65 }}>
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>

                {/* Checkout button: letter-spacing 1px, 8px gap for sparkle */}
                <button
                  style={{
                    width: '100%',
                    backgroundColor: '#C68B2C',
                    color: '#fff',
                    padding: '15px 24px',
                    borderRadius: '12px',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 600,
                    fontSize: '14px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 200ms',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(198,139,44,0.4)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  Checkout
                  <Sparkles style={{ width: '16px', height: '16px', flexShrink: 0 }} />
                </button>

                <p style={{ textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: '10px', color: '#5C3A2E', opacity: 0.5, marginTop: '10px', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                  Secure magical payments
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
