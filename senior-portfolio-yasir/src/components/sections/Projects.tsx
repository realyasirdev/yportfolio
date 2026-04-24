import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import saasImg from '@/assets/image_w1050_h586_project_saas.jpeg';
import ecomImg from '@/assets/image_w1050_h586_project_ecommerce.jpeg';
import aiImg from '@/assets/image_w1050_h586_project_ai.jpeg';

const projects = [
  {
    title: 'Nexus SaaS Analytics',
    description: 'An enterprise-grade analytics dashboard that aggregates data from multiple marketing channels. Features real-time data visualization, predictive AI modeling, and custom report generation.',
    tech: ['React', 'Node.js', 'MongoDB', 'Recharts', 'Socket.io'],
    image: saasImg,
    github: '#',
    live: '#'
  },
  {
    title: 'Aura eCommerce Platform',
    description: 'A high-performance headless eCommerce solution built for scale. Includes a custom CMS, intelligent search filtering, Stripe integration, and sub-second page loads via static site generation.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind'],
    image: ecomImg,
    github: '#',
    live: '#'
  },
  {
    title: 'Synapse AI Workspace',
    description: 'An AI-powered data processing tool that automates tedious data entry tasks. Integrates with OpenAI APIs to categorize, clean, and analyze unstructured text documents securely.',
    tech: ['React 19', 'Express', 'Python Microservice', 'OpenAI API', 'Redis'],
    image: aiImg,
    github: '#',
    live: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured <span className="text-blue-500">Projects</span></h2>
          <div className="w-20 h-1 bg-blue-500 rounded"></div>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, idx) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col lg:flex-row gap-12 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-blue-500/20 rounded-2xl transform translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
                <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                    <a href={project.live} className="p-3 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-colors" title="Live Demo">
                      <ExternalLink size={24} />
                    </a>
                    <a href={project.github} className="p-3 bg-gray-800 rounded-full text-white hover:bg-gray-700 transition-colors" title="Source Code">
                      <Code size={24} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 space-y-6">
                <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                <div className="glass-dark p-6 rounded-xl">
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-blue-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
