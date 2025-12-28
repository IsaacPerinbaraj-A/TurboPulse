import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'

const ServiceCard = ({ service, index }) => {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-bg-card border border-text-muted/20 rounded-xl p-8 hover:border-accent-blue/50 transition-all group"
    >
      <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent-blue/20 transition-colors">
        <span className="text-3xl">{service.icon}</span>
      </div>
      
      <h3 className="text-2xl font-semibold mb-3">{service.name}</h3>
      <p className="text-text-secondary mb-6 leading-relaxed">{service.description}</p>
      
      <ul className="space-y-2 mb-6">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-start text-text-secondary text-sm">
            <svg className="w-5 h-5 text-accent-cyan mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      
      <Button 
        variant="secondary" 
        onClick={() => navigate(`/request/${service.id}`)}
        className="w-full"
      >
        Request Service
      </Button>
    </motion.div>
  )
}

export default ServiceCard
