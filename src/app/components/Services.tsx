import { motion } from 'motion/react';
import { Globe, ShoppingCart, Search, Zap, Shield, Wrench } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Custom Website Development',
    description: 'Build stunning, high-performance websites tailored to your business needs using the latest web technologies.',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    description: 'Create powerful online stores with seamless checkout experiences and integrated payment systems.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Improve your search rankings and drive organic traffic with comprehensive SEO strategies.',
    gradient: 'from-green-500 to-teal-500',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Enhance website speed and user experience with advanced optimization techniques.',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Security & Maintenance',
    description: 'Keep your digital assets secure with regular updates, monitoring, and maintenance services.',
    gradient: 'from-red-500 to-pink-500',
  },
  {
    icon: Wrench,
    title: 'Technical Support',
    description: 'Get ongoing technical support and assistance to ensure your digital presence runs smoothly.',
    gradient: 'from-indigo-500 to-purple-500',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive digital solutions designed to help your business thrive in the modern web landscape
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 h-full border border-slate-100">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={28} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="mt-4 flex items-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-semibold">Learn more</span>
                    <svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
