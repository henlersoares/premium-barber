'use client'

import { motion } from 'framer-motion'
import { Scissors, User, Sparkles, Palette } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Corte Masculino',
    description: 'Clássico ou moderno, no seu estilo.',
    price: 'R$ 55',
  },
  {
    icon: User,
    title: 'Barba',
    description: 'Navalha, acabamento e precisão.',
    price: 'R$ 40',
  },
  {
    icon: Sparkles,
    title: 'Sobrancelha',
    description: 'Design limpo, resultado natural.',
    price: 'R$ 25',
  },
  {
    icon: Palette,
    title: 'Pigmentação',
    description: 'Cobertura de fios brancos, sem parecer tintura.',
    price: 'R$ 80',
  },
]

const Services = () => {
  return (
    <section id="serviços" className="py-20 bg-grayDark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">
            Nossos <span className="text-gradient">serviços</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-dark rounded-xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-800 hover:border-gold"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <service.icon className="w-10 h-10 text-gold" />
              </motion.div>
              <h3 className="text-xl font-heading font-bold mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{service.description}</p>
              <p className="text-gold font-bold text-2xl">{service.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services