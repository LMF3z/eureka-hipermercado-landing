import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from './ui/carousel';
import eurekaStore from '../assets/eureka-store.png';
import farmacia from '../assets/eureka-farmacia.png';
import tecnoEureka from '../assets/tecno-eureka.png';
import icegurt from '../assets/icegurt.png';
import carniceria from '../assets/carniceria.png';
import productosFrescos from '../assets/fresh-products.png';

const slides = [
  {
    image: eurekaStore,
    title: 'Hipermercado Eureka',
    description: 'Tu supermercado de confianza en Maracaibo',
  },
  {
    image: farmacia,
    title: 'FarmaEureka',
    description: 'Tu salud es nuestra prioridad',
  },
  {
    image: tecnoEureka,
    title: 'TecnoEureka',
    description: 'Tecnología y servicio técnico especializado',
  },
  {
    image: icegurt,
    title: 'Heladería Icegurt',
    description: 'Los mejores helados y yogurt frozen',
  },
  {
    image: carniceria,
    title: 'Carnicería Premium',
    description: 'Carnes frescas y de primera calidad',
  },
  {
    image: productosFrescos,
    title: 'Productos Frescos',
    description: 'Frutas y verduras de la mejor calidad',
  },
];

export function ImageSlider() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });

    // Auto-play
    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [api]);

  return (
    <section id='departments' className='py-16 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4'>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center mb-12'
        >
          <h2 className='mb-4' style={{ color: '#dd0121' }}>
            Nuestros Departamentos
          </h2>
          <p className='text-gray-600 max-w-2xl mx-auto'>
            Descubre la variedad y calidad que tenemos para ti
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='relative'
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: 'start',
              loop: true,
            }}
            className='w-full'
          >
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index}>
                  <div className='relative h-[500px] rounded-xl overflow-hidden'>
                    <img
                      src={slide.image.src}
                      alt={slide.title}
                      className='w-full h-full object-cover'
                    />
                    <div className='absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent flex items-end'>
                      <div className='p-8 text-white'>
                        <h3 className='text-white mb-2'>{slide.title}</h3>
                        <p className='text-white/90'>{slide.description}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className='left-4' />
            <CarouselNext className='right-4' />
          </Carousel>

          {/* Dots indicator */}
          <div className='flex justify-center gap-2 mt-6'>
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === current ? 'w-8' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                style={index === current ? { backgroundColor: '#dd0121' } : {}}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
