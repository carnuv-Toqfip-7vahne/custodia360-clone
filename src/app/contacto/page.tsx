import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">C</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Custodia360</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-orange-600 font-medium">Inicio</Link>
              <Link href="/servicios" className="text-gray-700 hover:text-orange-600 font-medium">Servicios</Link>
              <Link href="/planes" className="text-gray-700 hover:text-orange-600 font-medium">Planes</Link>
              <Link href="/demo" className="text-gray-700 hover:text-orange-600 font-medium">Demo</Link>
              <Link href="/contacto" className="text-orange-600 font-medium">Contacto</Link>
              <Link href="/acceso" className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700">
                Acceso Delegados
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Contacta con <span className="text-orange-600">Custodia360</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              ¿Tienes dudas sobre la implementación LOPIVI? Estamos aquí para ayudarte
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <span className="text-orange-600 text-xl">📞</span>
                    <div>
                      <h3 className="font-bold text-gray-900">Teléfono</h3>
                      <p className="text-gray-600">678 771 198</p>
                      <p className="text-sm text-gray-500">Lunes a Viernes, 9:00 - 18:00</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <span className="text-orange-600 text-xl">✉️</span>
                    <div>
                      <h3 className="font-bold text-gray-900">Email</h3>
                      <p className="text-gray-600">info@custodia360.es</p>
                      <p className="text-sm text-gray-500">Respuesta en menos de 72 horas</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <span className="text-orange-600 text-xl">📍</span>
                    <div>
                      <h3 className="font-bold text-gray-900">Ubicación</h3>
                      <p className="text-gray-600">Barcelona, España</p>
                      <p className="text-sm text-gray-500">Servicios en toda España</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Envíanos un Mensaje</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                      placeholder="tu@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje *</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                      placeholder="Tu consulta..."
                    />
                  </div>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 text-lg">
                    Enviar Mensaje
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-orange-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">¿Listo para empezar?</h2>
            <p className="text-xl mb-8">Implementa LOPIVI en tu entidad en menos de 72 horas</p>
            <div className="flex justify-center gap-4">
              <Link href="/planes" className="bg-white text-orange-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100">
                Ver Planes
              </Link>
              <Link href="/demo" className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-orange-600">
                Ver Demo
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
