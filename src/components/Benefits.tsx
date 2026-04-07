import React from 'react';
import { Check, X, Server, ShieldCheck, Headphones } from 'lucide-react';

const Benefits: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="benefits" className="py-24 bg-slate-950 text-white overflow-hidden relative">
      {/* Background FX */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-900/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-900/30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-3">İş Modelimiz</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Yazılım Satın Almayın, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">Hizmet Kiralayın</span>
          </h3>
          <p className="text-lg text-slate-400">
            Teknolojiyi dev bir yatırım maliyeti olmaktan çıkarıyoruz. Modelli Mühendislik ile kullandığınız kadar öder, dilediğiniz zaman vazgeçebilirsiniz.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Traditional Way Card */}
          <div className="glass-dark rounded-3xl p-8 lg:p-12 border border-white/5 opacity-80 hover:opacity-100 transition-opacity">
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-white/10">
              <h4 className="text-2xl font-bold text-slate-300">Klasik Yazılım</h4>
              <span className="px-4 py-1 rounded-full bg-slate-800 text-slate-400 text-sm font-medium">Eski Model</span>
            </div>
            
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-slate-400">
                <X className="h-6 w-6 text-red-500 shrink-0" />
                <span>Yüksek ilk kurulum maliyeti (Lisans Ücretleri)</span>
              </li>
              <li className="flex items-start gap-4 text-slate-400">
                <X className="h-6 w-6 text-red-500 shrink-0" />
                <span>Sunucu ve donanım yatırımı gerekir</span>
              </li>
              <li className="flex items-start gap-4 text-slate-400">
                <X className="h-6 w-6 text-red-500 shrink-0" />
                <span>Her güncelleme ve bakım için ekstra fatura</span>
              </li>
              <li className="flex items-start gap-4 text-slate-400">
                <X className="h-6 w-6 text-red-500 shrink-0" />
                <span>Teknik sorunlarda muhatap bulma zorluğu</span>
              </li>
              <li className="flex items-start gap-4 text-slate-400">
                <X className="h-6 w-6 text-red-500 shrink-0" />
                <span>Beğenmezseniz paranız yanar</span>
              </li>
            </ul>
          </div>

          {/* Modelli Mühendislik Way Card */}
          <div className="relative bg-gradient-to-b from-brand-900 to-slate-900 rounded-3xl p-8 lg:p-12 border border-brand-500/30 shadow-[0_0_50px_rgba(37,99,235,0.15)] transform hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl uppercase tracking-wider">
              Önerilen
            </div>
            
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="bg-brand-600 p-2 rounded-lg">
                  <ShieldCheck className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white">Modelli Mühendislik Modeli</h4>
              </div>
              <span className="px-4 py-1 rounded-full bg-brand-500/20 text-brand-300 text-sm font-medium border border-brand-500/30">Abonelik</span>
            </div>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-green-500/20 p-1 rounded-full">
                  <Check className="h-4 w-4 text-green-400 shrink-0" />
                </div>
                <span className="text-white font-medium">Düşük aylık ödeme, yatırım maliyeti yok</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-green-500/20 p-1 rounded-full">
                  <Check className="h-4 w-4 text-green-400 shrink-0" />
                </div>
                <span className="text-white font-medium">Sunucu, yedekleme ve güvenlik dahil</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-green-500/20 p-1 rounded-full">
                  <Check className="h-4 w-4 text-green-400 shrink-0" />
                </div>
                <span className="text-white font-medium">Ücretsiz ömür boyu güncelleme</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-green-500/20 p-1 rounded-full">
                  <Check className="h-4 w-4 text-green-400 shrink-0" />
                </div>
                <span className="text-white font-medium">7/24 Kesintisiz teknik destek</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-green-500/20 p-1 rounded-full">
                  <Check className="h-4 w-4 text-green-400 shrink-0" />
                </div>
                <span className="text-white font-medium">Memnun kalmazsanız iptal garantisi</span>
              </li>
            </ul>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-center">
               <div className="text-sm text-slate-400">
                 <span className="block text-brand-300 font-bold text-lg">Her Şey Dahil</span>
                 Gizli maliyet yok.
               </div>
               <a 
                 href="#contact" 
                 onClick={handleScrollToContact}
                 className="w-full sm:w-auto text-center px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-brand-600/20"
               >
                 Fiyat Teklifi Alın
               </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Benefits;