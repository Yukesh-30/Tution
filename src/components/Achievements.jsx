import { motion } from 'framer-motion';
import { Award, Users, Star, Trophy } from 'lucide-react';

export default function Achievements() {
  const stats = [
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      value: "70+",
      label: "Students Taught"
    },
    {
      icon: <Star className="w-8 h-8 text-accent" />,
      value: "4.7/5",
      label: "Average Rating"
    },
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      value: "100%",
      label: "Pass Percentage"
    },
    {
      icon: <Trophy className="w-8 h-8 text-accent" />,
      value: "10+",
      label: "Years Experience"
    }
  ];

  return (
    <section id="achievements" className="py-24 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Wall of Fame</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-white/80 leading-relaxed">
            Our numbers reflect our dedication to student success. Every statistic represents a student who achieved their academic goals with our guidance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center hover:bg-white/15 transition-colors"
            >
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/20">
                {stat.icon}
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</h3>
              <p className="text-white/80 font-medium tracking-wide uppercase text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
