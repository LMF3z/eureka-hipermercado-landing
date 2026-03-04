import { motion } from "motion/react";
import { MapPin } from "lucide-react";

export function MapSection() {
  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="w-8 h-8" style={{ color: '#dd0121' }} />
            <h2 style={{ color: '#dd0121' }}>Encuéntranos</h2>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Visítanos en Villa del Rosario, Estado Zulia
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl overflow-hidden shadow-2xl"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d245.32697873725633!2d-72.3145626345998!3d10.323336649957334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e8a132cb003f83b%3A0xf496f04040d4f891!2sHipermercado%20Eureka*21!5e0!3m2!1ses!2sve!4v1770674295065!5m2!1ses!2sve"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación Hipermercado Eureka"
          />
        </motion.div>


      </div>
    </section>
  );
}
