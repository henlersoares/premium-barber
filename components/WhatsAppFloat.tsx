'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const WhatsAppFloat = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Gostaria de agendar um horário.', '_blank')
  }

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={openWhatsApp}
      className="fixed bottom-8 right-8 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all"
    >
      <MessageCircle className="w-6 h-6" />
    </motion.button>
  )
}

export default WhatsAppFloat