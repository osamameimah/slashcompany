// components/About/About.jsx (مصحح)
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer'; // تغيير هنا
import { useLanguage } from '../../context/LanguageContext';
import styles from './About.module.css';

const About = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const teamMembers = [
    { name: 'Eng.Osama Maima', role: 'Chief Technology Officer', icon: '🧠', color: '#0984e3' },
    // { name: 'Sarah Al-Otaibi', role: 'Lead ML Engineer', icon: '🤖', color: '#00cec9' },
    // { name: 'Mohammed Al-Qahtani', role: 'Data Science Lead', icon: '📊', color: '#6c5ce7' },
    // { name: 'Nora Al-Rashid', role: 'UX Research Lead', icon: '🎨', color: '#e84342' }
  ];

  const achievements = [
    { number: '150+', label: language === 'ar' ? 'مشروع ذكاء اصطناعي' : 'AI Projects', icon: '🚀' },
    { number: '50+', label: language === 'ar' ? 'خبير تقني' : 'AI Experts', icon: '👥' },
    { number: '95%', label: language === 'ar' ? 'رضا العملاء' : 'Client Satisfaction', icon: '⭐' },
    { number: '10+', label: language === 'ar' ? 'براءات اختراع' : 'Patents', icon: '🏆' }
  ];

  return (
    <section id="about" className={styles.about} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className={styles.container}>
        <motion.div 
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className={styles.sectionTitle}>{t.about.title}</h2>
          <p className={styles.sectionSubtitle}>
            {language === 'ar' 
              ? 'نقود التحول الرقمي بتقنيات الذكاء الاصطناعي المتقدمة' 
              : 'Leading digital transformation with advanced AI technologies'}
          </p>
        </motion.div>

        <div className={styles.content}>
          <motion.div 
            className={styles.textContent}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.stats}>
              {achievements.map((achievement, index) => (
                <motion.div 
                  key={index}
                  className={styles.statCard}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className={styles.statIcon}>{achievement.icon}</div>
                  <div className={styles.statInfo}>
                    <span className={styles.statNumber}>{achievement.number}</span>
                    <span className={styles.statLabel}>{achievement.label}</span>
                  </div>
                  <div className={styles.statGlow}></div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className={styles.descriptionContainer}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              <p className={styles.description}>{t.about.desc1}</p>
              <p className={styles.description}>{t.about.desc2}</p>
            </motion.div>

            <motion.div 
              className={styles.techStack}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
            >
              <h3>{language === 'ar' ? 'تقنياتنا' : 'Our Technologies'}</h3>
              <div className={styles.techTags}>
                {['Frontend', 'Backend','Mobile', 'OpenAI', 'Courses', 'Database', 'Digital Marketing','Design'].map((tech, index) => (
                  <motion.span 
                    key={index}
                    className={styles.techTag}
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className={styles.visualContent}
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className={styles.aiVisual}>
              <div className={styles.brainModel}>
                <div className={styles.brainLayer}></div>
                <div className={styles.brainLayer}></div>
                <div className={styles.brainLayer}></div>
                <div className={styles.neuralConnections}>
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className={styles.connection}></div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.team}>
              <h3>{language === 'ar' ? 'فريقنا' : 'Our Team'}</h3>
              <div className={styles.teamGrid}>
                {teamMembers.map((member, index) => (
                  <motion.div 
                    key={index}
                    className={styles.teamCard}
                    whileHover={{ scale: 1.05, y: -5 }}
                    style={{ '--member-color': member.color }}
                  >
                    <div className={styles.memberIcon}>{member.icon}</div>
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                    <div className={styles.memberGlow}></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;