import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Wrench,
  Shield,
  Clock,
  DollarSign,
  Wind,
  Tv,
  Cpu,
  Plug,
  HelpCircle,
  Coffee,
  Menu,
  X,
  Phone,
  MapPin,
  Clock as ClockIcon,
  ChevronDown,
  ArrowUp,
  User,
  Star,
} from "lucide-react";
import { useLocalTheme } from "@/hooks/useLocalTheme";
import { useState, useEffect } from "react";
import heroImage from "@/assets/hero-repair.jpg";

export default function LandingPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useLocalTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
      setHeaderScrolled(window.scrollY > 50);

      // Animate elements on scroll
      const elements = document.querySelectorAll(".animate-element");
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight - 150) {
          element.classList.add("show");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const device = formData.get("device");
    const message = formData.get("message");

    const whatsappNumber = "584164175227";
    const whatsappMessage = `Hola Tecnoservicios J.A,%0A%0A*Nombre:* ${name}%0A*Teléfono:* ${phone}%0A*Electrodoméstico:* ${device}%0A%0A*Descripción del problema:*%0A${message}%0A%0AQuisiera solicitar un servicio de reparación.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header
        className={`fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50 transition-all ${
          headerScrolled ? "shadow-lg" : ""
        }`}
      >
        <div className="w-full px-6 sm:px-8 md:px-12 py-3">
          <div className="flex justify-between items-center gap-2 max-w-full">
            <div
              className="flex items-center gap-2 cursor-pointer flex-shrink-0"
              onClick={() => scrollToSection("inicio")}
            >
              <Wrench className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <h1 className="text-lg sm:text-2xl font-bold">
                <span className="text-primary">Tecnoservicios</span>{" "}
                <span className="text-secondary hidden xs:inline">J.A</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-6 flex-1 justify-center">
              {["inicio", "servicios", "nosotros", "faq", "contacto"].map(
                (section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="text-sm lg:text-base text-foreground hover:text-primary font-medium transition-colors relative group capitalize"
                  >
                    {section === "faq" ? "FAQ" : section}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                  </button>
                )
              )}
            </nav>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                onClick={() => navigate("/auth")}
                size="sm"
                className="hidden md:flex text-sm px-3"
              >
                Acceder
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9 mr-4"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-primary/95 backdrop-blur-sm md:hidden animate-fade-in">
          <div className="flex flex-col items-center justify-center h-full gap-8 px-4">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-primary-foreground"
            >
              <X className="h-8 w-8" />
            </button>
            {["inicio", "servicios", "nosotros", "faq", "contacto"].map(
              (section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-2xl text-primary-foreground font-medium hover:text-accent transition-colors capitalize"
                >
                  {section === "faq" ? "FAQ" : section}
                </button>
              )
            )}
            <Button
              onClick={() => {
                navigate("/auth");
                setMobileMenuOpen(false);
              }}
              size="lg"
              variant="secondary"
              className="mt-4"
            >
              Acceder al Sistema
            </Button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(30, 64, 175, 0.85), rgba(59, 130, 246, 0.85)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-4 py-20 mt-16">
          <div className="max-w-3xl animate-element">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Reparación profesional de{" "}
              <span className="text-accent">electrodomésticos</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Soluciones rápidas, garantizadas y con repuestos originales para
              devolver la vida a tus electrodomésticos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("contacto")}
                className="bg-white text-primary hover:bg-white/90 shadow-lg text-lg py-6"
              >
                <Phone className="mr-2 h-5 w-5" />
                Contactar ahora
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("servicios")}
                className="border-2 border-white text-white hover:bg-white hover:text-primary shadow-lg text-lg py-6"
              >
                Nuestros servicios
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Rápido servicio",
                desc: "Reparaciones en 24-48 horas para la mayoría de los electrodomésticos",
              },
              {
                icon: Shield,
                title: "Garantía",
                desc: "Todos nuestros trabajos incluyen garantía de 1 mes",
              },
              {
                icon: DollarSign,
                title: "Precios justos",
                desc: "Presupuesto sin cargo y precios competitivos",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-card p-8 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 text-center border-t-4 border-primary animate-element"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-element">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Reparamos todo tipo de electrodomésticos hogareños con técnicos
              especializados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Coffee,
                title: "Licuadoras y pequeños electrodomésticos",
                desc: "Reparación de licuadoras, areperas, procesadores de alimentos y más.",
              },
              {
                icon: Wind,
                title: "Planchas y secadores",
                desc: "Reparación de planchas de pelo, secadores de pelo y alisadoras.",
              },
              {
                icon: Tv,
                title: "Televisores",
                desc: "Reparación de televisores modelos de cajon exclusivamente.",
              },
              {
                icon: Cpu,
                title: "Microondas y hornos",
                desc: "Reparación de microondas, hornos eléctricos y hornos tostadores.",
              },
              {
                icon: Plug,
                title: "Reparación eléctrica",
                desc: "Solución a problemas de cableado, conexiones y componentes eléctricos.",
              },
              {
                icon: HelpCircle,
                title: "Otros electrodomésticos",
                desc: "Reparación de cafeteras, tostadoras, DVDs y más.",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-card rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:-translate-y-2 border-t-4 border-secondary animate-element"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="h-10 w-10 text-primary" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2 text-card-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="nosotros" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 animate-element">
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={heroImage}
                  alt="Técnico reparando electrodomésticos"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="lg:w-1/2 animate-element">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Sobre Tecnoservicios J.A
              </h2>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                Somos una empresa familiar con más de 26 años de experiencia en
                la reparación de electrodomésticos hogareños. Nuestro compromiso
                es ofrecer soluciones rápidas, eficientes y a precios
                accesibles.
              </p>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Contamos con técnicos certificados y utilizamos repuestos
                originales o de alta calidad para garantizar la durabilidad de
                nuestras reparaciones.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  "Técnicos certificados",
                  "Repuestos de calidad",
                  "Diagnóstico gratuito",
                  "Taller equipado",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center">
                    <Shield className="text-primary mr-2 h-5 w-5" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" onClick={() => scrollToSection("contacto")}>
                <Wrench className="mr-2 h-5 w-5" />
                Contáctenos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-element">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Aquí respondemos a las dudas más comunes de nuestros clientes
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "¿Cuánto tiempo tarda una reparación?",
                a: "El tiempo de reparación varía según el tipo de electrodoméstico y la disponibilidad de repuestos. En promedio, la mayoría de las reparaciones se completan en 24-48 horas. Para casos más complejos, nuestro técnico le informará el tiempo estimado durante el diagnóstico.",
              },
              {
                q: "¿Ofrecen garantía por las reparaciones?",
                a: "Sí, todas nuestras reparaciones incluyen una garantía de 1 mes por mano de obra. La garantía cubre los mismos problemas por los que fue reparado el electrodoméstico.",
              },
              {
                q: "¿Realizan servicio a domicilio?",
                a: "Actualmente no ofrecemos servicio a domicilio. Todos los electrodomésticos deben ser llevados a nuestro taller para diagnóstico y reparación. Esto nos permite trabajar con todas nuestras herramientas y equipos especializados, asegurando la mejor calidad en las reparaciones.",
              },
              {
                q: "¿Cómo sé si conviene reparar o comprar uno nuevo?",
                a: "Nuestro técnico le asesorará sobre la conveniencia de reparar según la antigüedad del aparato, el costo de la reparación y el estado general. Como regla general, si el costo de reparación supera el 50% del valor de un electrodoméstico nuevo de similares características, recomendamos considerar la compra de uno nuevo.",
              },
              {
                q: "¿Trabajan con todas las marcas de electrodomésticos?",
                a: "Reparamos la mayoría de las marcas comunes del mercado. Para marcas muy específicas o equipos profesionales, consúltenos primero. Contamos con acceso a repuestos originales o de calidad equivalente para las principales marcas como Philips, Samsung, Oster, entre otras.",
              },
              {
                q: "¿Cómo puedo saber el costo aproximado de una reparación?",
                a: "El diagnóstico inicial es gratuito. Una vez identificado el problema, le daremos un presupuesto detallado con el costo de mano de obra y repuestos antes de realizar cualquier trabajo. Puede consultarnos por teléfono para tener una idea aproximada según los síntomas que presente su electrodoméstico.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="faq-item border rounded-lg overflow-hidden bg-muted/50"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full faq-question p-6 flex justify-between items-center hover:bg-muted transition-colors"
                >
                  <h3 className="text-lg font-semibold text-left">{faq.q}</h3>
                  <ChevronDown
                    className={`h-5 w-5 text-primary transition-transform ${
                      activeFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="faq-answer p-6 pt-0 border-t">
                    <p className="text-muted-foreground">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-element">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Opiniones reales de personas que confiaron en nuestro servicio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                text: "Repararon mi licuadora en menos de 24 horas y funciona mejor que cuando era nueva. Muy profesionales y con excelente trato.",
                stars: 5,
              },
              {
                name: "Carlos Martínez",
                text: "Llevé mi microondas y lo solucionaron en el día. Precio justo y servicio impecable. Lo recomiendo totalmente.",
                stars: 5,
              },
              {
                name: "Laura Fernández",
                text: "Repararon mi televisor que otros técnicos no pudieron. Explicaron claramente el problema y la solución. Totalmente recomendables.",
                stars: 4.5,
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-card p-6 rounded-lg shadow-lg animate-element"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                    <User className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <div className="flex text-yellow-400">
                      {Array.from({
                        length: Math.floor(testimonial.stars),
                      }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                      {testimonial.stars % 1 !== 0 && (
                        <Star className="h-4 w-4 fill-current opacity-50" />
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contacto"
        className="py-20 bg-primary text-primary-foreground"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-element">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Contáctenos</h2>
            <p className="max-w-2xl mx-auto opacity-90">
              Complete el formulario y nos pondremos en contacto con usted a la
              brevedad
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/2 animate-element">
              <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 font-medium">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 rounded-lg bg-primary/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white text-primary-foreground placeholder:text-primary-foreground/70"
                    placeholder="Ingrese su nombre"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block mb-2 font-medium">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-lg bg-primary/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white text-primary-foreground placeholder:text-primary-foreground/70"
                    placeholder="Ingrese su teléfono"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="device" className="block mb-2 font-medium">
                    Electrodoméstico a reparar
                  </label>
                  <input
                    type="text"
                    id="device"
                    name="device"
                    className="w-full px-4 py-3 rounded-lg bg-primary/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white text-primary-foreground placeholder:text-primary-foreground/70"
                    placeholder="Ej: Secador megaturbo, Microondas Philips, etc."
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block mb-2 font-medium">
                    Descripción del problema
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-primary/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white text-primary-foreground placeholder:text-primary-foreground/70"
                    placeholder="Describa el problema que presenta su electrodoméstico"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Enviar por WhatsApp
                </Button>
              </form>
            </div>

            <div className="lg:w-1/2 animate-element">
              <div className="bg-white/10 p-8 rounded-lg h-full">
                <h3 className="text-2xl font-bold mb-6">
                  Información de contacto
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Direcciones</h4>
                      <p className="opacity-90">
                        C. Carabobo, Local 24, Los teques
                      </p>
                      <p className="opacity-90">
                        Av. La Hoyada, Centro comercial plaza, nivel hoyada
                        local 24
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Teléfonos</h4>
                      <p className="opacity-90 mb-1">+58 0416-4175227</p>
                      <p className="opacity-90">+58 0412-5595309</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1">
                      <ClockIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Horario de atención</h4>
                      <p className="opacity-90 mb-1">
                        Lunes a Viernes: 8:30 AM - 4:30 PM
                      </p>
                      <p className="opacity-90">Sábados: 9:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <div className="h-96 w-full animate-element">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d245.31201425841465!2d-67.04254519077259!3d10.342505996572129!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c2a8d0a20e16fa5%3A0x679701efee92260f!2sTecnoservicios%20J.A!5e0!3m2!1ses!2sve!4v1746409055896!5m2!1ses!2sve"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="h-6 w-6 text-accent" />
                <h3 className="text-xl font-bold">
                  Tecnoservicios <span className="text-accent">J.A</span>
                </h3>
              </div>
              <p className="text-gray-400 mb-4">
                Reparación profesional de electrodomésticos hogareños con más de
                26 años de experiencia.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Servicios</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#servicios"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Licuadoras
                  </a>
                </li>
                <li>
                  <a
                    href="#servicios"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Planchas/Secadores
                  </a>
                </li>
                <li>
                  <a
                    href="#servicios"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Televisores
                  </a>
                </li>
                <li>
                  <a
                    href="#servicios"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Microondas
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Enlaces útiles</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#inicio"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Inicio
                  </a>
                </li>
                <li>
                  <a
                    href="#servicios"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Servicios
                  </a>
                </li>
                <li>
                  <a
                    href="#nosotros"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Nosotros
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Preguntas Frecuentes
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Contacto</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-accent mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">
                    C. Carabobo, Local 24, Los teques
                  </span>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 text-accent mr-2" />
                  <span className="text-gray-400">+58 0416-4175227</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>
              &copy; 2025 Tecnoservicios J.A. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/584164175227?text=Hola%20Tecnoservicios%20J.A,%20quisiera%20consultar%20por%20un%20servicio%20de%20reparación"
        className="fixed bottom-8 right-8 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition z-50 animate-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Phone className="h-8 w-8" />
      </a>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-8 bg-primary hover:bg-primary/80 text-primary-foreground p-3 rounded-full shadow-xl z-50 transition-all"
          aria-label="Volver arriba"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
