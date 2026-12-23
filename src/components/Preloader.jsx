import { motion } from 'framer-motion'
export default function Preloader() {
  return (
    <motion.div className="preloader" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <motion.p className="pl-name" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>MD AFFAN ANWAR</motion.p>
      <p className="eyebrow">Creative Developer Trainee</p>
      <motion.span className="pl-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.3, ease: 'easeInOut' }} />
    </motion.div>
  )
}
