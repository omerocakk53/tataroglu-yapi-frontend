import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

// Kaydırdıkça soldan/sağdan açılan ortak blok animasyonu.
// IntersectionObserver doğrudan kullanıldığı için tetikleme garanti edilir.
export default function Reveal({ children, direction = 'up', delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      // Ekranın alt kenarında yarım görünürken değil, orta banda girdiğinde tetikle.
      { threshold: 0.1, rootMargin: '-25% 0px -25% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const x = direction === 'left' ? -46 : direction === 'right' ? 46 : 0
  const y = direction === 'up' ? 22 : 0
  const hidden = { opacity: 0, x, y }
  const shown = { opacity: 1, x: 0, y: 0 }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={hidden}
      animate={visible ? shown : hidden}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
