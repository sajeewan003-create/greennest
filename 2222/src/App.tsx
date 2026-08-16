import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Menu, X, Phone, Mail, MapPin, MessageCircle, ChevronRight,
  Package, Truck, Users, Award, Leaf, Clock, Shield,
  CheckCircle2, Star, Send, ArrowUp
} from 'lucide-react';

// ============================================
// ANIMATED COUNTER COMPONENT
// ============================================
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ============================================
// SCROLL REVEAL WRAPPER
// ============================================
function ScrollReveal({ children, className = '', delay = 0 }: { 
  children: React.ReactNode; 
  className?: string; 
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ============================================
// SECTION HEADER COMPONENT
// ============================================
function SectionHeader({ title, subtitle, light = false }: { 
  title: string; 
  subtitle: string; 
  light?: boolean;
}) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`inline-block text-sm font-medium tracking-widest uppercase mb-4 ${
          light ? 'text-green-300' : 'text-green-700'
        }`}
      >
        GreenNest Poultry Farm
      </motion.span>
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-[Playfair_Display] ${
        light ? 'text-white' : 'text-gray-900'
      }`}>
        {title}
      </h2>
      <div className={`w-20 h-1 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-600 to-green-400`}></div>
      <p className={`max-w-2xl mx-auto text-lg ${light ? 'text-green-100' : 'text-gray-600'}`}>
        {subtitle}
      </p>
    </div>
  );
}

// ============================================
// MAIN APP COMPONENT
// ============================================
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // WhatsApp contact function
  const openWhatsApp = (message?: string) => {
    const text = message || 'Hello! I would like to inquire about your eggs.';
    window.open(`https://wa.me/94771234567?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Form submission handler
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const customerType = formData.get('customerType');
    const product = formData.get('product');
    const quantity = formData.get('quantity');
    const location = formData.get('location');
    const message = formData.get('message');

    const whatsappMessage = `New Inquiry:
Name: ${name}
Phone: ${phone}
Customer Type: ${customerType}
Product: ${product}
Quantity: ${quantity}
Location: ${location}
Message: ${message}`;

    openWhatsApp(whatsappMessage);
  };

  // Navigation links
  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#products', label: 'Products' },
    { href: '#gallery', label: 'Our Farm' },
    { href: '#wholesale', label: 'Wholesale' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-[#FEFAE0] font-[Inter] overflow-x-hidden">
      
      {/* ============================================ */}
      {/* NAVIGATION                                  */}
      {/* ============================================ */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="absolute inset-0 bg-white/90 backdrop-blur-md shadow-sm"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-green-700 to-green-500 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Leaf className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div>
                <span className="text-lg md:text-xl font-bold text-green-800 font-[Playfair_Display]">GreenNest</span>
                <span className="hidden sm:block text-xs text-green-600 -mt-1">Poultry Farm</span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 hover:text-green-700 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-green-600 hover:after:w-full after:transition-all"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="ml-4 px-5 py-2.5 bg-green-700 text-white rounded-full text-sm font-semibold hover:bg-green-800 transition-colors shadow-lg hover:shadow-xl"
              >
                Contact Us
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-green-50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-green-800" /> : <Menu className="w-6 h-6 text-green-800" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={mobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-md border-t border-green-100"
        >
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block mx-4 mt-4 px-5 py-3 bg-green-700 text-white rounded-full text-center font-semibold hover:bg-green-800 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </nav>

      {/* ============================================ */}
      {/* HERO SECTION                                */}
      {/* ============================================ */}
      <section id="home" className="relative min-h-screen flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-farm.jpg"
            alt="GreenNest Poultry Farm - Fresh eggs from Ratnapura"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/30"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 backdrop-blur-sm rounded-full text-green-200 text-sm font-medium mb-6 border border-green-400/30">
                <Award className="w-4 h-4" />
                Trusted Local Egg Producer Since 2018
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-[Playfair_Display]"
            >
              Fresh Eggs.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-200">
                Healthy Hens.
              </span>
              <br />
              Trusted by Local Businesses.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl"
            >
              Premium quality fresh eggs delivered daily from our family-run farm in Ratnapura to shops, hotels & restaurants across Sri Lanka.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-full font-semibold text-lg hover:from-green-700 hover:to-green-600 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                <Package className="w-5 h-5" />
                Order Eggs
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-full font-semibold text-lg hover:bg-white/20 hover:border-white/50 transition-all"
              >
                <Phone className="w-5 h-5" />
                Contact Farm
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-white/70 rounded-full"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* ============================================ */}
      {/* STATS BAR                                   */}
      {/* ============================================ */}
      <section className="relative z-10 -mt-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { value: 5000, suffix: '+', label: 'Laying Hens', icon: Users },
            { value: 2018, suffix: '', label: 'Est. Year', icon: CalendarIcon },
            { value: 7, suffix: '+', label: 'Years Experience', icon: Clock },
            { value: 15000, suffix: '+', label: 'Eggs Daily', icon: Package },
          ].map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.1}>
              <div className="text-center">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl md:text-3xl font-bold text-gray-900 font-[Playfair_Display]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ============================================ */}
      {/* ABOUT US SECTION                            */}
      {/* ============================================ */}
      <section id="about" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Story"
            subtitle="From a small beginning to a trusted local egg producer in Ratnapura"
          />

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <ScrollReveal>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/about-farm.jpg"
                    alt="Inside GreenNest Poultry Farm"
                    className="w-full h-auto object-cover aspect-[4/3]"
                  />
                </div>
                {/* Floating Card */}
                <div className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-xl shadow-xl p-4 md:p-6 max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-green-700" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Quality Assured</div>
                      <div className="text-sm text-gray-500">Proper hygiene practices</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Content */}
            <div className="space-y-6">
              <ScrollReveal delay={0.2}>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-[Playfair_Display]">
                  A Family Farm Committed to Quality
                </h3>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <p className="text-gray-600 leading-relaxed">
                  GreenNest Poultry Farm started in 2018 with a simple vision: to produce fresh, quality eggs while maintaining ethical farming practices and healthy conditions for our birds.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <p className="text-gray-600 leading-relaxed">
                  We began with around 500 laying hens and have gradually grown the farm through dedication and focus on quality. Today, we proudly operate with approximately <strong className="text-green-700">5,000 laying hens</strong>.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.5}>
                <p className="text-gray-600 leading-relaxed">
                  Our focus remains on producing fresh eggs while maintaining good hygiene standards, proper feeding regimens, and healthy living conditions for our chickens. We don't make claims we can't back — what you get is honest, farm-fresh eggs from a local Sri Lankan poultry operation.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.6}>
                <div className="pt-4 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-green-700 font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    Daily Fresh Collection
                  </div>
                  <div className="flex items-center gap-2 text-green-700 font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    Hygienic Processing
                  </div>
                  <div className="flex items-center gap-2 text-green-700 font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    Local Sri Lankan Farm
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* OUR PROCESS / HOW WE PRODUCE EGGS           */}
      {/* ============================================ */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-[#FEFAE0] to-[#F5F0DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="How We Produce Our Eggs"
            subtitle="A simple, transparent process that ensures quality at every step"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: Leaf,
                step: '01',
                title: 'Healthy Feeding',
                desc: 'Our hens receive balanced nutrition with quality feed prepared daily for optimal health.',
              },
              {
                icon: Clock,
                step: '02',
                title: 'Daily Collection',
                desc: 'Eggs are collected multiple times daily to ensure freshness and prevent contamination.',
              },
              {
                icon: Shield,
                step: '03',
                title: 'Careful Sorting',
                desc: 'Each egg is inspected and sorted by size and quality using standard procedures.',
              },
              {
                icon: Package,
                step: '04',
                title: 'Safe Packaging',
                desc: 'Eggs are packed carefully in protective cartons ready for delivery or pickup.',
              },
            ].map((item, index) => (
              <ScrollReveal key={item.step} delay={index * 0.15}>
                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-green-50 to-transparent rounded-bl-full"></div>
                  
                  <span className="text-5xl font-bold text-green-100 absolute top-2 right-4 font-[Playfair_Display] group-hover:text-green-200 transition-colors">
                    {item.step}
                  </span>
                  
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-green-500 rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* PRODUCTS SECTION                            */}
      {/* ============================================ */}
      <section id="products" className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Products"
            subtitle="Fresh, quality eggs for every need — from households to businesses"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {/* Product 1: Farm Fresh Eggs */}
            <ScrollReveal delay={0}>
              <div className="group bg-[#FEFAE0] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/fresh-eggs.jpg"
                    alt="Farm Fresh Eggs - Regular size"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-3">
                    <Package className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-600 uppercase tracking-wide">Most Popular</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 font-[Playfair_Display]">Farm Fresh Eggs</h3>
                  <p className="text-gray-600 mb-6">
                    Our signature regular-size fresh chicken eggs — perfect for everyday cooking and baking needs.
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="text-sm text-gray-600">Available for:</div>
                    <div className="flex flex-wrap gap-2">
                      {['Retail', 'Wholesale', 'Hotels', 'Restaurants', 'Grocery'].map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-white rounded-full text-sm text-gray-700 shadow-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => openWhatsApp('I am interested in Farm Fresh Eggs. Please send me pricing information.')}
                    className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold hover:bg-green-800 transition-colors flex items-center justify-center gap-2"
                  >
                    Request Price
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Product 2: Large Eggs */}
            <ScrollReveal delay={0.15}>
              <div className="group bg-[#FEFAE0] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/large-eggs.jpg"
                    alt="Premium Large Size Fresh Eggs - Premium selection for quality customers"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    <span className="text-sm font-medium text-amber-600 uppercase tracking-wide">Premium</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 font-[Playfair_Display]">Large Size Eggs</h3>
                  <p className="text-gray-600 mb-6">
                    Premium larger-sized eggs for customers who specifically request bigger eggs for their needs.
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="text-sm text-gray-600">Ideal for:</div>
                    <div className="flex flex-wrap gap-2">
                      {['Bakeries', 'Hotels', 'Large Families', 'Special Orders'].map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-white rounded-full text-sm text-gray-700 shadow-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => openWhatsApp('I am interested in Large Size Premium Eggs. Please provide details and pricing.')}
                    className="w-full py-3 bg-green-700 text-white rounded-xl font-semibold hover:bg-green-800 transition-colors flex items-center justify-center gap-2"
                  >
                    Request Price
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Product 3: Wholesale Supply */}
            <ScrollReveal delay={0.3}>
              <div className="group bg-gradient-to-br from-green-800 to-green-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/fresh-eggs.jpg')] opacity-10 bg-cover bg-center"></div>
                
                <div className="relative p-6 md:p-8 min-h-[480px] flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <Truck className="w-5 h-5 text-green-300" />
                    <span className="text-sm font-medium text-green-300 uppercase tracking-wide">For Businesses</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 font-[Playfair_Display]">Wholesale Egg Supply</h3>
                  <p className="text-green-100 mb-6 flex-grow">
                    Regular bulk supply tailored for businesses that depend on consistent egg delivery schedules.
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    {[
                      'Regular scheduled deliveries',
                      'Competitive wholesale rates',
                      'Flexible order quantities',
                      'Dedicated business support'
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-green-100">
                        <CheckCircle2 className="w-4 h-4 text-green-300 shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => openWhatsApp('I own a business and am interested in wholesale egg supply. Please contact me with details.')}
                    className="w-full py-3 bg-white text-green-800 rounded-xl font-semibold hover:bg-green-50 transition-colors flex items-center justify-center gap-2"
                  >
                    Request Wholesale Supply
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* WHOLESALE CUSTOMERS SECTION                 */}
      {/* ============================================ */}
      <section id="wholesale" className="py-20 md:py-28 bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#40916C] relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-300 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-300 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <ScrollReveal>
                <span className="inline-block text-sm font-medium tracking-widest uppercase text-green-300 mb-4">
                  For Business Customers
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-[Playfair_Display]">
                  Need Eggs Regularly For Your Business?
                </h2>
                <p className="text-lg text-green-100 mb-8 leading-relaxed">
                  We can supply eggs in bulk quantities with scheduled deliveries depending on location and order size. Join dozens of local businesses who trust GreenNest as their regular egg supplier.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="space-y-4 mb-8">
                  {[
                    { icon: StoreIcon, text: 'Grocery Shops & Supermarkets' },
                    { icon: RestaurantIcon, text: 'Restaurants & Cafes' },
                    { icon: HotelIcon, text: 'Hotels & Guest Houses' },
                    { icon: BakeryIcon, text: 'Bakeries & Food Producers' },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-4 text-white">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-green-300" />
                      </div>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-green-800 rounded-full font-semibold text-lg hover:bg-green-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
                >
                  Request Wholesale Supply
                  <ChevronRight className="w-5 h-5" />
                </a>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.2}>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-6 font-[Playfair_Display]">Wholesale Benefits</h3>
                <div className="space-y-5">
                  {[
                    { title: 'Competitive Pricing', desc: 'Volume-based discounts for regular orders' },
                    { title: 'Reliable Delivery', desc: 'Scheduled deliveries you can count on' },
                    { title: 'Flexible Ordering', desc: 'Adjust quantities based on your demand' },
                    { title: 'Direct Communication', desc: 'Personal account manager for your business' },
                  ].map((benefit) => (
                    <div key={benefit.title} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <h4 className="font-semibold text-white mb-1">{benefit.title}</h4>
                      <p className="text-sm text-green-200">{benefit.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* DELIVERY AREAS                              */}
      {/* ============================================ */}
      <section className="py-20 md:py-28 bg-[#FDF6E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Delivery Areas"
            subtitle="We deliver fresh eggs to select areas near our farm"
          />

          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl text-center mb-8">
                <MapPin className="w-12 h-12 mx-auto text-green-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
                  We Currently Deliver To:
                </h3>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {['Ratnapura', 'Kuruwita', 'Eheliyagoda', 'Pelmadulla'].map((area) => (
                    <span
                      key={area}
                      className="px-6 py-3 bg-green-50 text-green-800 rounded-xl font-medium border-2 border-green-200 hover:border-green-400 transition-colors"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <p className="text-gray-500 text-sm italic">
                  📌 Delivery availability depends on order quantity and location.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-xl p-6 flex items-start gap-4">
                <Truck className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-800 mb-1">Outside These Areas?</h4>
                  <p className="text-amber-700 text-sm">
                    If you are located outside our regular delivery zones, please contact us anyway. We may be able to arrange special delivery for larger orders or pickup options directly from the farm.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* WHY CHOOSE US                               */}
      {/* ============================================ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Choose GreenNest?"
            subtitle="What makes us different from other egg suppliers in the region"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Clock,
                title: 'Fresh Daily',
                desc: 'Eggs are collected and prepared regularly to ensure maximum freshness for all customers.',
              },
              {
                icon: Shield,
                title: 'Hygienic Handling',
                desc: 'Every egg is sorted and packed carefully under clean conditions following standard protocols.',
              },
              {
                icon: CheckCircle2,
                title: 'Reliable Supply',
                desc: 'Suitable for regular business orders with consistent quality and dependable availability.',
              },
              {
                icon: MapPin,
                title: 'Local Farm',
                desc: 'We are a genuine local Sri Lankan poultry farm, not a middleman or reseller.',
              },
              {
                icon: Leaf,
                title: 'Direct From Farm',
                desc: 'Purchase directly from us without unnecessary intermediaries, ensuring better prices and fresher products.',
              },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <div className="group p-6 md:p-8 rounded-2xl border-2 border-gray-100 hover:border-green-200 hover:bg-green-50/50 transition-all duration-300">
                  <div className="w-14 h-14 bg-green-100 group-hover:bg-green-200 rounded-2xl flex items-center justify-center mb-5 transition-colors">
                    <item.icon className="w-7 h-7 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FARM GALLERY                                */}
      {/* ============================================ */}
      <section id="gallery" className="py-20 md:py-28 bg-gradient-to-b from-[#F5F0DC] to-[#FEFAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Visit Our Farm"
            subtitle="Take a look inside GreenNest — see where your eggs come from"
          />

          {/* Main Featured Image (Large) */}
          <ScrollReveal delay={0}>
            <div className="mb-4 md:mb-6">
              <div className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[16/9] md:aspect-[21/9]">
                <img
                  src="/images/about-farm.jpg"
                  alt="Modern chicken houses interior at GreenNest Poultry Farm"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center"><div class="text-center text-white p-8"><svg class="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg><p class="text-lg font-medium opacity-70">Chicken Houses</p></div></div>';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h4 className="text-white font-bold text-xl md:text-2xl">🏠 Chicken Houses</h4>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Grid of Smaller Images */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { src: '/images/gallery/chickens.jpg', alt: 'Healthy laying hens at GreenNest Farm', icon: '🐔', caption: 'Our Laying Hens', color: 'from-amber-600 to-orange-700' },
              { src: '/images/gallery/egg-collection.jpg', alt: 'Workers collecting fresh eggs', icon: '🥚', caption: 'Daily Collection', color: 'from-green-600 to-emerald-700' },
              { src: '/images/gallery/feed-prep.jpg', alt: 'Preparing nutritious chicken feed', icon: '🌾', caption: 'Feed Preparation', color: 'from-yellow-600 to-amber-700' },
              { src: '/images/gallery/egg-sorting.jpg', alt: 'Sorting and grading eggs', icon: '✓', caption: 'Egg Sorting', color: 'from-blue-600 to-indigo-700' },
              { src: '/images/fresh-eggs.jpg', alt: 'Fresh eggs display', icon: '📦', caption: 'Packaging & Dispatch', color: 'from-teal-600 to-cyan-700' },
            ].map((item, index) => (
              <ScrollReveal key={item.caption} delay={0.1 + index * 0.08}>
                <div className={`group relative rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 aspect-square`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (!target.getAttribute('data-fallback')) {
                        target.setAttribute('data-fallback', 'true');
                        // Show gradient fallback with icon
                        const container = target.closest('.group') as HTMLElement;
                        if (container) {
                          container.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${item.color} flex flex-col items-center justify-center text-white p-4"><span class="text-4xl mb-2">${item.icon}</span><span class="text-sm font-medium text-center">${item.caption}</span></div>`;
                        }
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                      <h4 className="text-white font-semibold text-sm md:text-base">{item.icon} {item.caption}</h4>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            
            {/* Info Card - Always Last */}
            <ScrollReveal delay={0.5}>
              <div className={`group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 aspect-square bg-gradient-to-br from-green-800 to-green-600 flex flex-col items-center justify-center text-white p-6 cursor-pointer border-2 border-dashed border-green-400/40 hover:border-green-300/60`}>
                <svg className="w-12 h-12 mb-3 text-green-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <h4 className="font-bold text-lg mb-1 text-center">See More?</h4>
                <p className="text-sm text-green-200 text-center mb-4">Contact us to visit the farm or see more photos.</p>
                <a href="#contact" className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors">
                  Get in Touch →
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Note below gallery */}
          <p className="text-center text-gray-500 mt-6 text-sm italic">
            📷 Actual farm photos coming soon — replace these with real photos of GreenNest Farm.
          </p>
        </div>
      </section>

      {/* ============================================ */}
      {/* TESTIMONIALS                                */}
      {/* ============================================ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="What Our Customers Say"
            subtitle="Hear from people who use GreenNest eggs regularly"
          />

          <div className="text-center mb-8">
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
              ⭐ Sample Content — Replace with real testimonials later
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Kamal Fernando',
                role: 'Owner, City Grocery Shop',
                location: 'Ratnapura',
                text: "We've been buying from GreenNest for over two years now. The eggs always arrive on time, and the quality is consistent. My customers have noticed the difference.",
                rating: 5,
              },
              {
                name: 'Priya Gunawardena',
                role: 'Head Chef, Emerald Restaurant',
                location: 'Kuruwita',
                text: "As a restaurant, we go through hundreds of eggs weekly. GreenNest has been our reliable supplier — great communication and they understand our business needs.",
                rating: 5,
              },
              {
                name: 'Nimal Perera',
                role: 'Individual Customer',
                location: 'Eheliyagoda',
                text: "I can tell the difference between these eggs and what I used to buy at supermarkets. They taste better, and I like knowing exactly which farm they come from.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <ScrollReveal key={testimonial.name} delay={index * 0.15}>
                <div className="bg-[#FEFAE0] rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow relative">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </blockquote>
                  <div className="flex items-center gap-4 pt-4 border-t border-green-100">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                      <div className="text-xs text-green-600">{testimonial.location}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* CONTACT SECTION                             */}
      {/* ============================================ */}
      <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-[#FEFAE0] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Get In Touch"
            subtitle="We'd love to hear from you — whether it's an order, question, or partnership inquiry"
          />

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <ScrollReveal>
                <div className="bg-gradient-to-br from-green-800 to-green-700 rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-6 font-[Playfair_Display]">GreenNest Poultry Farm</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-green-300" />
                      </div>
                      <div>
                        <div className="text-sm text-green-300 mb-1">Location</div>
                        <div>Ratnapura, Sri Lanka</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-green-300" />
                      </div>
                      <div>
                        <div className="text-sm text-green-300 mb-1">Phone</div>
                        <a href="tel:+94771234567" className="hover:text-green-200 transition-colors">+94 77 123 4567</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-green-300" />
                      </div>
                      <div>
                        <div className="text-sm text-green-300 mb-1">Email</div>
                        <a href="mailto:info@greennestfarm.lk" className="hover:text-green-200 transition-colors">info@greennestfarm.lk</a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <a
                      href="https://wa.me/94771234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 hover:bg-green-400 text-white rounded-xl font-semibold transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      WhatsApp Us
                    </a>
                    <a
                      href="tel:+94771234567"
                      className="flex items-center justify-center gap-2 w-full py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-semibold transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      Call Farm
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                  <p className="text-amber-800 text-sm">
                    💡 <strong>Quick Tip:</strong> For fastest response, WhatsApp us directly! We typically respond within a few hours during business hours.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <ScrollReveal delay={0.2} className="lg:col-span-3">
              <form onSubmit={handleFormSubmit} className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 font-[Playfair_Display]">
                  Send an Inquiry
                </h3>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+94 XX XXX XXXX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Customer Type *</label>
                    <select
                      name="customerType"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all appearance-none bg-white"
                    >
                      <option value="">Select type...</option>
                      <option value="Individual">Individual</option>
                      <option value="Grocery Shop">Grocery Shop</option>
                      <option value="Restaurant">Restaurant</option>
                      <option value="Hotel">Hotel</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product Interested In *</label>
                    <select
                      name="product"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all appearance-none bg-white"
                    >
                      <option value="">Select product...</option>
                      <option value="Farm Fresh Eggs">Farm Fresh Eggs</option>
                      <option value="Large Size Eggs">Large Size Eggs</option>
                      <option value="Wholesale Supply">Wholesale Supply</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Quantity</label>
                    <input
                      type="text"
                      name="quantity"
                      placeholder="e.g., 50 trays per week"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Location</label>
                    <input
                      type="text"
                      name="location"
                      placeholder="Your area/city"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us more about your requirements..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full py-4 bg-gradient-to-r from-green-700 to-green-600 text-white rounded-xl font-semibold text-lg hover:from-green-800 hover:to-green-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <Send className="w-5 h-5" />
                  Send Inquiry via WhatsApp
                </button>

                <p className="text-center text-sm text-gray-500 mt-4">
                  Your inquiry will be sent directly to our WhatsApp. We'll respond promptly!
                </p>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* MAP SECTION                                 */}
      {/* ============================================ */}
      <section className="pb-20 md:pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-amber-50 border-2 border-dashed border-amber-300 rounded-2xl p-8 md:p-12 text-center">
              <MapPin className="w-12 h-12 mx-auto text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-[Playfair_Display]">Find Us on Map</h3>
              <p className="text-gray-600 mb-4 max-w-md mx-auto">
                Google Maps integration will be added here once exact farm coordinates are provided.
              </p>
              <div className="bg-white rounded-xl p-6 inline-block shadow-sm">
                <p className="text-gray-500 text-sm">
                  📍 Ratnapura District, Sri Lanka<br/>
                  <span className="text-amber-600">(Exact location pending)</span>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================ */}
      {/* FOOTER                                      */}
      {/* ============================================ */}
      <footer className="bg-[#1B4332] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-bold font-[Playfair_Display]">GreenNest</span>
                  <span className="block text-green-300 text-sm">Poultry Farm</span>
                </div>
              </div>
              <p className="text-green-200 mb-6 max-w-md leading-relaxed">
                A local Sri Lankan poultry farm dedicated to producing fresh, quality eggs since 2018. Serving retail customers and businesses across Ratnapura district.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <FBIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/94771234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-green-200 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
              <ul className="space-y-3 text-green-200">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 shrink-0" /> Ratnapura, Sri Lanka
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0" /> +94 77 123 4567
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0" /> info@greennestfarm.lk
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 text-center text-green-300 text-sm">
            <p>© {new Date().getFullYear()} GreenNest Poultry Farm. All rights reserved.</p>
            <p className="mt-2 text-green-400/60">A locally owned Sri Lankan business 🇱🇰</p>
          </div>
        </div>
      </footer>

      {/* ============================================ */}
      {/* FLOATING WHATSAPP BUTTON                     */}
      {/* ============================================ */}
      <motion.a
        href="https://wa.me/94771234567?text=Hello%20GreenNest!%20I%20would%20like%20to%20inquire%20about%20your%20eggs."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/50 transition-all hover:scale-110 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" />
        
        {/* Pulse Animation */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-white"></span>
        </span>

        {/* Tooltip */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with us!
        </span>
      </motion.a>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center hover:bg-green-50 transition-colors md:block hidden"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 text-green-700" />
        </motion.button>
      )}
    </div>
  );
}

// ============================================
// ICON HELPER COMPONENTS
// ============================================
function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
    </svg>
  );
}

function StoreIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 7h20v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7Z"/><path d="M2 7V4.5A1.5 1.5 0 0 1 3.5 3h17A1.5 1.5 0 0 1 22 4.5V7"/><path d="M2 13h20"/>
    </svg>
  );
}

function RestaurantIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
    </svg>
  );
}

function HotelIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/><path d="m9 16 .348-.007a2 2 0 0 0 1.5-.926l.652-.978a2 2 0 0 1 1.5-.926L13.5 13.166l.35.007a2 2 0 0 1 1.5.926l.65.978a2 2 0 0 0 1.5.926L18 16"/><path d="M8 2v4"/><path d="M16 2v4"/><path d="M9 22v-4.6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V22"/>
    </svg>
  );
}

function BakeryIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.4 5L12 22l8.6-5c.9-1.5 1.4-3.2 1.4-5C22 6.5 17.5 2 12 2z"/>
      <circle cx="8" cy="11" r="1.5" fill="currentColor"/><circle cx="12" cy="9" r="1.5" fill="currentColor"/><circle cx="16" cy="11" r="1.5" fill="currentColor"/>
      <circle cx="9" cy="14" r="1.5" fill="currentColor"/><circle cx="15" cy="14" r="1.5" fill="currentColor"/>
    </svg>
  );
}

function FBIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}
