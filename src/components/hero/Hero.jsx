import { Suspense, lazy } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import Button from '../ui/Button'

const HeroScene = lazy(() => import('./HeroScene'))

const Hero = () => {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary to-bg-primary" />
      
      <div className="hidden lg:block absolute right-0 top-0 w-1/2 h-full">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <HeroScene />
          </Canvas>
        </Suspense>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Build the{' '}
              <span className="text-accent-blue">Future</span>
              <br />
              of Software
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl">
              Premium software development services that transform your vision into scalable, modern solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToServices}>
                Explore Services
              </Button>
              <Button variant="ghost">
                View Portfolio
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg className="w-6 h-6 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
