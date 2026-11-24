import { motion, useReducedMotion } from 'motion/react'

// Kaydırdıkça soldan/sağdan açılan ortak blok animasyonu.
export default function Reveal({ children, direction = 'up', delay = 0, className = '' }) {
  const reduceMotion = useReducedMotion()
  const distance = reduceMotion ? 0 : 46

  const initial = {
    opacity: 0,
    x: direction === 'left' ? -distance : direction === 'right' ? distance : 0,
    y: direction === 'up' ? (reduceMotion ? 0 : 22) : 0,
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -40px 0px' }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
