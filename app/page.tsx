import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Leaf, Clock, Lightbulb, Home, Wrench, Truck, Facebook, Instagram, Twitter } from "lucide-react"
import Image from "next/image"

export default function ModuhouseLanding() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#113826] to-[#1a4d35] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="mb-8">
                <Image src="/images/logo.png" alt="MODUHOUSE" width={200} height={120} className="mx-auto lg:mx-0" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Viviendas Sostenibles que <span className="text-[#9c7945]">Transforman Vidas</span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed">
                Construcción modular, rápida y accesible con contenedores marítimos reutilizados.
              </p>
              <Button
                size="lg"
                className="bg-[#9c7945] hover:bg-[#8a6a3d] text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Solicita tu Cotización
              </Button>
            </div>
            <div className="flex-1">
              <div className="relative">
                <img src="/modern-container-home.png" alt="Casa modular MODUHOUSE" className="rounded-lg shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Moduhouse Difference */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#113826] mb-6">La Diferencia MODUHOUSE</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Revolucionamos la construcción con soluciones innovadoras y sostenibles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#113826] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-8 h-8 text-[#9c7945]" />
                </div>
                <h3 className="text-2xl font-bold text-[#113826] mb-4">Sostenibilidad</h3>
                <p className="text-gray-600 leading-relaxed">
                  Reutilizamos contenedores, cuidando el medio ambiente y reduciendo la huella de carbono.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#113826] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-[#9c7945]" />
                </div>
                <h3 className="text-2xl font-bold text-[#113826] mb-4">Rapidez</h3>
                <p className="text-gray-600 leading-relaxed">
                  Entrega eficiente y rápida, con un proceso simplificado desde el diseño hasta la instalación.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#113826] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="w-8 h-8 text-[#9c7945]" />
                </div>
                <h3 className="text-2xl font-bold text-[#113826] mb-4">Innovación & Calidad</h3>
                <p className="text-gray-600 leading-relaxed">
                  Hogares resistentes, personalizables y con tecnología integrada.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#113826] mb-6">Nuestro Proceso</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Tres pasos simples hacia tu hogar sostenible</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#9c7945] rounded-full flex items-center justify-center mx-auto mb-6">
                <Home className="w-10 h-10 text-white" />
              </div>
              <div className="w-8 h-8 bg-[#9c7945] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                1
              </div>
              <h3 className="text-2xl font-bold text-[#113826] mb-4">Diseño</h3>
              <p className="text-gray-600 leading-relaxed">
                Personaliza tu hogar modular según tus necesidades y gustos únicos.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#9c7945] rounded-full flex items-center justify-center mx-auto mb-6">
                <Wrench className="w-10 h-10 text-white" />
              </div>
              <div className="w-8 h-8 bg-[#9c7945] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                2
              </div>
              <h3 className="text-2xl font-bold text-[#113826] mb-4">Construcción</h3>
              <p className="text-gray-600 leading-relaxed">
                Proceso rápido en taller con los más altos estándares de calidad.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#9c7945] rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-10 h-10 text-white" />
              </div>
              <div className="w-8 h-8 bg-[#9c7945] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                3
              </div>
              <h3 className="text-2xl font-bold text-[#113826] mb-4">Instalación</h3>
              <p className="text-gray-600 leading-relaxed">
                Entrega e instalación profesional directamente en tu terreno.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Homes */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#113826] mb-6">Nuestros Hogares</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Diseños modernos y funcionales para cada estilo de vida
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="relative h-64">
                <img src="/modern-container-home.png" alt="Modelo Familiar" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-[#113826] mb-2">Modelo Familiar</h3>
                <p className="text-gray-600">
                  Espacioso y cómodo, perfecto para familias que buscan un hogar sostenible.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="relative h-64">
                <img src="/compact-container-studio.png" alt="Estudio Urbano" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-[#113826] mb-2">Estudio Urbano</h3>
                <p className="text-gray-600">Compacto y eficiente, ideal para profesionales jóvenes en la ciudad.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="relative h-64">
                <img src="/luxury-container-home.png" alt="Casa Premium" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-[#113826] mb-2">Casa Premium</h3>
                <p className="text-gray-600">
                  Lujo y sostenibilidad combinados en un diseño arquitectónico excepcional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-[#113826] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              ¿Listo para construir tu <span className="text-[#9c7945]">hogar sostenible</span>?
            </h2>
            <p className="text-xl mb-12 text-gray-200">
              Completa el formulario y recibe tu cotización personalizada sin compromiso
            </p>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <form className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Input
                      placeholder="Nombre completo"
                      className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Correo electrónico"
                      className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                    />
                  </div>
                  <div>
                    <Input
                      type="tel"
                      placeholder="Teléfono"
                      className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                    />
                  </div>
                  <div>
                    <Input
                      placeholder="Ciudad"
                      className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Textarea
                      placeholder="Cuéntanos sobre tu proyecto..."
                      className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 min-h-[120px]"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Button
                      size="lg"
                      className="w-full bg-[#9c7945] hover:bg-[#8a6a3d] text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Obtén tu Cotización Gratuita
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f2f1f] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Image src="/images/logo.png" alt="MODUHOUSE" width={150} height={90} className="mb-4" />
              <p className="text-gray-300 leading-relaxed">
                Transformando vidas a través de viviendas sostenibles y modulares.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#9c7945]">Empresa</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-300 hover:text-[#9c7945] transition-colors">
                    Nosotros
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-[#9c7945] transition-colors">
                    Nuestra Misión
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-[#9c7945] transition-colors">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#9c7945]">Cobertura</h4>
              <p className="text-gray-300">Regiones Metropolitana y de Valparaíso</p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#9c7945]">Síguenos</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-[#9c7945] transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-300 hover:text-[#9c7945] transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-300 hover:text-[#9c7945] transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2024 MODUHOUSE. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
