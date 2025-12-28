import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

const Failure = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">Submission Failed</h1>
        <p className="text-text-secondary mb-8">
          We encountered an error processing your request. Please try again or contact us directly at [email protected]
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link to="/">
            <Button variant="ghost">Return Home</Button>
          </Link>
          <Button onClick={() => window.history.back()}>
            Try Again
          </Button>
        </div>
      </motion.div>
    </div>
  )
}

export default Failure
