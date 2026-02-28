
import React from 'react';
import { motion } from 'framer-motion';

const photos = [
  { src: '/gallery-1.jpg', alt: 'Krish Patel', span: 'col-span-1 row-span-2' },
  { src: '/hero-photo.png', alt: 'Krish Patel', span: 'col-span-1 row-span-1' },
  { src: '/gallery-2.jpg', alt: 'Krish Patel', span: 'col-span-1 row-span-1' },
];

const Gallery: React.FC = () => {
  return (
    <div>
      <motion.h2
        className="text-xs font-black tracking-[0.3em] text-zinc-600 uppercase mb-12"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Gallery
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {photos.map((photo, index) => (
          <motion.div
            key={index}
            className={`${photo.span} relative overflow-hidden rounded-2xl sm:rounded-3xl group cursor-pointer`}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative w-full h-full min-h-[280px] sm:min-h-[320px]">
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                draggable={false}
              />
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
