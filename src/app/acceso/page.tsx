import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function AccesoPage() {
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
              <Link href="/" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Inicio</Link>
              <Link href="/servicios" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Servicios</Link>
              <Link href="/planes" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Planes</Link>
              <Link href="/demo" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Demo</Link>
              <Link href="/contacto" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Contacto</Link>
              <Link href="/acceso" className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors">
                Acceso Delegados
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Acceso <span className="text-green-600">Delegados</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Área privada para delegados de protección certificados
            </p>
            <div className="inline-block bg-green-600 text-white px-6 py-2 rounded-full font-bold">
              🔒 Acceso seguro con credenciales
            </div>
          </div>
        </section>

        {/* Login Section */}
        <section className="py-16 bg-white">
          <div className="max-w-md mx-auto px-4">
            <Card className="border-2 border-green-200">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl font-bold mx-auto mb-4">
                    🛡️
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Iniciar Sesión</h2>
                  <p className="text-gray-600">Accede a tu dashboard de gestión LOPIVI</p>
                </div>

                <form className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email del delegado
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600"
                      placeholder="delegado@tuentidad.es"
                    />
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                      Contraseña
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600"
                      placeholder="••••••••"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="remember"
                        name="remember"
                        type="checkbox"
                        className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label htmlFor="remember" className="ml-2 block text-sm text-gray-900">
                        Recordarme
                      </label>
                    </div>
                    <div className="text-sm">
                      <a href="#" className="font-medium text-green-600 hover:text-green-500">
                        ¿Olvidaste tu contraseña?
                      </a>
                    </div>
                  </div>

                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg">
                    Acceder al Dashboard
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                    ¿No tienes acceso?
                    <Link href="/contacto" className="font-medium text-green-600 hover:text-green-500 ml-1">
                      Contacta con nosotros
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-3">
                      ℹ
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">¿Eres nuevo delegado?</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Una vez implementado tu sistema LOPIVI, recibirás por email tus credenciales de acceso al dashboard.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Acceso inmediato tras la implementación</li>
                    <li>• Credenciales enviadas por email seguro</li>
                    <li>• Soporte 24/7 para primer acceso</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold mr-3">
                      🎯
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">¿Qué encontrarás?</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Tu dashboard incluye todas las herramientas necesarias para gestionar la protección de menores.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Panel de control completo</li>
                    <li>• Gestión de casos e incidentes</li>
                    <li>• Informes automáticos</li>
                    <li>• Comunicación con familias</li>
                    <li>• Seguimiento de formaciones</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Demo CTA */}
        <section className="py-16 bg-green-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">¿Quieres ver cómo funciona?</h2>
            <p className="text-xl mb-8">Prueba nuestro dashboard demo antes de implementar tu sistema</p>
            <div className="flex justify-center gap-4">
              <Link href="/demo" className="bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors">
                Ver Demo Interactivo
              </Link>
              <Link href="/planes" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-colors">
                Ver Planes
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
