import { motion } from 'framer-motion'

const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
  const variants = {
    primary: 'bg-accent-blue hover:bg-accent-blue/80 glow-blue',
    secondary: 'bg-bg-card hover:bg-bg-secondary border border-accent-blue/30',
    ghost: 'bg-transparent hover:bg-bg-card border border-text-muted/30',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-medium transition-all ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  )
}

export default Button
