import Section from '../ui/Section'
import ServiceCard from './ServiceCard'

const servicesData = [
  {
    id: 'web-development',
    name: 'Web Development',
    icon: '🌐',
    description: 'Custom web applications built with modern frameworks and scalable architecture.',
    features: [
      'React, Vue, or Angular frontend',
      'Node.js or Python backend',
      'RESTful and GraphQL APIs',
      'Cloud deployment and CI/CD',
    ],
  },
  {
    id: 'mobile-apps',
    name: 'Mobile Applications',
    icon: '📱',
    description: 'Native and cross-platform mobile solutions for iOS and Android.',
    features: [
      'React Native or Flutter',
      'Native iOS and Android',
      'App Store optimization',
      'Push notifications and analytics',
    ],
  },
  {
    id: 'cloud-solutions',
    name: 'Cloud Solutions',
    icon: '☁️',
    description: 'Scalable cloud infrastructure and migration services.',
    features: [
      'AWS, Azure, or Google Cloud',
      'Serverless architecture',
      'DevOps and automation',
      'Cost optimization',
    ],
  },
  {
    id: 'ai-integration',
    name: 'AI Integration',
    icon: '🤖',
    description: 'Intelligent features powered by machine learning and AI.',
    features: [
      'Natural language processing',
      'Computer vision',
      'Predictive analytics',
      'ChatGPT and LLM integration',
    ],
  },
]

const Services = () => {
  return (
    <Section id="services" className="bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Comprehensive software solutions tailored to your business needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </Section>
  )
}

export default Services
