import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import eurekaLogo from '../assets/eureka-logo.png';

export function Footer() {
  const socialLinks = [
    //{ icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    {
      icon: Instagram,
      href: 'https://www.instagram.com/eurekahipermercado/',
      label: 'Instagram',
    },
    //{ icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ];

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/584120149464', '_blank');
  };

  return (
    <footer className='text-white py-12' style={{ backgroundColor: '#dd0121' }}>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='grid md:grid-cols-3 gap-8 mb-8'>
          {/* Logo and description */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={eurekaLogo.src}
              alt='Eureka Logo'
              className='w-40 h-auto mb-4'
            />
            <p className='text-white/90'>
              Tu supermercado de confianza en Maracaibo. Calidad, frescura y
              precios accesibles para toda la familia.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className='text-white mb-4'>Enlaces Rápidos</h3>
            <ul className='space-y-2'>
              <li>
                <a
                  href='#'
                  className='text-white/80 hover:text-white transition-colors'
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='text-white/80 hover:text-white transition-colors'
                >
                  Nuestros Servicios
                </a>
              </li>
              {/* <li>
                <a
                  href='#contact'
                  className='text-white/80 hover:text-white transition-colors'
                >
                  Contacto
                </a>
              </li> */}
              <li>
                <a
                  href='#'
                  className='text-white/80 hover:text-white transition-colors'
                >
                  Promociones
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className='text-white mb-4'>Síguenos</h3>
            <div className='flex gap-3 mb-6'>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors'
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <Icon className='w-5 h-5' />
                  </motion.a>
                );
              })}
            </div>

            <Button
              onClick={handleWhatsAppClick}
              className='text-white w-full'
              style={{ backgroundColor: '#25D366' }}
            >
              <MessageCircle className='w-5 h-5 mr-2' />
              Contáctanos por WhatsApp
            </Button>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className='border-t border-white/20 pt-6 text-center text-white/70'
        >
          <p>
            © {new Date().getFullYear()} Hipermercado Eureka. Todos los derechos
            reservados.
          </p>
          <p className='mt-2 italic'>
            "En Eureka, cada cliente es parte de nuestra familia, y cada día es
            una nueva oportunidad para servir mejor."
          </p>
        </motion.div>
      </div>

      {/* Floating WhatsApp Button */}
      <motion.div
        className='fixed bottom-6 right-6 z-50'
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      >
        <motion.button
          onClick={handleWhatsAppClick}
          className='w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-colors'
          style={{ backgroundColor: '#25D366' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          aria-label='WhatsApp'
        >
          <MessageCircle className='w-7 h-7 text-white' />
        </motion.button>
      </motion.div>
    </footer>
  );
}
