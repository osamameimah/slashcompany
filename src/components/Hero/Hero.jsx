// components/Hero/Hero.jsx (محدث مع تعديل استيراد Typed)
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import Typed from 'typed.js';
import styles from './Hero.module.css';

const Hero = () => {
  const { language, t } = useLanguage();
  const typedRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    // التأكد من أن typedRef.current موجود
    if (typedRef.current) {
      const options = {
        strings: language === 'ar' 
          ? ['الذكاء الاصطناعي', 'تعلم الآلة', 'البيانات الضخمة', 'الحوسبة السحابية']
          : ['Artificial Intelligence', 'Machine Learning', 'Big Data', 'Cloud Computing'],
        typeSpeed: 50,
        backSpeed: 30,
        loop: true,
        cursorChar: '|',
        contentType: 'text'
      };

      // إنشاء كائن Typed جديد
      const typed = new Typed(typedRef.current, options);

      // تنظيف في نهاية دورة الحياة
      return () => {
        typed.destroy();
      };
    }
  }, [language]);

  useEffect(() => {
    // Neural network animation on canvas
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    // ضبط حجم canvas
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#0984e3';
        ctx.fill();
      }
    }

    // إنشاء الجسيمات
    for (let i = 0; i < 100; i++) {
      particles.push(new Particle());
    }

    const connect = () => {
      if (!ctx) return;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(9, 132, 227, ${1 - distance / 100})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      
      connect();
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      setCanvasSize();
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <section id="home" className={styles.hero} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <canvas ref={canvasRef} className={styles.neuralCanvas} />
      <div className={styles.container}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div 
            className={styles.titleWrapper}
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1 className={styles.title}>
              {t.hero.title}
              <span className={styles.titleSlash}>/</span>
            </h1>
            <div className={styles.aiBadge}>
              <span className={styles.aiIcon}>🤖</span>
              <span>AI Powered</span>
            </div>
          </motion.div>
          
          <h2 className={styles.subtitle}>{t.hero.subtitle}</h2>
          
          <div className={styles.typedContainer}>
            <span className={styles.typedPrefix}>
              {language === 'ar' ? 'متخصصون في' : 'Specialized in'}
            </span>
            <span ref={typedRef} className={styles.typedText}></span>
          </div>
          
          <p className={styles.description}>{t.hero.description}</p>
          
          <motion.button 
            className={styles.ctaButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t.hero.cta}
            <span className={styles.buttonGlow}></span>
          </motion.button>

          <div className={styles.stats}>
            <motion.div 
              className={styles.statItem}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className={styles.statNumber}>30+</span>
              <span className={styles.statLabel}>
                {language === 'ar' ? 'مشروع ذكاء اصطناعي' : 'AI Projects'}
              </span>
            </motion.div>
            <motion.div 
              className={styles.statItem}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>
                {language === 'ar' ? 'خبير تقني' : 'Tech Experts'}
              </span>
            </motion.div>
            <motion.div 
              className={styles.statItem}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <span className={styles.statNumber}>24/7</span>
              <span className={styles.statLabel}>
                {language === 'ar' ? 'دعم فني' : 'Support'}
              </span>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          className={styles.heroVisual}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className={styles.aiBrain}>
            <div className={styles.brainCircle}></div>
            <div className={styles.brainCircle}></div>
            <div className={styles.brainCircle}></div>
            <div className={styles.pulseRing}></div>
            <div className={styles.pulseRing}></div>
            <div className={styles.pulseRing}></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;