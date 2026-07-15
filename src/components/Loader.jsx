import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setDone(true)
            setTimeout(onComplete, 600)
          }, 300)
          return 100
        }
        return p + 2
      })
    }, 25)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#050505' }}
        >
          {/* Cross lines */}
          <motion.div
            initial={{ scale: 0, rotate: 0 }}
            animate={{ scale: 1, rotate: 45 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2"
              style={{ background: 'rgba(255,255,255,0.04)' }} />
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
              style={{ background: 'rgba(255,255,255,0.04)' }} />
          </motion.div>

          {/* Content */}
          <div className="text-center z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-xs tracking-[0.3em] uppercase mb-4 font-mono-custom"
              style={{ color: 'var(--color-sub)' }}
            >
              Carregando
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              >...</motion.span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-4xl font-bold tracking-normal mb-8"
              style={{ color: 'var(--color-title)' }}
            >
              Nadson{' '}
              <span style={{ color: 'var(--color-orange)' }}>Fernandes</span>
            </motion.div>

            {/* Progress bar */}
            <div className="w-64 h-px mx-auto relative overflow-hidden"
              style={{ background: 'var(--color-border)' }}>
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{
                  background: 'var(--color-orange)',
                  width: `${progress}%`,
                  transition: 'width 0.1s linear'
                }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-3 text-xs font-mono-custom"
              style={{ color: 'var(--color-disable)' }}
            >
              {progress}%
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
