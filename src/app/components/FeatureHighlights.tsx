import { motion } from 'motion/react';
import { Code, Palette, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'Custom Development',
    description:
      'Tailored web solutions built with modern technologies for speed, scalability, and performance.',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Palette,
    title: 'Creative Design',
    description:
      'User-focused UI/UX designs that elevate your brand and engage customers.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description:
      'Seamless experiences across mobile, tablet, and desktop devices.',
    gradient: 'from-indigo-500 to-purple-500',
  },
];

export function FeatureHighlights() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 h-full">
                  {/* Icon Container */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={28} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </div>

                {/* Hover Effect Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}