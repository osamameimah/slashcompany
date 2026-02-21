import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('ar'); // 'ar' for Arabic, 'en' for English

  const translations = {
    ar: {
      nav: {
        home: 'الرئيسية',
        services: 'خدماتنا',
        about: 'من نحن',
        portfolio: 'أعمالنا',
        contact: 'اتصل بنا'
      },
      hero: {
        title: 'سلاش',
        subtitle: 'حلول برمجية مبتكرة',
        description: 'نصنع المستقبل الرقمي بأيدٍ عربية، نجمع بين الإبداع والتقنية لتقديم أفضل الحلول البرمجية',
        cta: 'ابدأ مشروعك'
      },
      services: {
        title: 'خدماتنا',
        web: 'تطوير المواقع',
        webDesc: 'مواقع تفاعلية متجاوبة مع جميع الأجهزة',
        mobile: 'تطبيقات الجوال',
        mobileDesc: 'تطبيقات أندرويد و iOS بأحدث التقنيات',
        uiux: 'تصميم واجهات المستخدم',
        uiuxDesc: 'تصميمات إبداعية تركز على تجربة المستخدم',
        cloud: 'حلول سحابية',
        cloudDesc: 'بنية تحتية سحابية متكاملة وخدمات استضافة',
        ModelsTrained:'نماذج مدربة',

      },
      about: {
        title: 'من نحن',
        desc1: 'سلاش هي شركة برمجيات رائدة في مجال التحول الرقمي، تأسست بهدف تقديم حلول تقنية مبتكرة تلبي احتياجات السوق العربي والعالمي.',
        desc2: 'نحن فريق من المطورين والمصممين المتحمسين، نؤمن بقوة التكنولوجيا في تغيير العالم للأفضل.',
        stats: {
          projects: '+150 مشروع',
          clients: '+80 عميل',
          years: '+5 سنوات خبرة'
        }
      },
      portfolio: {
        title: 'أعمالنا',
        project1: 'منصة تعليمية',
        project2: 'تطبيق مصرفي',
        project3: 'موقع تجارة إلكترونية',
        project4: 'نظام إدارة مستشفيات'
      },
      contact: {
        title: 'اتصل بنا',
        name: 'الاسم',
        email: 'البريد الإلكتروني',
        message: 'الرسالة',
        send: 'إرسال',
        phone: '+972599603312',
        address: 'غزة - فلسطين '
      },
      footer: {
        rights: 'جميع الحقوق محفوظة لشركة سلاش'
      }
    },
    en: {
      nav: {
        home: 'Home',
        services: 'Services',
        about: 'About',
        portfolio: 'Portfolio',
        contact: 'Contact'
      },
      hero: {
        title: 'Slash',
        subtitle: 'Innovative Software Solutions',
        description: 'We craft the digital future with Arab hands, combining creativity and technology to deliver the best software solutions',
        cta: 'Start Your Project'
      },
      services: {
        title: 'Our Services',
        web: 'Web Development',
        webDesc: 'Interactive responsive websites for all devices',
        mobile: 'Mobile Apps',
        mobileDesc: 'Android and iOS apps with latest technologies',
        uiux: 'UI/UX Design',
        uiuxDesc: 'Creative designs focused on user experience',
        cloud: 'Cloud Solutions',
        cloudDesc: 'Integrated cloud infrastructure and hosting services'
      },
      about: {
        title: 'About Us',
        desc1: 'Slash is a leading software company in digital transformation, founded to provide innovative technological solutions that meet the needs of the Arab and global market.',
        desc2: 'We are a team of passionate developers and designers who believe in the power of technology to change the world for the better.',
        stats: {
          projects: '+150 Projects',
          clients: '+80 Clients',
          years: '+5 Years Experience'
        }
      },
      portfolio: {
        title: 'Our Portfolio',
        project1: 'Educational Platform',
        project2: 'Banking App',
        project3: 'E-commerce Website',
        project4: 'Hospital Management System'
      },
      contact: {
        title: 'Contact Us',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send',
        phone: '+972599603312',
        address: 'Gaza, Palestine'
      },
      footer: {
        rights: 'All rights reserved for Slash Company'
      }
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};