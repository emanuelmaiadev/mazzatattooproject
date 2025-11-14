'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules'
import { Play, MessageSquare, Star, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect } from 'react' // Importar useEffect para o listener de teclado
import type { Swiper as SwiperType } from 'swiper'
// Importando os dados de videoTestimonials do siteData.ts
import { siteData, videoTestimonials as siteVideoTestimonials } from '@/data/siteData' 

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

// Interface VideoTestimonial e Comment (mantidas, mas o tipo real virá do siteData.ts)
interface Comment {
  id: number
  author: string
  text: string
  timestamp: string
}

interface VideoTestimonial {
  id: number
  videoUrl: string
  thumbnail: string
  title: string
  clientName: string
  rating: number
  comments: Comment[]
}

// **ALTERAÇÃO 1: Usar os dados de siteData.ts**
// Substituímos a definição local de videoTestimonials pela importação de siteData.ts
const videoTestimonials: VideoTestimonial[] = siteVideoTestimonials as VideoTestimonial[]

export default function VideoTestimonials() {
  const [selectedVideo, setSelectedVideo] = useState<VideoTestimonial | null>(null)
  const [newComment, setNewComment] = useState('')
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null)

  const handleAddComment = () => {
    if (!newComment.trim() || !selectedVideo) return

    const comment: Comment = {
      id: Date.now(),
      author: 'Você',
      text: newComment,
      timestamp: 'Agora',
    }

    if (selectedVideo) {
      const updatedVideo = {
        ...selectedVideo,
        comments: [...selectedVideo.comments, comment],
      }
      setSelectedVideo(updatedVideo)
    }
    setNewComment('')
  }

  const openVideoModal = (video: VideoTestimonial) => {
    setSelectedVideo(video)
  }

  const closeVideoModal = () => {
    setSelectedVideo(null)
  }

  // Implementação do fechamento por ESC
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeVideoModal()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, []) // O array vazio garante que o efeito só rode uma vez na montagem do componente

  // **Função auxiliar para verificar se é um vídeo local (MP4) ou um embed (YouTube)**
  const isLocalVideo = (url: string) => url.startsWith('/videos/')

  return (
    <section id="testimonials" className="py-20 sm:py-24 lg:py-32 bg-dark-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-primary-400 bg-clip-text text-transparent">
            Depoimentos em Vídeo
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            Veja o que nossos clientes têm a dizer sobre nossa arte
          </p>
        </motion.div>

        {/* Swiper Carousel */}
        <div className="relative">
          <Swiper
            onSwiper={setSwiperRef}
            modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
            }}
            className="pb-12 sm:pb-16"
          >
            {videoTestimonials.map((video) => (
              <SwiperSlide key={video.id} className="!w-[300px] sm:!w-[350px] lg:!w-[400px]">
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-dark-200 rounded-xl overflow-hidden border border-dark-300 hover:border-primary-500 transition-all cursor-pointer group"
                  onClick={() => openVideoModal(video)}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="p-4 bg-primary-600/80 rounded-full group-hover:bg-primary-600 transition-colors">
                        <Play className="text-white w-8 h-8 sm:w-10 sm:h-10 fill-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: video.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 sm:w-5 sm:h-5 fill-primary-500 text-primary-500"
                        />
                      ))}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2 text-white group-hover:text-primary-400 transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base mb-3">{video.clientName}</p>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <MessageSquare className="w-4 h-4" />
                      <span>{video.comments.length} comentários</span>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => swiperRef?.slidePrev()}
              className="p-3 bg-dark-200 hover:bg-dark-300 text-white rounded-full transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => swiperRef?.slideNext()}
              className="p-3 bg-dark-200 hover:bg-dark-300 text-white rounded-full transition-colors"
              aria-label="Próximo"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 overflow-y-auto"
              onClick={closeVideoModal} 
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}

                className="bg-dark-200 rounded-xl max-w-full w-full max-h-full sm:max-w-4xl sm:max-h-[90vh] overflow-y-auto relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4 sm:p-6">
                  <button
                    onClick={closeVideoModal}
                    className="absolute top-4 right-4 text-white hover:text-primary-500 transition-colors z-10 p-2 bg-black/50 rounded-full"
                    aria-label="Fechar"
                  >
                    <X size={24} />
                  </button>

                  <div className="aspect-video mb-6 rounded-lg overflow-hidden">
                    {isLocalVideo(selectedVideo.videoUrl) ? (
                      <video
                        controls
                        autoPlay
                        poster={selectedVideo.thumbnail}
                      
                        className="w-full h-full object-contain" 
                      >
                        <source src={selectedVideo.videoUrl} type="video/mp4" />
                        Seu navegador não suporta a tag de vídeo.
                      </video>
                    ) : (
                      <iframe
                        src={selectedVideo.videoUrl}
                        title={selectedVideo.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                  </div>

                  {/* Video Info */}
                  <div className="mb-6">
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: selectedVideo.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-primary-500 text-primary-500"
                        />
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{selectedVideo.title}</h3>
                    <p className="text-gray-400">{selectedVideo.clientName}</p>
                  </div>

                  <div className="bg-dark-300 p-4 rounded-lg">
                    <h4 className="text-xl font-semibold mb-4 text-white">Comentários</h4>
                    <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                      {selectedVideo.comments.map((comment) => (
                        <div key={comment.id} className="border-b border-dark-400 pb-3 last:border-b-0">
                          <p className="text-sm font-semibold text-primary-400">{comment.author}</p>
                          <p className="text-gray-300 mt-1">{comment.text}</p>
                          <p className="text-xs text-gray-500 mt-1">{comment.timestamp}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-dark-400">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Adicione um comentário..."
                        className="w-full p-3 bg-dark-400 text-white rounded-lg border border-dark-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors resize-none"
                        rows={3}
                      />
                      <button
                        onClick={handleAddComment}
                        className="mt-2 w-full sm:w-auto px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
                      >
                        Enviar Comentário
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
