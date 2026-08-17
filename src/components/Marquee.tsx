import { motion } from 'motion/react';

export default function Marquee() {
  const messages = [
    "Free shipping on orders over $40",
    "New Limited Edition: Cosmic Caramel",
    "Free shipping on orders over $40",
    "New Limited Edition: Cosmic Caramel",
    "Free shipping on orders over $40",
  ];

  return (
    <div className="bg-primary text-surface py-2 overflow-hidden whitespace-nowrap border-b border-accent/20">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex"
      >
        {messages.map((msg, i) => (
          <span key={i} className="mx-8 font-body font-medium uppercase tracking-[0.15em] text-[11px] opacity-80 shrink-0">
            {msg}
          </span>
        ))}
        {messages.map((msg, i) => (
          <span key={`dup-${i}`} className="mx-8 font-body font-medium uppercase tracking-[0.15em] text-[11px] opacity-80 shrink-0">
            {msg}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
