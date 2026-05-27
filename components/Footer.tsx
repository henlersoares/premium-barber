'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-dark border-t border-gold/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center gap-6"
        >
          {/* Logo */}
          <h3 className="text-3xl font-heading font-bold">
            <span className="text-gold">PREMIUM</span>
            <span className="text-white"> BARBER</span>
          </h3>

          <p className="text-gray-500 text-sm tracking-widest uppercase">
            Barbearia Premium · Desde 2018
          </p>

          {/* Divider */}
          <div className="w-16 h-px bg-gold/40"></div>

          {/* Infos */}
          <div className="flex flex-col sm:flex-row gap-6 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold shrink-0" />
              <span>Rua Exemplo, 500 — Centro — São Paulo - SP</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>(11) XXXXX-XXXX</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold shrink-0" />
              <span>Seg–Sex: 09h às 20h | Sáb: 09h às 13h</span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gray-800 mt-2"></div>

          {/* Copyright */}
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} Premium Barber. Todos os direitos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer