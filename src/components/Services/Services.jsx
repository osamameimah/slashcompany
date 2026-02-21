// components/Services/Services.jsx (محدث)
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Services.module.css';

const Services = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const services = [
    {
      icon: '🧠',
      title: t.services.web,
      desc: t.services.webDesc,
      ai: 'Neural Networks',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: '🤖',
      title: t.services.mobile,
      desc: t.services.mobileDesc,
      ai: 'Deep Learning',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: '⚡',
      title: t.services.uiux,
      desc: t.services.uiuxDesc,
      ai: 'Computer Vision',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: '🌐',
      title: t.services.cloud,
      desc: t.services.cloudDesc,
      ai: 'NLP',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      icon: '🔮',
             title: language === 'ar' ? 'تحليل البيانات' : 'Data Analytics',

      desc: language === 'ar' ? 'استشارات في الذكاء الاصطناعي' : 'AI Consulting',
      ai: 'Predictive Analytics',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      icon: '🚀',
      title: language === 'ar' ? 'تحليل البيانات' : 'Data Analytics',
      desc: language === 'ar' ? 'تحليل متقدم للبيانات' : 'Advanced Data Analytics',
      ai: 'Big Data',
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="services" className={styles.services} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className={styles.sectionTitle}>{t.services.title}</h2>
          <p className={styles.sectionSubtitle}>
            {language === 'ar'
              ? 'نقدم أحدث حلول الذكاء الاصطناعي'
              : 'We provide cutting-edge AI solutions'}
          </p>
        </motion.div>

        <motion.div
          className={styles.servicesGrid}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={styles.serviceCard}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={styles.cardGlow} style={{ background: service.gradient }} />
              <div className={styles.cardContent}>
                <div className={styles.iconWrapper}>
                  <span className={styles.icon}>{service.icon}</span>
                  <div className={styles.aiTag}>{service.ai}</div>
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className={styles.cardFooter}>
                  {/* <span className={styles.learnMore}>
                    {language === 'ar' ? 'اكتشف المزيد' : 'Learn More'}
                    <span className={styles.arrow}>→</span>
                  </span> */}
                  <div className={styles.metrics}>
                    <div className={styles.metric}>
                      <span className={styles.metricValue}>99%</span>
                      <span className={styles.metricLabel}>
                        {language === 'ar'
                          ? 'الدقة'
                          : 'Accuracy'}
                      </span>


                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className={styles.aiStats}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <div className={styles.statCard}>
            <div className={styles.statIcon}>⚡</div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>1000+</span>
              <span className={styles.statDesc}>
                              <span className={styles.statDesc}>
                           {language === 'ar' 
              ? 'نماذج مدربة' 
              : 'Models Trained'}
                
                </span>
                
                </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>🌍</div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>15+</span>
              <span className={styles.statDesc}>
                           {language === 'ar' 
              ? 'الدول' 
              : 'Countries'}
                
                </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>💡</div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>50+</span>
              <span className={styles.statDesc}>

           {language === 'ar' 
              ? 'حلول الذكاء الاصطناعي' 
              : 'AI Solutions'}

              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;