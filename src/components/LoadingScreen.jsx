import { Html, useProgress } from '@react-three/drei'
import { motion } from 'framer-motion'
import { COLORS } from '../utils/constants'

export default function LoadingScreen() {
  const { progress, loaded, total } = useProgress()
  
  return (
    <Html center>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          textAlign: 'center'
        }}
      >
        {/* Loading text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontSize: '11px',
            letterSpacing: '6px',
            marginBottom: '32px',
            color: COLORS.textMuted,
            textTransform: 'uppercase'
          }}
        >
          Entering the void
        </motion.div>
        
        {/* Progress bar container */}
        <div style={{
          width: '200px',
          height: '2px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '2px',
          overflow: 'hidden',
          marginBottom: '16px'
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            style={{
              height: '100%',
              background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accentGlow})`,
              borderRadius: '2px'
            }}
          />
        </div>
        
        {/* Percentage */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            fontSize: '12px',
            color: COLORS.accent,
            fontWeight: 300,
            letterSpacing: '2px'
          }}
        >
          {Math.round(progress)}%
        </motion.div>
        
        {/* Subtle hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: progress > 50 ? 0.5 : 0 }}
          style={{
            fontSize: '10px',
            color: COLORS.textMuted,
            marginTop: '40px',
            letterSpacing: '2px'
          }}
        >
          {progress < 100 ? 'Preparing experience...' : 'Ready'}
        </motion.div>
      </motion.div>
    </Html>
  )
}
