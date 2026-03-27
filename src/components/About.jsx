import { motion } from 'framer-motion';
import { Target, BookOpen, Users } from 'lucide-react';

export default function About() {
  const cards = [
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Our Mission",
      description: "Bridging language gaps in Tamil Nadu by providing accessible, high-quality Hindi education that opens doors to national opportunities."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: "Holistic Approach",
      description: "We focus on reading, writing, and conversational skills to ensure comprehensive language mastery for students of all ages."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Community Focus",
      description: "Serving the Tiruvallur region with dedicated educators who understand the unique learning needs of native Tamil speakers."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">About Our Centre</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-text/80 leading-relaxed">
            Located in the heart of Tiruvallur, Chennai, Sri Kalaivani Hindi Tution Centre has been established with a vision to make Hindi learning intuitive and effective. We believe that linguistic diversity is a strength, and mastering Hindi equips our youth for pan-India success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{card.title}</h3>
              <p className="text-text/75 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
