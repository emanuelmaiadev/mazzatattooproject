'use client'

import { motion } from 'framer-motion'
import { Instagram, MessageCircle, MapPin, Phone, Mail, ExternalLink } from 'lucide-react'
import { siteData, contactData } from '@/data/siteData'

export default function Footer() {
  return (
    <footer id="contact" className="bg-dark-50 border-t border-dark-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-primary-500 mb-4">
              {siteData.hero.title}
            </h3>
            {/* O parágrafo com a descrição foi removido daqui */}

            <div className="flex gap-4">
              <a
                href={siteData.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href={contactData.whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={24} />
              </a>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg sm:text-xl font-bold mb-4 text-white">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm sm:text-base">
                  {siteData.studio.address.street}  

                  {siteData.studio.address.neighborhood} - {siteData.studio.address.city} - {siteData.studio.address.state}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-500 w-5 h-5 flex-shrink-0" />
                <a
                  href={`tel:${siteData.contact.phone.replace(/\D/g, '')}`}
                  className="text-gray-400 hover:text-primary-500 transition-colors text-sm sm:text-base"
                >
                  {siteData.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-500 w-5 h-5 flex-shrink-0" />
                <a
                  href={`mailto:${siteData.contact.email}`}
                  className="text-gray-400 hover:text-primary-500 transition-colors text-sm sm:text-base"
                >
                  {siteData.contact.email}
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg sm:text-xl font-bold mb-4 text-white">Localização do Estúdio</h4>
            <p className="text-gray-400 text-sm sm:text-base mb-4">
              {siteData.studio.name}
            </p>
            <p className="text-gray-400 text-sm sm:text-base mb-4">
              {siteData.studio.note}
            </p>
            <a
              href={siteData.studio.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors text-sm"
            >
              <MapPin size={16} />
              Ver no Google Maps
              <ExternalLink size={14} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-dark-200 pt-8 text-center"
        >
          <p className="text-gray-400 text-sm sm:text-base">
            © {new Date().getFullYear()} {siteData.hero.title}. Todos os direitos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
