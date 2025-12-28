import Hero from '../components/hero/Hero'
import Services from '../components/services/Services'
import Section from '../components/ui/Section'

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      
      <Section id="about">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Why Choose Us</h2>
          <p className="text-text-secondary text-lg leading-relaxed mb-8">
            We combine technical excellence with business understanding to deliver solutions that drive real results. Our team has successfully delivered over 100 projects for startups and enterprises worldwide.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-5xl font-bold text-accent-blue mb-2">100+</div>
              <div className="text-text-secondary">Projects Delivered</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent-cyan mb-2">98%</div>
              <div className="text-text-secondary">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent-blue mb-2">24/7</div>
              <div className="text-text-secondary">Support Available</div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

export default Home
