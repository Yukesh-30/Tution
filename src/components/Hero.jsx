import { motion } from 'framer-motion';
import tutionImg from '../assets/tution.avif';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden relative bg-gradient-to-br from-white to-blue-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 rounded-full bg-accent/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col space-y-6"
          >
            <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm w-max">
              Premier Hindi Education in Tiruvallur
            </motion.div>
            
            <motion.h1 
              variants={itemVariants} 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight"
            >
              Master Hindi for a <span className="text-primary relative inline-block">
                Brighter Future
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/30 -z-10 transform -rotate-2"></span>
              </span>
            </motion.h1>
            
            <motion.blockquote 
              variants={itemVariants}
              className="border-l-4 border-accent pl-4 py-1 bg-white/50 italic text-xl md:text-2xl text-primary font-serif font-medium"
            >
              "भाषा की उन्नति ही राष्ट्र की उन्नति है"
              <footer className="text-sm text-text/70 mt-2 font-sans not-italic font-normal">— The progress of language is the progress of the nation</footer>
            </motion.blockquote>
            
            <motion.p variants={itemVariants} className="text-lg text-text/80 leading-relaxed max-w-lg">
              Join Sri Kalaivani Hindi Tution Centre to build confidence, fluency, and academic excellence in Hindi and other subjects.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#contact" className="px-8 py-3.5 bg-primary text-white rounded-lg font-medium shadow-lg shadow-primary/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 text-center">
                Start Learning Today
              </a>
              <a href="#courses" className="px-8 py-3.5 bg-white border border-gray-200 text-text rounded-lg font-medium hover:bg-gray-50 transition-colors text-center shadow-sm">
                Explore Courses
              </a>
            </motion.div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 bg-gray-100 flex items-center justify-center border-4 border-white"
          >
            {/* Embedded Student Image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-overlay z-10"></div>
            <img 
              src={tutionImg} 
              alt="Sri Kalaivani Tuition Centre Students" 
              className="w-full h-full object-cover object-center"
            />
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}
