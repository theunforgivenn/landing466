import React, { useState, useEffect, useRef } from 'react';

const NeuroSyncLanding = () => {
  const [scrollY, setScrollY] = useState(0);
  const scrollContainerRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for agent cards
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.2 }
    );

    // Observe agent cards when they mount
    const cards = document.querySelectorAll('.agent-card');
    cards.forEach(card => {
      if (observerRef.current) {
        observerRef.current.observe(card);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const agentCards = [
    {
      title: "Агент-Исследователь",
      description: "Собирает материалы из YouTube, статей и аудио, автоматически формирует базу знаний."
    },
    {
      title: "Агент-Писатель", 
      description: "Берет заметки и идеи, превращает их в структуру книги: оглавление, главы, черновики."
    },
    {
      title: "Агент-Стилист",
      description: "Поддерживает единый авторский голос, достаточно одной настройки, чтобы стиль сохранялся."
    },
    {
      title: "Агент-Проверяющий",
      description: "Отслеживает ошибки, противоречия и нестыковки."
    },
    {
      title: "Агент-Оформитель",
      description: "Создаёт обложку и изображения для глав в пару кликов."
    },
    {
      title: "Совместная работа",
      description: "«Замочки» для блокировки абзацев, история версий и экспорт книги в один клик."
    }
  ];

  const tableData = [
    {
      metric: "Продуктивность",
      before: "Сильно снижена: до 40% времени уходило на рутину",
      after: "+50% рост, рутинные задачи занимают вдвое меньше времени"
    },
    {
      metric: "Ошибки и нестыковки", 
      before: "Часто приходилось вручную перепроверять сюжет и факты",
      after: "0 критических ошибок благодаря многоуровневой проверке"
    },
    {
      metric: "Масштабирование",
      before: "Один проект, страх потерять фокус", 
      after: "Несколько проектов одновременно без потери качества"
    },
    {
      metric: "Свобода для творчества",
      before: "Постоянные отвлечения",
      after: "Фокус на идеях, сюжете и стиле"
    }
  ];

  return (
    <div className="font-inter text-slate-800 bg-white overflow-x-hidden">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .hero-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .secondary-gradient {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }
        
        .accent-gradient {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        }
        
        .dark-gradient {
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
        }
        
        .text-gradient-primary {
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .cta-shimmer {
          position: relative;
          overflow: hidden;
        }
        
        .cta-shimmer::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s;
        }
        
        .cta-shimmer:hover::before {
          left: 100%;
        }
        
        .scroll-horizontal {
          scrollbar-width: thin;
          scrollbar-color: rgba(102, 126, 234, 0.3) transparent;
        }
        
        .scroll-horizontal::-webkit-scrollbar {
          height: 8px;
        }
        
        .scroll-horizontal::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 4px;
        }
        
        .scroll-horizontal::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 4px;
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 animate-float">
          <div className="absolute inset-0 bg-gradient-radial from-purple-400/30 via-transparent to-transparent" 
               style={{background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%)'}}></div>
        </div>
        
        <div className="container mx-auto px-5 relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in-up">
            Как мы освободили писателя от рутины и удвоили его продуктивность
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-10 opacity-95 max-w-2xl mx-auto animate-fade-in-up" 
             style={{animationDelay: '0.3s', animationFillMode: 'both'}}>
            AI, который снимает рутину, но оставляет творчество за вами
          </p>
          <a href="#contact" 
             className="secondary-gradient inline-block text-white px-10 py-5 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 cta-shimmer animate-fade-in-up"
             style={{animationDelay: '0.6s', animationFillMode: 'both'}}>
            Начать с NeuroSync
          </a>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 text-gradient-primary">
            В чём заключалась проблема
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {[
              "До 40% времени уходило на нетворческие задачи",
              "Идеи терялись в десятках папок", 
              "Каждое изменение сюжета — риск несостыковок",
              "Стиль текста «гулял»"
            ].map((problem, index) => (
              <div key={index} 
                   className="bg-slate-50 p-8 rounded-2xl shadow-lg font-medium text-lg border-l-4 border-pink-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl">
                {problem}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="bg-slate-50 py-24 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 text-gradient-primary">
            Как работает система
          </h2>
          <div 
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto py-8 scroll-horizontal"
            style={{transform: `translateX(-${scrollY * 0.3}px)`}}>
            {agentCards.map((card, index) => (
              <div key={index} 
                   className="agent-card flex-shrink-0 w-80 bg-white p-10 rounded-3xl shadow-lg hover:-translate-y-4 transition-all duration-300 hover:shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 accent-gradient"></div>
                <h3 className="text-xl font-bold mb-4 text-slate-800">
                  {card.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 text-gradient-primary">
            Как изменился процесс
          </h2>
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="hero-gradient text-white">
                <tr>
                  <th className="px-6 py-6 text-left font-semibold text-lg">Показатель</th>
                  <th className="px-6 py-6 text-left font-semibold text-lg">До внедрения</th>
                  <th className="px-6 py-6 text-left font-semibold text-lg">После внедрения</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, index) => (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200">
                    <td className="px-6 py-6 font-medium">{row.metric}</td>
                    <td className="px-6 py-6 text-slate-600">{row.before}</td>
                    <td className="px-6 py-6 text-slate-600">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Block */}
      <section id="contact" className="dark-gradient py-24 lg:py-32 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0" 
               style={{background: 'radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)'}}></div>
        </div>
        
        <div className="container mx-auto px-5 relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            NeuroSync — ваш надёжный партнёр
          </h2>
          <p className="text-lg md:text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            С нами вы закладываете прочный фундамент для будущих лет цифровизации и внедрения AI.
          </p>
          <a href="#" 
             className="secondary-gradient inline-block text-white px-10 py-5 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 cta-shimmer">
            Связаться с нами
          </a>
        </div>
      </section>
    </div>
  );
};

export default NeuroSyncLanding;