'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Corte Degradê',
    category: 'Cortes',
  },
  {
    url: 'https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Corte na Tesoura',
    category: 'Cortes',
  },
  {
    url: '/images/barba.jpg',
    title: 'Navalha na Barba',
    category: 'Barba',
  },
  {
    url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Degradê Perfeito',
    category: 'Cortes',
  },
  {
    url: 'https://images.unsplash.com/photo-1567894340315-735d7c361db0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Corte Clássico',
    category: 'Cortes',
  },
  {
    url: 'https://images.unsplash.com/photo-1596728325488-58c87691e9af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Barba Modelada',
    category: 'Barba',
  },
]

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null)

  return (
    <section id="galeria" className="py-20 bg-grayDark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">
            Valorizando ainda mais <span className="text-gradient">a sua imagem </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Garantia de qualidade para os nossos clientes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedImage(image)}
              className="relative overflow-hidden rounded-xl cursor-pointer group"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {/* Badge da categoria */}
              <div className="absolute top-4 right-4 bg-gold/90 text-dark px-3 py-1 rounded-full text-xs font-bold">
                {image.category}
              </div>
              {/* Overlay com título */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-bold text-lg">{image.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal para visualização ampliada */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-dark/95 z-50 flex items-center justify-center p-4 cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="max-w-4xl w-full"
          >
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto rounded-xl"
            />
            <p className="text-center text-white mt-4 text-xl font-bold">{selectedImage.title}</p>
            <p className="text-center text-gold mt-1">{selectedImage.category}</p>
            <p className="text-center text-gray-500 text-sm mt-3">Clique em qualquer lugar para fechar</p>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Gallery