import { motion } from 'motion/react';

const statData = [
  { value: '+2.500', label: 'Animales reportados' },
  { value: '+1.300', label: 'Rescates exitosos' },
  { value: '+160', label: 'Fundaciones unidas' },
  { value: '+8.400', label: 'Usuarios activos' },
  { value: '+95%', label: 'Casos respondidos' },
];

export const Stats = () => {
  return (
    <section className="py-12 md:py-16 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-kizuna-cyan-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-16 md:gap-x-20">
          {statData.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center relative group"
            >
              <div className="absolute inset-0 bg-kizuna-cyan-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
              <div className="relative z-10">
                <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-kizuna-text-secondary tracking-tighter mb-2 group-hover:text-glow transition-all duration-300">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base font-medium text-kizuna-cyan-400/80 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
