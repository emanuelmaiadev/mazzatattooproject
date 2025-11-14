'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { siteData } from '@/data/siteData'

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-24 lg:py-32 bg-dark-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-primary-400 bg-clip-text text-transparent">
              {siteData.about.title}
            </h2>
            <p className="text-2xl sm:text-3xl font-bold text-primary-400 mb-4">
              {siteData.about.name}
            </p>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6">
              {siteData.about.description}
            </p>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-1 lg:order-2 w-full aspect-square max-w-lg mx-auto lg:mx-0"
          >
            <div className="relative w-full h-full rounded-xl overflow-hidden border-4 border-primary-500 shadow-2xl">
              <Image
                src={siteData.about.photo || '/images/about/foto_02.jpg'}
                alt={siteData.about.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}