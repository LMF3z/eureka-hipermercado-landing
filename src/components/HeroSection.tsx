import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import eurekaStore from '../assets/eureka-store.png';
import farmacia from '../assets/eureka-farmacia.png';
import tecnoEureka from '../assets/tecno-eureka.png';
import icegurt from '../assets/icegurt.png';
import carniceria from '../assets/carniceria.png';
import productosFrescos from '../assets/fresh-products.png';

const slides = [
  eurekaStore,
  farmacia,
  tecnoEureka,
  icegurt,
  carniceria,
  productosFrescos,
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const scrollToNext = () => {
    const departmentsSection = document.getElementById('departments');
    if (departmentsSection) {
      departmentsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const benefits = [
    'Productos frescos todos los días',
    'Los mejores precios del mercado',
    'Atención personalizada y cercana',
    'Amplia variedad de marcas y productos',
  ];

  return (
    <section className='relative overflow-hidden min-h-175 flex items-center'>
      {/* Background Images Slider */}
      <div className='absolute inset-0 z-0'>
        <AnimatePresence mode='wait'>
          <motion.img
            key={currentSlide}
            src={slides[currentSlide].src}
            alt='Hipermercado Eureka'
            className='w-full h-full object-cover'
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
        <div className='absolute inset-0 bg-linear-to-r from-black/85 via-black/70 to-black/50' />
      </div>

      {/* Content */}
      <div className='relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 w-full'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='max-w-2xl'
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className='mb-6 text-white text-5xl md:text-6xl lg:text-7xl'>
              Tu Supermercado de Confianza en Villa del Rosarío
            </h1>
          </motion.div>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className='text-white/95 mb-8 text-lg'
          >
            Donde la calidad se encuentra con los mejores precios para hacer
            feliz a tu familia.
          </motion.p>

          {/* Benefits List */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className='space-y-3'
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className='flex items-center gap-3'
              >
                <div
                  className='w-6 h-6 rounded-full flex items-center justify-center shrink-0'
                  style={{ backgroundColor: '#dd0121' }}
                >
                  <Check className='w-4 h-4 text-white' />
                </div>
                <span className='text-white'>{benefit}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Slide Indicators */}
      <div className='absolute bottom-20 right-8 z-10 flex flex-col gap-2'>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'h-8' : 'bg-white/50 hover:bg-white/70'
            }`}
            style={index === currentSlide ? { backgroundColor: '#dd0121' } : {}}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className='absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer'
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={scrollToNext}
      >
        <ChevronDown className='w-8 h-8 text-white' />
      </motion.div>
    </section>
  );
}
