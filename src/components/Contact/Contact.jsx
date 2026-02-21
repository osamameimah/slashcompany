// components/Contact/Contact.jsx (محدث)
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Contact.module.css';

const Contact = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setFormStatus({ submitted: true, success: true, message: language === 'ar' ? 'تم إرسال رسالتك بنجاح' : 'Message sent successfully!' });
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormStatus({ submitted: false, success: false, message: '' });
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    { icon: '📍', title: language === 'ar' ? 'العنوان' : 'Address', value: t.contact.address, color: '#0984e3' },
    { icon: '📞', title: language === 'ar' ? 'الهاتف' : 'Phone', value: t.contact.phone, color: '#00cec9' },
    { icon: '✉️', title: 'Email', value: 'osamameimah@gmail.com', color: '#6c5ce7' },
    { icon: '⏰', title: language === 'ar' ? 'ساعات العمل' : 'Working Hours', value: language === 'ar' ? '24/7 - طوال أيام الأسبوع' : '24/7 - All week', color: '#e84342' }
  ];

  const services = [
    { id: 'ai', label: 'AI/ML Development' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Development' },
    { id: 'cloud', label: 'Cloud Solutions' },
    { id: 'consulting', label: 'AI Consulting' }
  ];

  return (
    <section id="contact" className={styles.contact} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className={styles.container}>
        <motion.div 
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className={styles.sectionTitle}>{t.contact.title}</h2>
          <p className={styles.sectionSubtitle}>
            {language === 'ar' 
              ? 'نحن هنا للإجابة على استفساراتك' 
              : "We're here to answer your questions"}
          </p>
        </motion.div>

        <div className={styles.content}>
          {/* Contact Form */}
          <motion.div 
            className={styles.formContainer}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.formHeader}>
              <h3>{language === 'ar' ? 'أرسل لنا رسالة' : 'Send us a message'}</h3>
              <div className={styles.aiAssistant}>
                <span className={styles.aiIcon}>🤖</span>
                <span>{language === 'ar' ? 'مساعد ذكي' : 'AI Assistant'}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">{t.contact.name}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                  />
                  <div className={styles.inputGlow}></div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">{t.contact.email}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="example@domain.com"
                  />
                  <div className={styles.inputGlow}></div>
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">{language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+966 XX XXX XXXX"
                  />
                  <div className={styles.inputGlow}></div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="company">{language === 'ar' ? 'الشركة' : 'Company'}</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={language === 'ar' ? 'اسم الشركة' : 'Company name'}
                  />
                  <div className={styles.inputGlow}></div>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="service">{language === 'ar' ? 'الخدمة المطلوبة' : 'Service Required'}</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">{language === 'ar' ? 'اختر الخدمة' : 'Select a service'}</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>{service.label}</option>
                  ))}
                </select>
                <div className={styles.inputGlow}></div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">{t.contact.message}</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Type your message here...'}
                ></textarea>
                <div className={styles.inputGlow}></div>
              </div>

              <motion.button 
                type="submit" 
                className={styles.submitBtn}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={formStatus.submitted}
              >
                {formStatus.submitted ? (
                  <span className={styles.successMessage}>✓ {formStatus.message}</span>
                ) : (
                  <>
                    {t.contact.send}
                    <span className={styles.sendIcon}>→</span>
                  </>
                )}
                <div className={styles.btnGlow}></div>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className={styles.infoContainer}
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className={styles.infoCards}>
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={index}
                  className={styles.infoCard}
                  whileHover={{ scale: 1.05, y: -5 }}
                  style={{ '--card-color': info.color }}
                >
                  <div className={styles.infoIcon}>{info.icon}</div>
                  <div className={styles.infoContent}>
                    <h4>{info.title}</h4>
                    <p>{info.value}</p>
                  </div>
                  <div className={styles.infoGlow}></div>
                </motion.div>
              ))}
            </div>

            <div className={styles.mapContainer}>
              <div className={styles.mapPlaceholder}>
                <div className={styles.mapOverlay}>
                  <div className={styles.mapPin}>
                    <span>📍</span>
                    <div className={styles.ping}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* <div className={styles.socialLinks}>
              <h3>{language === 'ar' ? 'تابعنا على' : 'Follow us on'}</h3>
              <div className={styles.socialIcons}>
                {['LinkedIn', 'Twitter', 'GitHub', 'Medium'].map((social, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className={styles.socialIcon}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social[0]}
                  </motion.a>
                ))}
              </div>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;