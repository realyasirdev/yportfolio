import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'CTO @ NexusTech',
    text: "Yasir is a phenomenal engineer. He architected our entire backend system in record time, and the performance gains were staggering. His ability to bridge the gap between complex logic and clean UI is rare.",
  },
  {
    name: 'David Chen',
    role: 'Founder @ Aura Commerce',
    text: "Working with Yasir elevated our product entirely. He didn't just write code; he thought deeply about the business goals and delivered an eCommerce platform that our users love. Highly recommended.",
  },
  {
    name: 'Emily Roberts',
    role: 'Product Lead @ Synapse AI',
    text: "We needed a developer who understood modern React and AI API integrations. Yasir delivered beyond our expectations. His communication, clean code, and attention to detail make him a top-tier professional.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Client <span className="text-blue-500">Feedback</span></h2>
          <div className="w-20 h-1 bg-blue-500 rounded mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Hear what people I've collaborated with have to say.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="glass-dark p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 text-blue-500/20 w-12 h-12" />
              <p className="text-gray-300 italic leading-relaxed mb-8 relative z-10">
                "{test.text}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl mr-4">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{test.name}</h4>
                  <p className="text-gray-500 text-sm">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}