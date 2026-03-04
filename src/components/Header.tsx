import { motion } from 'motion/react';
import {
  ShoppingCart,
  Home,
  UtensilsCrossed,
  Phone,
  MapPin,
} from 'lucide-react';

import eurekaLogo from '../assets/eureka-logo.png';

export function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    {
      label: 'Inicio',
      icon: Home,
      onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    },
    {
      label: 'Departamentos',
      icon: UtensilsCrossed,
      onClick: () => scrollToSection('departments'),
    },
    {
      label: 'Servicios',
      icon: ShoppingCart,
      onClick: () => scrollToSection('services'),
    },
    {
      label: 'Ubicación',
      icon: MapPin,
      onClick: () => scrollToSection('location'),
    },
    // {
    //   label: 'Contacto',
    //   icon: Phone,
    //   onClick: () => scrollToSection('contact'),
    // },
  ];

  return (
    <header className='sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm'>
      <div className='max-w-7xl mx-auto px-4 md:px-8 lg:px-12'>
        <div className='flex items-center justify-between h-16'>
          {/* Logo and Brand Name */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className='flex items-center gap-3'
          >
            <div className='bg-[#dd0121]'>
              <img
                src={eurekaLogo.src}
                alt='Eureka Logo'
                className='h-10 w-auto'
              />
            </div>
            <div className='hidden sm:block'>
              <span
                className='text-xl'
                style={{ color: '#dd0121', fontWeight: 600 }}
              >
                HIPERMERCADO EUREKA
              </span>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='hidden md:flex items-center gap-1'
          >
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={index}
                  onClick={item.onClick}
                  className='flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-white rounded-md transition-all duration-300'
                  style={
                    {
                      '--hover-bg': '#dd0121',
                    } as React.CSSProperties
                  }
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#dd0121';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#374151';
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className='w-4 h-4' />
                  <span className='text-sm'>{item.label}</span>
                </motion.button>
              );
            })}
          </motion.nav>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className='md:hidden p-2 rounded-md hover:bg-gray-100'
            onClick={() => {
              const menu = document.getElementById('mobile-menu');
              if (menu) {
                menu.classList.toggle('hidden');
              }
            }}
          >
            <svg
              className='w-6 h-6'
              style={{ color: '#dd0121' }}
              fill='none'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <div id='mobile-menu' className='hidden md:hidden pb-4'>
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={() => {
                  item.onClick();
                  document
                    .getElementById('mobile-menu')
                    ?.classList.add('hidden');
                }}
                className='w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-md transition-colors'
              >
                <Icon className='w-5 h-5' style={{ color: '#dd0121' }} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
