"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { siteData, galleryImages, GalleryImage } from "@/data/siteData";

interface GalleryImageWithCategory extends GalleryImage {
  category: string;
}

// Combinar todas as imagens em um array único
const allImages: GalleryImageWithCategory[] = [
  ...galleryImages.feminino.map((img) => ({
    ...img,
    category: "Feminino" as const,
  })),
  ...galleryImages.masculino.map((img) => ({
    ...img,
    category: "Masculino" as const,
  })),
  ...galleryImages.autorais.map((img) => ({
    ...img,
    category: "Autorais" as const,
  })),
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages =
    selectedCategory === "Todas"
      ? allImages
      : allImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    setCurrentIndex(
      filteredImages.findIndex((img) => img.id === filteredImages[index].id)
    );
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (direction === "prev") {
      setCurrentIndex((prev) =>
        prev === 0 ? filteredImages.length - 1 : prev - 1
      );
    } else {
      setCurrentIndex((prev) =>
        prev === filteredImages.length - 1 ? 0 : prev + 1
      );
    }
  };

  return (
    <section id="gallery" className="py-20 sm:py-24 lg:py-32 bg-dark-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-primary-400 bg-clip-text text-transparent">
            Galeria
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            {siteData.gallery.title}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12"
        >
          {siteData.gallery.categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 sm:px-6 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? "bg-primary-600 text-white"
                  : "bg-dark-200 text-gray-300 hover:bg-dark-300"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        {filteredImages.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-white font-semibold">
                      {image.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              Adicione imagens na pasta{" "}
              <code className="bg-dark-200 px-2 py-1 rounded">
                public/images/gallery/
              </code>
            </p>
            <p className="text-gray-500 text-sm mt-2">
              E atualize o arquivo{" "}
              <code className="bg-dark-200 px-2 py-1 rounded">
                data/siteData.ts
              </code>
            </p>
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && filteredImages.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="relative max-w-6xl w-full h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 text-white hover:text-primary-500 transition-colors z-10"
                  aria-label="Fechar"
                >
                  <X size={32} />
                </button>

                <button
                  onClick={() => navigateLightbox("prev")}
                  className="absolute left-4 text-white hover:text-primary-500 transition-colors z-10 p-2 bg-black/50 rounded-full"
                  aria-label="Anterior"
                >
                  <ChevronLeft size={32} />
                </button>

                <button
                  onClick={() => navigateLightbox("next")}
                  className="absolute right-4 text-white hover:text-primary-500 transition-colors z-10 p-2 bg-black/50 rounded-full"
                  aria-label="Próximo"
                >
                  <ChevronRight size={32} />
                </button>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentIndex}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    src={filteredImages[currentIndex].src}
                    alt={filteredImages[currentIndex].alt}
                    className="max-w-full max-h-full object-contain"
                  />
                </AnimatePresence>

                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white">
                  {currentIndex + 1} / {filteredImages.length}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
