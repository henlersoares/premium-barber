'use client'

import { motion } from 'framer-motion'

const CTA = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Gostaria de agendar um horário.', '_blank')
  }

  return (
    <section className="py-20 relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1622286342621-4bd786c2447c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-dark/92 to-dark/75"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">
            Sua semana começa
            <br />
            <span className="text-gradient">com o visual certo.</span>
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">
            Agenda disponível.
            Reserve o seu horário agora mesmo.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openWhatsApp}
            className="bg-gold text-dark px-12 py-4 rounded-full font-bold text-lg hover:bg-gold/90 transition-all shadow-lg"
          >
            AGENDAR VIA WHATSAPP
          </motion.button>  
        </motion.div>
      </div>
    </section>
  )
}

export default CTA