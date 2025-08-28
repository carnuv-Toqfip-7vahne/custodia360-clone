import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center text-white font-bold">
              C
            </div>
            <span className="text-xl font-semibold text-gray-900">Custodia360</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-gray-900">Inicio</Link>
            <Link href="/servicios" className="text-gray-600 hover:text-gray-900">Servicios</Link>
            <Link href="/planes" className="text-gray-600 hover:text-gray-900">Planes</Link>
            <Link href="/demo" className="text-gray-600 hover:text-gray-900">Demo</Link>
            <Link href="/contacto" className="text-gray-600 hover:text-gray-900">Contacto</Link>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Acceso Delegados
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-8">
          ¿Cumples la <span className="text-orange-500">LOPIVI</span>?<br />
          ¿Tienes un plan de protección<br />
          <span className="text-orange-500">infantil</span>?
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Primera empresa automatizada de España que te permite implementar la LOPIVI y un Plan de
          Protección Infantil, automatizado en 72 horas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3">
            Ver Planes
          </Button>
          <Button size="lg" variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-50 px-8 py-3">
            Contactar
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-5xl font-bold text-orange-500 mb-2">72h</div>
            <p className="text-gray-600">Implementación completa</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-orange-500 mb-2">97%</div>
            <p className="text-gray-600">Reducción de costes</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-orange-500 mb-2">100%</div>
            <p className="text-gray-600">Automatizado</p>
          </div>
        </div>
      </section>

      {/* What is LOPIVI Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              ¿Qué es la <span className="text-blue-600">LOPIVI</span>?
            </h2>
            <p className="text-xl text-gray-600">
              Ley Orgánica de Protección Integral a la Infancia y la Adolescencia frente a la Violencia
            </p>
            <Badge className="mt-4 bg-blue-600 text-white">
              En vigor desde 25 de junio de 2021
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-blue-600 mb-4">¿Qué es la LOPIVI?</h3>
                <p className="text-gray-600 mb-4">
                  Es una ley española que obliga a todas las entidades que trabajen con menores a implementar medidas de protección.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Obligatoria para todas las entidades con menores</li>
                  <li>• Incluye: clubs deportivos, escuelas, centros de ocio, campamentos...</li>
                  <li>• Sanciones: desde 10.000€ hasta 1.000.000€</li>
                  <li>• Consecuencias: cierre temporal o definitivo</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-green-600 mb-4">¿Qué es un Plan de Protección?</h3>
                <p className="text-gray-600 mb-4">
                  Es el conjunto de medidas y protocolos que tu entidad debe tener para proteger a los menores.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Delegado de protección certificado</li>
                  <li>• Protocolos de actuación ante situaciones de riesgo</li>
                  <li>• Formación del personal en protección infantil</li>
                  <li>• Documentación completa y actualizada</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mandatory Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-orange-500 mb-4">
              Proceso Obligatorio para Cumplir la LOPIVI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600 mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Designar Delegado</h3>
              <p className="text-gray-600">Nombras y nosotros formamos a un delegado de protección certificado</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-2xl font-bold text-orange-600 mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Crear Protocolos</h3>
              <p className="text-gray-600">Desarrollar protocolos específicos de actuación</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-2xl font-bold text-green-600 mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Formar Personal</h3>
              <p className="text-gray-600">Capacitar a todo el equipo en protección infantil</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-2xl font-bold text-yellow-600 mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-2">Documentar Todo</h3>
              <p className="text-gray-600">Generar toda la documentación legal requerida</p>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Text CTA */}
      <section className="bg-gray-800 py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-white mb-2">Consulta el Texto Legal Oficial</h3>
          <p className="text-gray-300 mb-4">
            Ley Orgánica 8/2021, de 4 de junio, de protección integral a la infancia y la adolescencia frente a la violencia
          </p>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            Ver Ley Completa en BOE
          </Button>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-red-600 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-red-800 text-white mb-4">ESTADÍSTICAS REALES LOPIVI</Badge>
            <h2 className="text-4xl font-bold mb-4">
              Periodo 2021-2025: <span className="text-yellow-300">LA REALIDAD DE LAS INSPECCIONES</span>
            </h2>
            <p className="text-xl">Datos oficiales que demuestran la urgencia de cumplir la LOPIVI</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-6xl mx-auto mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-200 mb-2">2.847</div>
              <p className="text-sm">Inspecciones realizadas</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-300 mb-2">156</div>
              <p className="text-sm">Sanciones económicas</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-2">23</div>
              <p className="text-sm">Clausuras temporales</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-2">892</div>
              <p className="text-sm">Expedientes abiertos</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-200 mb-2">3.2M€</div>
              <p className="text-sm">Importe total en sanciones</p>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg max-w-4xl mx-auto text-center">
            <p className="text-white">
              <span className="text-red-300 font-bold">1 de cada 3</span> inspecciones realizadas, acaba en <span className="text-red-300 font-bold">expediente abierto</span><br />
              y de estas, <span className="text-red-300 font-bold">1 de cada 3</span> acaba en <span className="text-red-300 font-bold">sanción</span>
            </p>
          </div>
        </div>
      </section>

      {/* Sanctions Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-red-600 text-white mb-4">ALERTA LEGAL</Badge>
            <h2 className="text-4xl font-bold mb-4">
              ¿Sabes a qué <span className="text-red-600">SANCIONES</span> te expones?
            </h2>
            <p className="text-xl text-gray-600">El incumplimiento de la LOPIVI puede destruir tu entidad</p>
            <p className="text-lg text-gray-600 mt-2">
              Las sanciones van desde <span className="font-bold">10.000€</span> hasta <span className="font-bold">1.000.000€</span>, además del cierre definitivo
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-yellow-300 bg-yellow-50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    !
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-yellow-700">Infracciones LEVES</h3>
                    <p className="text-yellow-600 font-bold">Hasta 10.000€</p>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• No designar delegado de protección</li>
                  <li>• Carecer de protocolos básicos</li>
                  <li>• No formar al personal</li>
                  <li>• Documentación incompleta</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-300 bg-orange-50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    !
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-orange-700">Infracciones GRAVES</h3>
                    <p className="text-orange-600 font-bold">10.001€ - 100.000€</p>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• No actuar ante situación de riesgo</li>
                  <li>• Ocultar información a autoridades</li>
                  <li>• Protocolos inadecuados</li>
                  <li>• Reincidencia en infracciones leves</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-red-300 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    !
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-red-700">Infracciones MUY GRAVES</h3>
                    <p className="text-red-600 font-bold">100.001€ - 1.000.000€</p>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Permitir situaciones de violencia</li>
                  <li>• No comunicar casos graves</li>
                  <li>• Obstaculizar investigaciones</li>
                  <li>• Reincidencia en infracciones graves</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Additional Consequences */}
          <div className="bg-gray-800 p-8 rounded-lg max-w-6xl mx-auto mt-12">
            <h3 className="text-2xl font-bold text-white text-center mb-8">
              CONSECUENCIAS ADICIONALES (Además de las multas)
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold text-white mb-4">Para tu entidad:</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Cierre temporal (hasta 2 años)</li>
                  <li>• Cierre definitivo de la entidad</li>
                  <li>• Pérdida de licencias y autorizaciones</li>
                  <li>• Prohibición de trabajar con menores</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-4">Para los responsables:</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Responsabilidad penal personal</li>
                  <li>• Inhabilitación profesional</li>
                  <li>• Daños reputacionales irreparables</li>
                  <li>• Demandas civiles de familias</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Cases */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Button className="bg-red-600 hover:bg-red-700 text-white mb-4">
              CASOS REALES QUE YA ESTÁN OCURRIENDO
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Club Deportivo (Andalucía)</h3>
                <p className="text-red-600 font-bold mb-2">Sanción: 25.000€ + cierre temporal 6 meses</p>
                <p className="text-gray-600">
                  <span className="font-semibold">Motivo:</span> No tener delegado de protección ni protocolos cuando ocurrió un incidente con un menor.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Academia de Fútbol (Madrid)</h3>
                <p className="text-red-600 font-bold mb-2">Sanción: 45.000€ + inhabilitación directivos</p>
                <p className="text-gray-600">
                  <span className="font-semibold">Motivo:</span> Personal sin formación LOPIVI y falta de protocolos de actuación adecuados.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Centro de Ocio (Valencia)</h3>
                <p className="text-red-600 font-bold mb-2">Sanción: 15.000€ + cierre definitivo</p>
                <p className="text-gray-600">
                  <span className="font-semibold">Motivo:</span> No reportar situación sospechosa a las autoridades competentes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Campamento de Verano (Cataluña)</h3>
                <p className="text-red-600 font-bold mb-2">Sanción: 35.000€ + prohibición operar</p>
                <p className="text-gray-600">
                  <span className="font-semibold">Motivo:</span> Documentación LOPIVI inexistente y personal sin verificar antecedentes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Urgent CTA */}
      <section className="bg-red-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">NO ESPERES A QUE SEA DEMASIADO TARDE</h2>
          <p className="text-xl mb-4">Una sola inspección puede cerrar tu entidad para siempre</p>
          <p className="text-2xl mb-8">Custodia360 te protege de todas estas sanciones por solo <span className="font-bold">19€ + IVA</span></p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
              PROTÉGETE AHORA
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700 px-8 py-3">
              CONSULTA URGENTE
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Beneficios para Todos</h2>
            <p className="text-xl text-gray-600">Protección integral que beneficia a entidades, familias y menores</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl mr-4">
                    E
                  </div>
                  <h3 className="text-2xl font-bold text-blue-900">Para tu Entidad</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">Cumplimiento Completo</h4>
                    <p className="text-blue-700">conforme a la LOPIVI. Sin riesgos legales.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">Ahorro Brutal</h4>
                    <p className="text-blue-700">97% menos coste que consultorías tradicionales.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">Rapidez Extrema</h4>
                    <p className="text-blue-700">Implementación en 72 horas vs 3-6 meses.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">Tranquilidad Total</h4>
                    <p className="text-blue-700">Mantenimiento automático incluido.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">Reputación Protegida</h4>
                    <p className="text-blue-700">Evita sanciones y problemas de imagen.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-600 rounded flex items-center justify-center text-white font-bold text-xl mr-4">
                    F
                  </div>
                  <h3 className="text-2xl font-bold text-green-900">Para las Familias</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-green-900 mb-1">Seguridad Real</h4>
                    <p className="text-green-700">Personal verificado y protocolos claros.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-1">Transparencia Total</h4>
                    <p className="text-green-700">Sabes quién cuida de tus hijos.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-1">Prevención Activa</h4>
                    <p className="text-green-700">Sistemas de prevención, no solo reacción.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-1">Confianza Plena</h4>
                    <p className="text-green-700">Entidad certificada = tranquilidad familiar.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Roles and Responsibilities */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Roles y Responsabilidades</h2>
            <p className="text-xl text-gray-600 mb-2">Cada persona tiene un papel fundamental en la protección de los menores.</p>
            <p className="text-lg text-gray-600">Te explicamos qué debe hacer cada rol.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl mr-4">
                    D
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-blue-900">Delegado de Protección</h3>
                    <p className="text-blue-700 text-sm">Figura central del sistema LOPIVI</p>
                  </div>
                </div>
                <ul className="space-y-2 text-blue-800 text-sm">
                  <li>• Recibir comunicaciones sobre situaciones de violencia</li>
                  <li>• Evaluar la gravedad de las situaciones reportadas</li>
                  <li>• Adoptar las medidas de protección necesarias</li>
                  <li>• Comunicar a las autoridades cuando sea necesario</li>
                  <li>• Mantener registros confidenciales y seguros</li>
                  <li>• Formar al personal en protocolos de actuación</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-600 rounded flex items-center justify-center text-white font-bold text-xl mr-4">
                    P
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-green-900">Personal de la Entidad</h3>
                    <p className="text-green-700 text-sm">Todos los que trabajan con menores</p>
                  </div>
                </div>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>• Conocer y aplicar los protocolos de protección</li>
                  <li>• Reportar inmediatamente cualquier situación sospechosa</li>
                  <li>• Mantener un entorno seguro para los menores</li>
                  <li>• Participar en las formaciones obligatorias</li>
                  <li>• Colaborar con las investigaciones internas</li>
                  <li>• Respetar la confidencialidad de los casos</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-orange-50 border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-orange-600 rounded flex items-center justify-center text-white font-bold text-xl mr-4">
                    F
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-orange-900">Familias y Menores</h3>
                    <p className="text-orange-700 text-sm">Participantes activos en la protección</p>
                  </div>
                </div>
                <ul className="space-y-2 text-orange-800 text-sm">
                  <li>• Reportar cualquier situación preocupante</li>
                  <li>• Conocer sus derechos y los de sus hijos</li>
                  <li>• Colaborar con las medidas de protección</li>
                  <li>• Mantener comunicación fluida con la entidad</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg max-w-6xl mx-auto mt-8">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold mr-4 mt-1">
                !
              </div>
              <div>
                <h4 className="text-lg font-bold text-yellow-800 mb-2">Importante: Responsabilidad Compartida</h4>
                <p className="text-yellow-800">
                  La protección de los menores es responsabilidad de todos. Cada rol tiene funciones específicas, pero todos debemos
                  trabajar juntos para crear un entorno seguro. La LOPIVI establece que <span className="font-bold">cualquier adulto que observe una situación de
                  riesgo tiene la obligación de actuar</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Nuestro Proceso</h2>
            <p className="text-xl text-gray-600">Implementación automatizada en 3 pasos simples</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-3xl font-bold text-blue-600 mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4">Contratación</h3>
              <p className="text-gray-600 mb-2">Selecciona tu plan y realiza el pago.</p>
              <p className="text-gray-600">Proceso 100% online en 2 minutos.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-3xl font-bold text-orange-600 mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4">Implementación</h3>
              <p className="text-gray-600 mb-2">Nuestro sistema automatizado</p>
              <p className="text-gray-600">implementa toda la LOPIVI en 72 horas.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-3xl font-bold text-green-600 mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4">Mantenimiento</h3>
              <p className="text-gray-600 mb-2">Mantenimiento continuo, actualizaciones automáticas y acceso 24/7 a protocolo</p>
              <p className="text-gray-600">de emergencia ante casos de violencia.</p>
            </div>
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3">
              Ver Demo Completo
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Planes Flexibles</h2>
            <p className="text-xl text-gray-600 mb-8">Todos los planes incluyen exactamente lo mismo</p>

            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  ℹ
                </div>
                <h3 className="text-xl font-bold text-blue-900">Facilitamos tu contratación</h3>
              </div>
              <p className="text-blue-800 mb-2">Todos nuestros precios se dividen en 2 pagos iguales para mayor comodidad</p>
              <p className="text-blue-700 text-sm">
                <span className="font-semibold">Ejemplo:</span> Plan 50 = 19€ hoy + 19€ a los 6 meses (Total: 38€ + IVA)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Plan 50 */}
            <Card className="border-2 border-blue-200">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Plan 50</h3>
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
            <Card className="border-2 border-green-200">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Plan 200</h3>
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
            <Card className="border-2 border-purple-200">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Plan 500</h3>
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
            <Card className="border-2 border-gray-300">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Plan 500+</h3>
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
                <h3 className="text-2xl font-bold mb-2">Custodia Temporal</h3>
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

            {/* Kit de Comunicación */}
            <Card className="border-2 border-teal-200 bg-teal-50">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Kit de Comunicación</h3>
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

      {/* Final CTA */}
      <section className="bg-orange-500 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">¿Listo para cumplir la LOPIVI en 72 horas?</h2>
          <p className="text-xl mb-8">Únete a las entidades que ya confían</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-3">
              Empezar Ahora
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-orange-600 px-8 py-3">
              Ver Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">¿Listo para cumplir la LOPIVI en 72 horas?</h2>
            <p className="text-xl text-gray-300 mb-8">Únete a las entidades que ya confían</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3">
                Empezar Ahora
              </Button>
              <Button size="lg" variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-950 px-8 py-3">
                Ver Demo
              </Button>
            </div>
          </div>

          <div className="flex justify-center space-x-6 mb-8">
            <div className="w-8 h-8 bg-gray-600 rounded"></div>
            <div className="w-8 h-8 bg-gray-600 rounded"></div>
            <div className="w-8 h-8 bg-gray-600 rounded"></div>
          </div>

          <div className="text-center text-gray-400 text-sm">
            <p>© 2025 Custodia360, propiedad de Sportsmotherland. Todos los derechos reservados.</p>
            <div className="mt-2 space-x-4">
              <Link href="/terminos" className="hover:text-white">Términos y Condiciones</Link>
              <Link href="/privacidad" className="hover:text-white">Política de Privacidad</Link>
              <Link href="/cookies" className="hover:text-white">Política de Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
