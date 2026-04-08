import React from 'react';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import InteractiveBackground from './InteractiveBackground';

const Main: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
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
    <section id="hero" className="relative bg-slate-950 pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden min-h-[90vh] flex items-center" aria-label="Ana Sayfa Hero Bölümü">

    {/* Interactive Background */}
      <InteractiveBackground />

      {/* Static Ambiance (Blobs) - Kept for color depth, but pushed behind content */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-brand-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
        <div className="absolute top-40 -right-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <article className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-md mb-8 hover:border-brand-500/50 transition-colors cursor-default">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                  Terzi Usulü Dijital Dönüşüm
              </span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-white mb-8 leading-[1.1]" itemProp="headline">
              İşletmenize Özel,<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-500 to-indigo-500 animate-gradient-x">Tam Otonom Çözümler.</span>
            </h1>
            
            <p className="mt-4 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-light">
              Her işletmenin sorunu farklıdır. Hazır yazılımlar çoğu zaman işinize tam oturmaz, sizi sisteme uydurur. Biz tam tersini yapıyoruz: önce süreçlerinizi dinliyor, darboğazları tespit ediyor, sonra size özel çözümler geliştiriyoruz. <span className="text-white font-medium">Modelli Mühendislik</span> olarak, işletmenizin kılığına göre biçilmiş <span className="text-white font-medium">dijital sistemler</span> kuruyoruz.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transform hover:-translate-y-1"
              >
                Ücretsiz Analiz
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#blog"
                onClick={(e) => handleScrollTo(e, 'blog')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm transition-all hover:text-white"
              >
                Nasıl Çalışıyoruz?
              </a>
            </div>

            <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 text-sm font-medium text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-brand-400" />
                <span>Süreç Analizi Dahil</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-brand-400" />
                <span>İşletmenize Uyumlu</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-brand-400" />
                <span>7/24 Teknik Destek</span>
              </div>
            </div>
          </article>

          {/* Visual Element */}
          <aside className="flex-1 w-full max-w-lg lg:max-w-none relative animate-float" aria-label="Dashboard Görseli">
            <div className="relative rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden aspect-[4/3] group">
              {/* Fake UI Header */}
              <div className="absolute top-0 w-full h-10 bg-slate-800/50 border-b border-slate-700 flex items-center px-4 gap-2 z-10 backdrop-blur-md">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              
              {/* Abstract Dashboard Visual */}
              <div className="p-8 pt-16 h-full bg-slate-900 relative">
                <div className="grid grid-cols-2 gap-4 mb-4">
                   <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 h-24 w-full animate-pulse"></div>
                   <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 h-24 w-full animate-pulse delay-75"></div>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700 h-32 w-full mb-4 flex items-end gap-2">
                   <div className="w-full bg-brand-500/20 h-[40%] rounded-t-sm"></div>
                   <div className="w-full bg-brand-500/40 h-[70%] rounded-t-sm"></div>
                   <div className="w-full bg-brand-500/60 h-[50%] rounded-t-sm"></div>
                   <div className="w-full bg-brand-500/80 h-[90%] rounded-t-sm relative group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-shadow"></div>
                </div>
                
                {/* Overlay Badge */}
                <div className="absolute bottom-6 right-6 bg-brand-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-lg flex items-center gap-2 transform group-hover:scale-110 transition-transform">
                  <Play className="h-3 w-3 fill-current" />
                  Otomasyon Aktif
                </div>
              </div>

              {/* Excel Sheet Flying Away Effect (Symbolic) */}
              <div className="absolute -right-12 -top-12 bg-green-700 text-white p-4 rounded-lg shadow-xl transform rotate-12 opacity-40 blur-sm scale-75 z-0">
                <div className="grid grid-cols-3 gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="w-4 h-2 bg-white/30 rounded-sm"></div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Background Glow behind the card */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-600 to-indigo-600 rounded-[2rem] opacity-20 blur-2xl -z-10"></div>
          </aside>

        </div>
      </div>
    </section>
  );
};

export default Main;