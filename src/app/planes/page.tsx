import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function PlanesPage() {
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
              <Link href="/planes" className="text-orange-600 font-medium">Planes</Link>
              <Link href="/demo" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Demo</Link>
              <Link href="/contacto" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Contacto</Link>
              <Link href="/acceso" className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors">
                Acceso Delegados
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="bg-gray-50 min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-orange-50 to-red-50 py-16">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Planes <span className="text-orange-600">Custodia360</span>
            </h1>
            <p className="text-xl text-gray-600 mb-4">
              Todos los planes incluyen exactamente lo mismo
            </p>
            <p className="text-lg text-gray-500 mb-8">
              Solo cambia el precio según el número de menores en tu entidad
            </p>
            <div className="inline-block bg-green-600 text-white px-6 py-2 rounded-full font-bold">
              ✓ Implementación garantizada en 72 horas
            </div>
          </div>
        </section>

        {/* What's Included Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">¿Qué incluye TODOS los planes?</h2>
              <p className="text-xl text-gray-600">Cumplimiento 100% de la LOPIVI sin excepciones</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Delegado de Protección</h3>
                <p className="text-gray-600 text-sm">
                  Designación y certificación oficial según normativa LOPIVI
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Plan de Protección</h3>
                <p className="text-gray-600 text-sm">
                  Plan personalizado y protocolos de actuación específicos
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Formación Personal</h3>
                <p className="text-gray-600 text-sm">
                  Formación completa y certificados para todo el personal
                </p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Mantenimiento</h3>
                <p className="text-gray-600 text-sm">
                  Actualizaciones automáticas y soporte continuo
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 max-w-4xl mx-auto">
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">¿Por qué todos los planes incluyen lo mismo?</h3>
              <p className="text-gray-700 text-center">
                La LOPIVI exige el mismo nivel de protección para todos los menores, independientemente del tamaño de la entidad.
                Por eso todos nuestros planes incluyen exactamente los mismos servicios y garantías.
              </p>
            </div>
          </div>
        </section>

        {/* Plans Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Elige tu plan según número de menores</h2>
              <p className="text-xl text-gray-600 mb-8">Precios justos y transparentes</p>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 max-w-4xl mx-auto">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    ℹ
                  </div>
                  <h3 className="text-lg font-bold text-blue-900">Facilitamos tu contratación</h3>
                </div>
                <p className="text-blue-800 mb-2">
                  Todos nuestros precios se dividen en 2 pagos iguales para mayor comodidad
                </p>
                <p className="text-blue-700 text-sm">
                  <span className="font-semibold">Ejemplo:</span> Plan 50 = 19€ hoy + 19€ a los 6 meses (Total: 38€ + IVA)
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Plan 50 */}
              <Card className="border-2 border-blue-200 bg-white">
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Plan 50</h3>
                  <p className="text-gray-600 mb-4">Para entidades de 1 hasta 50 menores</p>
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-blue-600 mb-1">19€</div>
                    <p className="text-sm text-gray-600">(+IVA) Pago inicial</p>
                    <p className="text-sm text-gray-600">+ 19€ a los 6 meses (+IVA)</p>
                    <p className="text-sm text-blue-600 font-semibold">Implementación completa en 72h</p>
                  </div>
                  <div className="text-left mb-6">
                    <p className="font-bold mb-3">✅ Todo incluido:</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Delegado de protección certificado</li>
                      <li>• Plan de protección personalizado</li>
                      <li>• Protocolos de actuación específicos</li>
                      <li>• Formación completa del personal</li>
                      <li>• Documentación completa LOPIVI</li>
                      <li>• Sistema de gestión digital</li>
                      <li>• Mantenimiento y actualizaciones</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Contratar Ahora
                  </Button>
                </CardContent>
              </Card>

              {/* Plan 200 */}
              <Card className="border-2 border-green-200 bg-white">
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Plan 200</h3>
                  <p className="text-gray-600 mb-4">Para entidades de 51 hasta 200 menores</p>
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-green-600 mb-1">49€</div>
                    <p className="text-sm text-gray-600">(+IVA) Pago inicial</p>
                    <p className="text-sm text-gray-600">+ 49€ a los 6 meses (+IVA)</p>
                    <p className="text-sm text-green-600 font-semibold">Implementación completa en 72h</p>
                  </div>
                  <div className="text-left mb-6">
                    <p className="font-bold mb-3">✅ Todo incluido:</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Delegado de protección certificado</li>
                      <li>• Plan de protección personalizado</li>
                      <li>• Protocolos de actuación específicos</li>
                      <li>• Formación completa del personal</li>
                      <li>• Documentación completa LOPIVI</li>
                      <li>• Sistema de gestión digital</li>
                      <li>• Mantenimiento y actualizaciones</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Contratar Ahora
                  </Button>
                </CardContent>
              </Card>

              {/* Plan 500 */}
              <Card className="border-2 border-purple-200 bg-white">
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Plan 500</h3>
                  <p className="text-gray-600 mb-4">Para entidades de 201 hasta 500 menores</p>
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-purple-600 mb-1">105€</div>
                    <p className="text-sm text-gray-600">(+IVA) Pago inicial</p>
                    <p className="text-sm text-gray-600">+ 105€ a los 6 meses (+IVA)</p>
                    <p className="text-sm text-purple-600 font-semibold">Implementación completa en 72h</p>
                  </div>
                  <div className="text-left mb-6">
                    <p className="font-bold mb-3">✅ Todo incluido:</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Delegado de protección certificado</li>
                      <li>• Plan de protección personalizado</li>
                      <li>• Protocolos de actuación específicos</li>
                      <li>• Formación completa del personal</li>
                      <li>• Documentación completa LOPIVI</li>
                      <li>• Sistema de gestión digital</li>
                      <li>• Mantenimiento y actualizaciones</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    Contratar Ahora
                  </Button>
                </CardContent>
              </Card>

              {/* Plan 500+ */}
              <Card className="border-2 border-gray-300 bg-white">
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Plan 500+</h3>
                  <p className="text-gray-600 mb-4">Para entidades de 501 menores en adelante</p>
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-gray-700 mb-1">250€</div>
                    <p className="text-sm text-gray-600">(+IVA) Pago inicial</p>
                    <p className="text-sm text-gray-600">+ 250€ a los 6 meses (+IVA)</p>
                    <p className="text-sm text-gray-600 font-semibold">Para entidades multideporte</p>
                  </div>
                  <div className="text-left mb-6">
                    <p className="font-bold mb-3">✅ Todo incluido:</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Delegado de protección certificado</li>
                      <li>• Plan de protección personalizado</li>
                      <li>• Protocolos de actuación específicos</li>
                      <li>• Formación completa del personal</li>
                      <li>• Documentación completa LOPIVI</li>
                      <li>• Sistema de gestión digital</li>
                      <li>• Mantenimiento y actualizaciones</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-gray-600 hover:bg-gray-700 text-white">
                    Contratar Ahora
                  </Button>
                </CardContent>
              </Card>

              {/* Custodia Temporal */}
              <Card className="border-2 border-yellow-200 bg-yellow-50">
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Custodia Temporal</h3>
                  <p className="text-gray-600 mb-4">Para eventos, torneos y campus de hasta 60 días</p>
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-yellow-600 mb-1">39€</div>
                    <p className="text-sm text-gray-600">(+IVA) Pago único</p>
                    <p className="text-sm text-yellow-600 font-semibold">Protección temporal completa</p>
                    <p className="text-sm text-yellow-600">Cobertura integral del evento</p>
                  </div>
                  <div className="text-left mb-6">
                    <p className="font-bold mb-3">✅ Todo incluido:</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Delegado de protección temporal</li>
                      <li>• Protocolos básicos de actuación</li>
                      <li>• Documentación específica</li>
                      <li>• Cobertura completa del evento</li>
                      <li>• Formación básica del personal</li>
                      <li>• Comunicación con familias</li>
                      <li>• Soporte durante el evento</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
                    Contratar Ahora
                  </Button>
                </CardContent>
              </Card>

              {/* Kit Comunicación */}
              <Card className="border-2 border-teal-200 bg-teal-50">
                <CardContent className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Kit Comunicación</h3>
                  <p className="text-gray-600 mb-4">Material informativo LOPIVI personalizado</p>
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-teal-600 mb-1">30€</div>
                    <p className="text-sm text-gray-600">(+IVA) Pago único</p>
                    <p className="text-sm text-teal-600 font-semibold">Material completo incluido</p>
                    <p className="text-sm text-teal-600">Entrega en 72 horas</p>
                  </div>
                  <div className="text-left mb-6">
                    <p className="font-bold mb-3">✅ Todo incluido:</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Carteles informativos LOPIVI</li>
                      <li>• Comunicados para familias</li>
                      <li>• Templates personalizados</li>
                      <li>• Material didáctico básico</li>
                      <li>• Guía de implementación</li>
                      <li>• Documentos legales básicos</li>
                      <li>• Soporte de instalación</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                    Contratar Ahora
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">¿Por qué somos diferentes?</h2>
              <p className="text-xl text-gray-600">Comparación con métodos tradicionales</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full max-w-4xl mx-auto bg-white border border-gray-200 rounded-lg">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-bold text-gray-900">Característica</th>
                    <th className="text-center p-4 font-bold text-orange-600">Custodia360</th>
                    <th className="text-center p-4 font-bold text-gray-600">Consultorías Tradicionales</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4 font-medium text-gray-900">Tiempo de implementación</td>
                    <td className="p-4 text-center text-green-600 font-bold">72 horas</td>
                    <td className="p-4 text-center text-red-500 font-bold">3-6 meses</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium text-gray-900">Coste para entidad pequeña</td>
                    <td className="p-4 text-center text-green-600 font-bold">38€ total</td>
                    <td className="p-4 text-center text-red-500 font-bold">1.500€ - 3.000€</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium text-gray-900">Mantenimiento incluido</td>
                    <td className="p-4 text-center text-green-600 font-bold">✓ Sí</td>
                    <td className="p-4 text-center text-red-500 font-bold">✗ No</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium text-gray-900">Actualizaciones normativas</td>
                    <td className="p-4 text-center text-green-600 font-bold">✓ Automáticas</td>
                    <td className="p-4 text-center text-red-500 font-bold">✗ Manual</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-900">Soporte técnico</td>
                    <td className="p-4 text-center text-green-600 font-bold">✓ Incluido</td>
                    <td className="p-4 text-center text-red-500 font-bold">✗ Extra</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-orange-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">¿Listo para empezar?</h2>
            <p className="text-xl mb-8">Implementa LOPIVI en tu entidad en menos de 72 horas</p>
            <div className="flex justify-center gap-4">
              <Link href="/contacto" className="bg-white text-orange-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors">
                Contactar Ahora
              </Link>
              <Link href="/demo" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-orange-600 transition-colors">
                Ver Demo
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
