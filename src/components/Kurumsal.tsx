import React from 'react';
import { Users, Target, Eye, Flag, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Kurumsal: React.FC = () => {
  return (
    <section id="kurumsal" className="py-24 bg-white border-b border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold mb-4">
            <Users className="h-4 w-4" />
            MODELLİ MÜHENDİSLİK OTOMASYON BİLGİ TEKNOLOJİLERİ 
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Geleceği Birlikte Kodluyoruz
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            İşletmelerin dijital dönüşüm yolculuklarında güvenilir bir rehber ve çözüm ortağı olarak, mühendislik tecrübemizi modern yazılım teknolojileriyle harmanlıyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Biz Kimiz & Politikalarımız */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* 1. Biz Kimiz */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <div className="bg-brand-50 p-2 rounded-lg text-brand-600">
                  <Users className="h-6 w-6" />
                </div>
                Biz Kimiz?
              </h3>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                <p className="mb-4">
                  Modelli Mühendislik olarak, işletmeleri hantal, manuel ve hataya açık süreçlerden kurtararak otonom, hızlı ve veriye dayalı sistemlere kavuşturuyoruz. İzmir merkezli ekibimizle, üretimden eğitime, finanstan lojistiğe kadar birçok farklı sektörde dijital dönüşüm projelerine imza atıyoruz.
                </p>
                <p>
                  Sıfır kurulum maliyeti ve abonelik bazlı (SaaS) modellerimizle, her ölçekten işletmenin kurumsal yazılımlara ve otomasyon çözümlerine (RPA, MES, ERP Entegrasyonları) kolayca erişebilmesini sağlıyoruz. Bizim için başarı, müşterilerimizin iş süreçlerinde ölçülebilir bir hız ve verimlilik artışı sağlamaktır.
                </p>
              </div>
            </div>

            {/* 5. Politikalarımız */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="bg-brand-50 p-2 rounded-lg text-brand-600">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                Politikalarımız
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-brand-500 shrink-0" />
                  <div>
                    <strong className="text-slate-900 block mb-1">Kalite Politikası</strong>
                    <span className="text-slate-600 text-sm">Sürekli iyileştirme prensibiyle, uluslararası standartlarda, hatasız ve yüksek performanslı yazılımlar üretmek.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-brand-500 shrink-0" />
                  <div>
                    <strong className="text-slate-900 block mb-1">Bilgi Güvenliği</strong>
                    <span className="text-slate-600 text-sm">Müşterilerimize ait kurumsal verileri en güncel şifreleme ve güvenlik protokolleriyle korumak, gizliliği esas almak.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-brand-500 shrink-0" />
                  <div>
                    <strong className="text-slate-900 block mb-1">Müşteri Memnuniyeti</strong>
                    <span className="text-slate-600 text-sm">Satış sonrası 7/24 kesintisiz teknik destek sunarak, şeffaf ve çözüm odaklı bir iletişim sürdürmek.</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: Misyon, Vizyon, Kilometre Taşları */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* 2. Misyon */}
            <div className="bg-white rounded-2xl p-8 shadow-xl shadow-slate-200/40 border border-slate-100 relative overflow-hidden group hover:border-brand-200 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3 relative z-10">
                <Target className="h-6 w-6 text-brand-600" />
                Misyonumuz
              </h3>
              <p className="text-slate-600 leading-relaxed relative z-10 text-sm">
                Müşterilerimizin operasyonel verimliliğini artırmak, maliyetlerini düşürmek ve rekabet güçlerini maksimize etmek için yenilikçi, güvenilir ve erişilebilir dijital çözümler üretmek.
              </p>
            </div>

            {/* 3. Vizyon */}
            <div className="bg-white rounded-2xl p-8 shadow-xl shadow-slate-200/40 border border-slate-100 relative overflow-hidden group hover:border-brand-200 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3 relative z-10">
                <Eye className="h-6 w-6 text-brand-600" />
                Vizyonumuz
              </h3>
              <p className="text-slate-600 leading-relaxed relative z-10 text-sm">
                Dijital dönüşüm ve süreç otomasyonu alanında Türkiye'nin öncü teknoloji firmalarından biri olmak ve küresel pazarda iz bırakan, sektöre yön veren yazılım ürünleri geliştirmek.
              </p>
            </div>

            {/* 4. Kilometre Taşları */}
            <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3 relative z-10">
                <Flag className="h-6 w-6 text-brand-400" />
                Kilometre Taşları
              </h3>
              
              <div className="space-y-6 relative z-10">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-brand-500"></div>
                    <div className="w-0.5 h-full bg-slate-700 my-1"></div>
                  </div>
                  <div className="pb-2">
                    <span className="text-brand-400 font-bold text-sm">2018</span>
                    <h4 className="font-semibold mt-1">Kuruluş ve Ar-Ge</h4>
                    <p className="text-slate-400 text-xs mt-1">İzmir'de ilk ofisimizin açılışı ve temel otomasyon sistemlerinin Ar-Ge çalışmaları.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-brand-500"></div>
                    <div className="w-0.5 h-full bg-slate-700 my-1"></div>
                  </div>
                  <div className="pb-2">
                    <span className="text-brand-400 font-bold text-sm">2020</span>
                    <h4 className="font-semibold mt-1">İlk Kurumsal RPA</h4>
                    <p className="text-slate-400 text-xs mt-1">Büyük ölçekli bir üretim tesisi için ilk Robotik Süreç Otomasyonu projesinin teslimi.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-brand-500"></div>
                    <div className="w-0.5 h-full bg-transparent my-1"></div>
                  </div>
                  <div>
                    <span className="text-brand-400 font-bold text-sm">2024</span>
                    <h4 className="font-semibold mt-1">SaaS Dönüşümü</h4>
                    <p className="text-slate-400 text-xs mt-1">Bulut tabanlı, sıfır kurulum maliyetli abonelik sistemine geçiş ve 100+ mutlu müşteri.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Kurumsal;
