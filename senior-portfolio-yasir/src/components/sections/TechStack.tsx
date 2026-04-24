import { motion } from 'framer-motion';
import { Layout, Server, Database, Globe, Shield, Terminal, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Layout className="w-6 h-6 text-blue-400" />,
    skills: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux', 'HTML5/CSS3']
  },
  {
    title: 'Backend Engineering',
    icon: <Server className="w-6 h-6 text-purple-400" />,
    skills: ['Node.js', 'Express.js', 'NestJS', 'GraphQL', 'RESTful APIs', 'Microservices', 'WebSockets']
  },
  {
    title: 'Database & Cloud',
    icon: <Database className="w-6 h-6 text-emerald-400" />,
    skills: ['MongoDB', 'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Kubernetes', 'Firebase']
  },
  {
    title: 'Tools & DevOps',
    icon: <Terminal className="w-6 h-6 text-amber-400" />,
    skills: ['Git/GitHub', 'CI/CD Pipelines', 'Jest', 'Postman', 'Webpack/Vite', 'Figma', 'Linux']
  }
];

export default function TechStack() {
  return (
    <section id="skills" className="py-24 bg-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical <span className="text-blue-500">Expertise</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A comprehensive overview of the tools and technologies I use to build robust, scalable applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-dark rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-6">{category.title}</h3>
              <ul className="space-y-3">
                {category.skills.map(skill => (
                  <li key={skill} className="flex items-center text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
