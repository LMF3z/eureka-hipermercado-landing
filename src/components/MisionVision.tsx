import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Target, Eye, Heart } from "lucide-react";

export function MisionVision() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4" style={{ color: '#dd0121' }}>Nuestros Pilares</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprometidos con la excelencia, la innovación y el desarrollo de nuestra comunidad
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="h-full border-2 border-gray-100 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#dd01211a' }}>
                    <Target className="w-6 h-6" style={{ color: '#dd0121' }} />
                  </div>
                  <CardTitle style={{ color: '#dd0121' }}>Nuestra Misión</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  En Hipermercado Eureka, nuestra misión es satisfacer las necesidades de nuestros
                  clientes mediante una amplia gama de productos y servicios que incluyen
                  alimentos, panadería, farmacia, heladería y carnicería, reconocidos por su
                  calidad, frescura y precios accesibles.
                </p>
                <p className="text-gray-700">
                  Nos esforzamos día a día por mantener altos estándares de eficiencia, garantizar
                  la competitividad de nuestros precios, promover la innovación en nuestras
                  instalaciones y ofrecer un servicio al cliente cálido y excepcional, asegurando
                  así una experiencia de compra integral, moderna y confiable.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full border-2 border-gray-100 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#dd01211a' }}>
                    <Eye className="w-6 h-6" style={{ color: '#dd0121' }} />
                  </div>
                  <CardTitle style={{ color: '#dd0121' }}>Nuestra Visión</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Ser reconocidos como el hipermercado líder en Venezuela, distinguido por su
                  solidez, innovación y dedicación a la satisfacción del cliente.
                </p>
                <p className="text-gray-700">
                  Aspiramos a consolidar una red de sucursales modernas, accesibles y sostenibles
                  en el estado Zulia y en diversas regiones del país, ofreciendo productos y
                  servicios de alta calidad que contribuyan al bienestar de las familias
                  venezolanas. Nos proyectamos como una empresa competitiva, responsable y humana,
                  que impulsa el desarrollo económico local, genera empleo y promueve la confianza
                  a través de la excelencia en cada aspecto de su gestión.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Card className="bg-gray-50 border-2 border-gray-100 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Heart className="w-8 h-8" style={{ color: '#dd0121' }} />
              </div>
              <p className="text-gray-800 italic">
                "En Eureka, cada cliente es parte de nuestra familia, y cada día es una nueva
                oportunidad para servir mejor."
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
