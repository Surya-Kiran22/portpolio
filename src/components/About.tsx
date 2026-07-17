import { motion } from 'framer-motion'
import { Award, Target, Zap, Users } from 'lucide-react'
import { personalInfo, achievements } from '../data/portfolio'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold font-heading mb-4 text-center"
          >
            About <span className="gradient-text">Me</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-center max-w-2xl mx-auto mb-16"
          >
            {personalInfo.objective}
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Quick Facts */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold font-heading mb-6">Quick Facts</h3>
              <div className="space-y-4">
                {[
                  { icon: Target, label: 'Focus', value: 'Full Stack Development' },
                  { icon: Zap, label: 'Passion', value: 'Building Innovative Solutions' },
                  { icon: Users, label: 'Collaboration', value: 'Team Player' },
                  { icon: Award, label: 'Achievements', value: `${achievements.length}+ Awards` },
                ].map((fact, index) => (
                  <motion.div
                    key={fact.label}
                    className="glass-card flex items-center gap-4"
                    whileHover={{ x: 10 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="p-3 bg-primary/20 rounded-lg">
                      <fact.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">{fact.label}</div>
                      <div className="font-medium">{fact.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold font-heading mb-6">Achievements</h3>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    className="glass-card"
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <h4 className="font-semibold text-lg mb-2">{achievement.title}</h4>
                    <p className="text-gray-400 text-sm">{achievement.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
