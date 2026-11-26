import { motion } from "framer-motion";

/* Scroll-reveal wrapper: fades and lifts children into view once. */
const EASE = [0.22, 1, 0.36, 1];

const Reveal = ({ children, delay = 0, y = 24, className = "", as = "div" }) => {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
