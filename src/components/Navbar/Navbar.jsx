// components/Navbar/Navbar.jsx - الكود الكامل مع التعديلات
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion'; // أضف useScroll و useTransform هنا
import { useLanguage } from '../../context/LanguageContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  // أضف هذه الأسطر هنا
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);
  const backdropBlur = useTransform(scrollYProgress, [0, 0.1], [0, 10]);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }

      const sections = ['home', 'services', 'about', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveLink(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      setActiveLink(sectionId);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'about', label: t.nav.about },
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'contact', label: t.nav.contact }
  ];

  return (
    <motion.nav 
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} 
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      // أضف هذه الأسطر هنا داخل motion.nav
      style={{ 
        opacity,
        backdropFilter: useTransform(backdropBlur, (v) => `blur(${v}px)`)
      }}
    >
      <div className={styles.container}>
        {/* باقي المحتوى كما هو */}
        <motion.div 
          className={styles.logo}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection('home')}
        >
          <span className={styles.logoText}>SLASH</span>
          <span className={styles.logoDot}>/</span>
          <div className={styles.logoGlow}></div>
        </motion.div>
        
        {/* Desktop Menu */}
        <ul className={styles.navLinks}>
          {navLinks.map((link) => (
            <motion.li 
              key={link.id}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
            >
              <a
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className={activeLink === link.id ? styles.active : ''}
              >
                {link.label}
                {activeLink === link.id && (
                  <motion.span 
                    className={styles.activeIndicator}
                    layoutId="activeIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className={styles.rightSection}>
          <div className={styles.aiStatus}>
            <span className={styles.statusDot}></span>
            <span className={styles.statusText}>AI Ready</span>
          </div>

          <motion.button 
            onClick={toggleLanguage} 
            className={styles.langBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className={styles.langIcon}>
              {language === 'ar' ? '🇬🇧' : '🇸🇦'}
            </span>
            <span>{language === 'ar' ? 'English' : 'العربية'}</span>
          </motion.button>

          <motion.button 
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`${styles.hamburger} ${mobileMenuOpen ? styles.open : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </motion.button>
        </div>

        <motion.div 
          className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ''}`}
          initial={{ opacity: 0, height: 0 }}
          animate={mobileMenuOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ul className={styles.mobileNavLinks}>
            {navLinks.map((link) => (
              <motion.li 
                key={link.id}
                initial={{ x: -20, opacity: 0 }}
                animate={mobileMenuOpen ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.1 }}
              >
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={activeLink === link.id ? styles.active : ''}
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;