import { motion } from 'framer-motion';

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '40+' },
    { label: 'Happy Clients', value: '25+' },
    { label: 'Code Commits', value: '10k+' }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row gap-16 items-center"
        >
          {/* Text Content */}
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              About <span className="text-blue-500">Me</span>
            </h2>
            <div className="w-20 h-1 bg-blue-500 rounded mb-8"></div>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              I am a passionate Senior Full Stack Developer with a strong foundation in modern web technologies. My journey began with an intensive focus on front-end aesthetics, which evolved into a deep appreciation for robust back-end systems and scalable database architectures.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Having led engineering teams and delivered enterprise-level applications, I prioritize clean code, test-driven development, and exceptional user experiences. Whether it's architecting a SaaS platform from scratch or optimizing legacy systems, I thrive in challenging environments.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Outside of coding, I continuously explore emerging technologies like AI integrations and edge computing, ensuring my skillset remains at the industry forefront.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="flex-1 w-full grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-dark p-8 rounded-2xl flex flex-col items-center justify-center text-center border border-white/5 hover:border-blue-500/30 transition-colors"
              >
                <h3 className="text-4xl font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
