import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { scrollToSection } from '../utils/scrollTo';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Abonelik sistemi nasıl çalışır?",
    answer: "Modelli Mühendislik ile yazılım satın almıyorsunuz, hizmet kiralıyorsunuz. Aylık sabit bir ücret karşılığında yazılımınızı kullanır, güncellemelerden ücretsiz yararlanır ve 7/24 destek alırsınız. İstediğiniz zaman iptal edebilirsiniz, gizli maliyet yoktur."
  },
  {
    question: "Hangi sektörlere hizmet veriyorsunuz?",
    answer: "Üretim, tekstil, metal işleme, eğitim, danışmanlık, lojistik ve KOBİ'ler başta olmak üzere Excel ve manuel süreçlerden kurtulmak isteyen tüm sektörlere hizmet veriyoruz. Her çözümümüz firmanıza özel tasarlanır."
  },
  {
    question: "Kurulum süresi ne kadar?",
    answer: "Proje büyüklüğüne göre değişmekle birlikte, basit otomasyonlar 1-2 hafta, orta ölçekli MES projeleri 4-8 hafta içinde devreye alınır. Bulut tabanlı olduğu için sunucu kurulumu gerekmez, hemen kullanmaya başlarsınız."
  },
  {
    question: "Mevcut sistemlerimizle entegre olur mu?",
    answer: "Evet! Excel, ERP, CRM ve diğer yazılımlarınızla entegrasyon sağlayabiliriz. API, dosya aktarımı veya manuel veri girişi gibi farklı entegrasyon yöntemleri sunuyoruz."
  },
  {
    question: "Teknik bilgim yok, kullanabilir miyim?",
    answer: "Kesinlikle! Yazılımlarımız saha çalışanları için tasarlanmıştır. Karmaşık menüler yerine basit, anlaşılır arayüzler kullanıyoruz. Ayrıca kullanıcı eğitimi ve sürekli destek sağlıyoruz."
  },
  {
    question: "Fiyatlandırma nasıl yapılıyor?",
    answer: "Her proje özeldir, bu yüzden sabit fiyat listesi yoktur. İhtiyaç analizinden sonra aylık abonelik ücreti belirlenir. Kurulum, hosting, güvenlik, yedekleme ve destek dahildir. Ücretsiz analiz için bizimle iletişime geçin."
  },
  {
    question: "Destek nasıl alınır?",
    answer: "7/24 telefon, e-posta ve uzaktan bağlantı ile destek veriyoruz. Acil durumlarda anında müdahale ediyoruz. Tüm abonelere özel destek hattı tahsis edilir."
  },
  {
    question: "Excel'den tamamen kurtulabilir miyiz?",
    answer: "Evet! Excel'in kullanıldığı raporlama, veri toplama, takip ve onay süreçlerini tamamen dijitalleştiriyoruz. Versiyon karmaşası, kayıp dosyalar ve hatalı formüller tarihe karışıyor."
  },
  {
    question: "Deneme sürümü var mı?",
    answer: "Proje bazlı çalıştığımız için standart demo yoktur, ancak ücretsiz ihtiyaç analizi ve prototip gösterimi yapıyoruz. İlk ay memnun kalmazsanız iptal garantisi sunuyoruz."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold mb-4">
            <HelpCircle className="h-3 w-3" />
            SIK SORULAN SORULAR
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Merak Ettikleriniz
          </h2>
          <p className="text-lg text-slate-600">
            Dijital dönüşüm sürecinizle ilgili en çok sorulan soruların cevapları
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden hover:border-brand-300 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-100 transition-colors"
                aria-expanded={openIndex === index}
              >
                <h3 className="text-lg font-bold text-slate-900 pr-8">
                  {item.question}
                </h3>
                <ChevronDown
                  className={`h-5 w-5 text-brand-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-slate-700 leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">
            Başka sorularınız mı var?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="inline-flex items-center justify-center px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-500/30"
          >
            Bize Ulaşın
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
