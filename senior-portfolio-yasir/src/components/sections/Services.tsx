import { motion } from 'framer-motion';
import { Layers, DatabaseZap, ShieldCheck, TerminalSquare, Rocket, Sparkles } from 'lucide-react';

const services = [
  {
    title: 'Full Stack Development',
    desc: 'End-to-end development of scalable web applications using React, Node.js, and modern cloud infrastructure.',
    icon: <Layers className="w-8 h-8 text-blue-400" />
  },
  {
    title: 'System Architecture',
    desc: 'Designing robust microservices and serverless architectures tailored for high availability and performance.',
    icon: <DatabaseZap className="w-8 h-8 text-purple-400" />
  },
  {
    title: 'Security Auditing',
    desc: 'Implementing best practices in API security, authentication (JWT/OAuth), and data encryption.',
    icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />
  },
  {
    title: 'DevOps & CI/CD',
    desc: 'Automating deployment pipelines using GitHub Actions, Docker, and AWS for seamless continuous delivery.',
    icon: <Rocket className="w-8 h-8 text-amber-400" />
  },
  {
    title: 'API Engineering',
    desc: 'Building RESTful and GraphQL APIs with extensive documentation and optimized query performance.',
    icon: <TerminalSquare className="w-8 h-8 text-pink-400" />
  },
  {
    title: 'UI/UX Engineering',
    desc: 'Translating Figma designs into pixel-perfect, accessible, and highly animated frontend components.',
    icon: <Sparkles className="w-8 h-8 text-cyan-400" />
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-white/5">
      {/* Glow */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What I <span className="text-blue-500">Offer</span></h2>
          <div className="w-20 h-1 bg-blue-500 rounded mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Delivering comprehensive engineering solutions from initial concept to production deployment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-dark p-8 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}