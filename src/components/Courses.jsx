import { motion } from 'framer-motion';
import { BookMarked, Calculator, GraduationCap, Languages } from 'lucide-react';

export default function Courses() {
  const courses = [
    {
      title: "Prachar Sabha Exams",
      level: "Parichay to Praveen",
      description: "Comprehensive coaching for all Hindi Prachar Sabha Exams, from Parichay up to Praveen levels.",
      icon: <Languages className="w-6 h-6 text-white" />,
      color: "bg-primary"
    },
    {
      title: "CBSE & School Hindi",
      level: "All Classes",
      description: "Dedicated Hindi subject tuition for CBSE and other boards across all classes.",
      icon: <BookMarked className="w-6 h-6 text-white" />,
      color: "bg-accent"
    },
    {
      title: "Spoken Hindi & Certification",
      level: "Certificate Based",
      description: "Certificate-based Spoken Hindi and School Hindi, including Central Government Certificate based Prachar Sabha Exams.",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      color: "bg-primary"
    },
    {
      title: "All Subjects Tuition",
      level: "Std I to V",
      description: "We also offer comprehensive tuition for all subjects for students from Standard I to V.",
      icon: <Calculator className="w-6 h-6 text-white" />,
      color: "bg-slate-700"
    },
    {
      title: "Telugu Tuition",
      level: "Language Support",
      description: "Dedicated Telugu language tuition classes are also available.",
      icon: <Languages className="w-6 h-6 text-white" />,
      color: "bg-accent"
    }
  ];

  return (
    <section id="courses" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Our Programs</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-text/80 leading-relaxed">
            We provide specialized coaching designed to build mastery over subjects, focusing on conceptual clarity and exam readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col sm:flex-row gap-6 relative overflow-hidden group"
            >
              {/* Subtle background decoration */}
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-[100px] ${course.color} opacity-5 transition-transform duration-500 group-hover:scale-110`}></div>
              
              <div className={`w-14 h-14 ${course.color} rounded-xl shadow-lg flex items-center justify-center shrink-0`}>
                {course.icon}
              </div>
              
              <div className="flex-1 relative z-10">
                <p className="text-sm font-semibold text-accent mb-1 tracking-wide uppercase">{course.level}</p>
                <h3 className="text-2xl font-bold text-primary mb-3">{course.title}</h3>
                <p className="text-text/75 leading-relaxed">
                  {course.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
