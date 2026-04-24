import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Senior Full Stack Developer',
    company: 'TechNova Solutions',
    period: '2022 - Present',
    description: 'Lead a team of 6 developers building a scalable microservices architecture. Improved system performance by 40% and successfully migrated legacy PHP monoliths to a modern Node.js/React stack.',
  },
  {
    role: 'Full Stack Web Developer',
    company: 'Digital Innovators',
    period: '2019 - 2022',
    description: 'Designed and implemented full-stack web applications for enterprise clients. Integrated third-party APIs (Stripe, Twilio) and managed CI/CD pipelines deploying to AWS.',
  },
  {
    role: 'Junior Web Developer',
    company: 'Creative WebCraft',
    period: '2018 - 2019',
    description: 'Developed responsive websites using HTML5, CSS, JavaScript, and Bootstrap. Assisted in building user-friendly mobile interfaces and fixed cross-browser layout issues.',
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Professional <span className="text-blue-500">Journey</span></h2>
          <div className="w-20 h-1 bg-blue-500 rounded mx-auto"></div>
        </motion.div>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-0 md:before:content-[''] md:before:absolute md:before:w-0.5 md:before:h-full md:before:bg-white/10 md:before:left-1/2 md:before:-translate-x-1/2">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative pl-8 md:pl-0 mb-12 flex flex-col md:flex-row ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-background z-10 top-1.5 md:top-6"></div>
              
              {/* Card */}
              <div className={`md:w-[45%] glass-dark p-8 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors ${idx % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                <div className="flex items-center text-blue-400 mb-2 font-medium">
                  <Briefcase size={16} className="mr-2" />
                  {exp.company}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                <div className="flex items-center text-gray-500 mb-4 text-sm font-mono">
                  <Calendar size={14} className="mr-2" />
                  {exp.period}
                </div>
                <p className="text-gray-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
