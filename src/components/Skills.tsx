import { motion } from 'framer-motion'
import { Code, Database, Cloud, Cpu } from 'lucide-react'
import { skills } from '../data/portfolio'

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const categoryIcons: Record<string, any> = {
    'Programming Languages': Code,
    'Frontend': Code,
    'Backend': Cpu,
    'Database': Database,
    'Cloud & AI': Cloud,
  }

  return (
    <section id="skills" className="py-32 relative">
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
            My <span className="gradient-text">Skills</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-center max-w-2xl mx-auto mb-16"
          >
            Technologies and tools I work with to build amazing products
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((category) => {
              const Icon = categoryIcons[category.category] || Code
              return (
                <motion.div
                  key={category.category}
                  variants={itemVariants}
                  className="glass-card"
                  whileHover={{ y: -10 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-primary/20 rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold font-heading">{category.category}</h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-sm text-gray-400">{skill.level}%</span>
                        </div>
                        <motion.div
                          className="h-2 bg-white/10 rounded-full overflow-hidden"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        >
                          <motion.div
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: skillIndex * 0.1 + 0.2 }}
                          />
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Technology Badges */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap justify-center gap-3"
          >
            {skills.flatMap((cat) => cat.skills.map((s) => s.name)).map((tech, index) => (
              <motion.span
                key={tech}
                className="px-4 py-2 glass rounded-full text-sm"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(99, 102, 241, 0.2)' }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
