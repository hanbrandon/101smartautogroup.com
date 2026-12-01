"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';
import { getGalleryImages, GalleryImage, DEFAULT_GALLERY_IMAGES } from '@/lib/sanity/queries';
import { useI18n } from '@/components/providers/i18n-provider';

export const FeaturedCard = () => {
  const { t } = useI18n();
  const [images, setImages] = useState<GalleryImage[]>(DEFAULT_GALLERY_IMAGES);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    getGalleryImages().then((data) => {
      if (data && data.length > 0) {
        setImages(data);
      }
    });
  }, []);

  const gridCols = images.length === 1
    ? 'grid-cols-1'
    : images.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="py-20 scroll-mt-24" id="gallery">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-[10px] uppercase font-black tracking-[0.4em] text-theme-accent mb-4 block">
            {t.featured.eyebrow}
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-theme-fg">
            {t.featured.heading}
          </h3>
        </div>

        <div className={`grid ${gridCols} gap-8`}>
          {images.map((img, idx) => (
            <motion.div
              key={img._key || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedImage(img.image)}
              className="relative aspect-video rounded-[32px] overflow-hidden group cursor-pointer bg-theme-surface border border-theme-border shadow-sm"
            >
              <img
                src={img.image}
                alt={img.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transform scale-90 group-hover:scale-100 transition-transform duration-500">
                  <ZoomIn size={32} />
                </div>
              </div>

              {img.caption && (
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-medium">{img.caption}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-6xl w-full aspect-video rounded-[32px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt={t.featured.enlargedAlt}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-theme-primary/80 text-theme-primary-fg flex items-center justify-center hover:bg-theme-accent hover:text-theme-accent-fg transition-all cursor-pointer"
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
