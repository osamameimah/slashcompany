// components/Portfolio/Portfolio.jsx (محدث)
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Portfolio.module.css';

const Portfolio = () => {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const categories = [
    { id: 'all', name: language === 'ar' ? 'الكل' : 'All' },
    { id: 'ai', name: 'AI/ML', icon: '🤖' },
    { id: 'web', name: language === 'ar' ? 'تطبيقات ويب' : 'Web Apps', icon: '🌐' },
    { id: 'mobile', name: language === 'ar' ? 'تطبيقات موبايل' : 'Mobile Apps', icon: '📱' },
    { id: 'cloud', name: 'Cloud', icon: '☁️' }
  ];

  const projects = [
    {
      id: 1,
      title: 'AI Diagnostic System',
      category: 'ai',
      description: language === 'ar' 
        ? 'نظام تشخيص طبي بالذكاء الاصطناعي بدقة 98%'
        : 'AI Medical Diagnostic System with 98% accuracy',
      image: '🏥',
      technologies: ['TensorFlow', 'Computer Vision', 'React'],
      metrics: { accuracy: '98%', patients: '50K+', hospitals: '25+' },
      color: '#0984e3'
    },
    {
      id: 2,
      title: language === 'ar' ? 'منصة تعليمية ذكية' : 'Smart Learning Platform',
      category: 'web',
      description: language === 'ar'
        ? 'منصة تعليمية تتكيف مع مستوى الطالب'
        : 'Adaptive learning platform that personalizes content',
      image: '📚',
      technologies: ['NLP', 'Vue.js', 'Python'],
      metrics: { students: '100K+', courses: '500+', rating: '4.8' },
      color: '#00cec9'
    },
    {
      id: 3,
      title: language === 'ar' ? 'تطبيق مصرفي ذكي' : 'Smart Banking App',
      category: 'mobile',
      description: language === 'ar'
        ? 'تطبيق مصرفي مع مساعد ذكي للخدمات المصرفية'
        : 'Banking app with AI-powered financial assistant',
      image: '🏦',
      technologies: ['React Native', 'Machine Learning', 'Blockchain'],
      metrics: { users: '200K+', transactions: '1M+', security: '99.9%' },
      color: '#6c5ce7'
    },
    {
      id: 4,
      title: 'AI Customer Service',
      category: 'ai',
      description: language === 'ar'
        ? 'نظام خدمة عملاء ذكي مع روبوت محادثة'
        : 'Intelligent customer service system with chatbot',
      image: '💬',
      technologies: ['NLP', 'LangChain', 'OpenAI'],
      metrics: { satisfaction: '94%', responseTime: '<2s', languages: '15+' },
      color: '#e84342'
    },
    {
      id: 5,
      title: language === 'ar' ? 'منصة تجارة إلكترونية' : 'E-commerce Platform',
      category: 'web',
      description: language === 'ar'
        ? 'منصة تجارة إلكترونية مع نظام توصيات ذكي'
        : 'E-commerce platform with AI recommendation engine',
      image: '🛍️',
      technologies: ['Next.js', 'Recommendation Systems', 'AWS'],
      metrics: { products: '50K+', revenue: '$10M+', conversion: '+35%' },
      color: '#fdcb6e'
    },
    {
      id: 6,
      title: 'Cloud AI Platform',
      category: 'cloud',
      description: language === 'ar'
        ? 'منصة سحابية متكاملة لتطبيقات الذكاء الاصطناعي'
        : 'Integrated cloud platform for AI applications',
      image: '☁️',
      technologies: ['Kubernetes', 'TensorFlow Serving', 'Docker'],
      metrics: { uptime: '99.9%', models: '1000+', requests: '1M/day' },
      color: '#00b894'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className={styles.portfolio} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className={styles.container}>
        <motion.div 
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className={styles.sectionTitle}>{t.portfolio.title}</h2>
          <p className={styles.sectionSubtitle}>
            {language === 'ar' 
              ? 'نحوّل الأفكار إلى حلول ذكية' 
              : 'Turning ideas into intelligent solutions'}
          </p>
        </motion.div>

        <motion.div 
          className={styles.filterContainer}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              className={`${styles.filterBtn} ${filter === cat.id ? styles.active : ''}`}
              onClick={() => setFilter(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
              {filter === cat.id && (
                <motion.div 
                  className={styles.filterGlow}
                  layoutId="filterGlow"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className={styles.projectsGrid}
          layout
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className={styles.projectCard}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
                style={{ '--card-color': project.color }}
              >
                <div className={styles.cardInner}>
                  <div className={styles.cardFront}>
                    <div className={styles.projectImage}>{project.image}</div>
                    <h3>{project.title}</h3>
                    <div className={styles.techTags}>
                      {project.technologies.slice(0, 2).map((tech, i) => (
                        <span key={i} className={styles.techTag}>{tech}</span>
                      ))}
                      {project.technologies.length > 2 && (
                        <span className={styles.techTag}>+{project.technologies.length - 2}</span>
                      )}
                    </div>
                  </div>
                  <div className={styles.cardBack}>
                    <div className={styles.metrics}>
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className={styles.metric}>
                          <span className={styles.metricValue}>{value}</span>
                          <span className={styles.metricLabel}>{key}</span>
                        </div>
                      ))}
                    </div>
                    <p className={styles.projectDescription}>{project.description}</p>
                    <motion.button 
                      className={styles.viewBtn}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {language === 'ar' ? 'عرض المشروع' : 'View Project'} →
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              className={styles.modal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                className={styles.modalContent}
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button className={styles.closeBtn} onClick={() => setSelectedProject(null)}>×</button>
                <div className={styles.modalHeader} style={{ background: selectedProject.color }}>
                  <span className={styles.modalIcon}>{selectedProject.image}</span>
                  <h2>{selectedProject.title}</h2>
                </div>
                <div className={styles.modalBody}>
                  <p className={styles.modalDescription}>{selectedProject.description}</p>
                  <div className={styles.modalTechnologies}>
                    <h3>{language === 'ar' ? 'التقنيات المستخدمة' : 'Technologies'}</h3>
                    <div className={styles.techList}>
                      {selectedProject.technologies.map((tech, i) => (
                        <span key={i} className={styles.techItem}>{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className={styles.modalMetrics}>
                    <h3>{language === 'ar' ? 'الإحصائيات' : 'Metrics'}</h3>
                    <div className={styles.metricsGrid}>
                      {Object.entries(selectedProject.metrics).map(([key, value]) => (
                        <div key={key} className={styles.metricItem}>
                          <span className={styles.metricValue}>{value}</span>
                          <span className={styles.metricKey}>{key}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;