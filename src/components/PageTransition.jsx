import { motion } from 'framer-motion';

const variants = {
  initial:  (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  animate:  { opacity: 1, x: 0 },
  exit:     (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};

const transition = { duration: 0.28, ease: [0.32, 0, 0.67, 0] };

export default function PageTransition({ children, className = '', dir = 1 }) {
  return (
    <motion.div
      custom={dir}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
