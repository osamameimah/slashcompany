// components/Footer/Footer.jsx (محدث)
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Footer.module.css';

const Footer = () => {
  const { language, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const quickLinks = [
    { name: t.nav.home, link: '#home' },
    { name: t.nav.services, link: '#services' },
    { name: t.nav.about, link: '#about' },
    { name: t.nav.portfolio, link: '#portfolio' },
    { name: t.nav.contact, link: '#contact' }
  ];

  const services = [
    { name: 'AI/ML Development', icon: '🤖' },
    { name: language === 'ar' ? 'تطوير المواقع' : 'Web Development', icon: '🌐' },
    { name: language === 'ar' ? 'تطبيقات الجوال' : 'Mobile Apps', icon: '📱' },
    { name: 'Cloud Solutions', icon: '☁️' },
    { name: 'AI Consulting', icon: '💡' }
  ];

  const socialLinks = [
    { icon: '🔗', name: 'LinkedIn', url: '#' },
    { icon: '🐦', name: 'Twitter', url: '#' },
    { icon: '💻', name: 'Facebook', url: '#' },
    { icon: '📝', name: 'Instagrem', url: '#' },
    // { icon: '📺', name: 'YouTube', url: '#' }
  ];

  return (
    <footer className={styles.footer} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className={styles.container}>
        {/* Main Footer Content */}
        <div className={styles.mainContent}>
          {/* Company Info */}
          <motion.div 
            className={styles.companyInfo}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className={styles.logo} onClick={scrollToTop}>
              <span className={styles.logoText}>SLASH</span>
              <span className={styles.logoDot}>/</span>
              <div className={styles.logoGlow}></div>
            </div>
            <p className={styles.companyDesc}>
              {language === 'ar' 
                ? 'نقود التحول الرقمي بحلول الذكاء الاصطناعي المتطورة'
                : 'Leading digital transformation with cutting-edge AI solutions'}
            </p>
            <div className={styles.aiStatus}>
              <span className={styles.statusDot}></span>
              <span className={styles.statusText}>AI Powered</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className={styles.linksSection}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3>{language === 'ar' ? 'روابط سريعة' : 'Quick Links'}</h3>
            <ul className={styles.linksList}>
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: language === 'ar' ? -5 : 5 }}
                >
                  <a href={link.link}>
                    <span className={styles.linkArrow}>
                      {language === 'ar' ? '←' : '→'}
                    </span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div 
            className={styles.servicesSection}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>{language === 'ar' ? 'خدماتنا' : 'Our Services'}</h3>
            <ul className={styles.servicesList}>
              {services.map((service, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className={styles.serviceIcon}>{service.icon}</span>
                  {service.name}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div 
            className={styles.newsletter}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {/* <h3>{language === 'ar' ? 'النشرة البريدية' : 'Newsletter'}</h3>
            <p>
              {language === 'ar' 
                ? 'اشترك لتصلك أحدث أخبار الذكاء الاصطناعي'
                : 'Subscribe to get latest AI news'}
            </p> */}
            {/* <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder={language === 'ar' ? 'بريدك الإلكتروني' : 'Your email'}
                className={styles.newsletterInput}
              />
              <motion.button 
                type="submit" 
                className={styles.newsletterBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {language === 'ar' ? 'اشترك' : 'Subscribe'}
              </motion.button>
            </form> */}
          </motion.div>
        </div>

        {/* Social Links Bar */}
        <motion.div 
          className={styles.socialBar}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className={styles.socialLinks}>
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                className={styles.socialLink}
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
                title={social.name}
              >
                {social.icon}
                <span className={styles.socialName}>{social.name}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className={styles.bottomBar}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className={styles.copyright}>
            © {currentYear} SLASH. {t.footer.rights}
          </div>
          {/* <div className={styles.legalLinks}>
            <a href="#">{language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}</a>
            <a href="#">{language === 'ar' ? 'شروط الاستخدام' : 'Terms of Use'}</a>
            <a href="#">{language === 'ar' ? 'سياسة ملفات تعريف الارتباط' : 'Cookie Policy'}</a>
          </div> */}
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button 
        className={styles.backToTop}
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        ↑
      </motion.button>
    </footer>
  );
};

export default Footer;