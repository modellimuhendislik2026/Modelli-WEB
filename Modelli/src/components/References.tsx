import React from 'react';

const References: React.FC = () => {
  // Referanslar için logoların yolları (public/ref/ klasöründen)
  // İhtiyacınız kadar artırabilirsiniz. Örn: '7.png', '8.png'
  const referenceLogos = ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png'];
  
  // Çözüm Ortakları için logoların yolları (public/tms/ klasöründen)
  const partnerLogos = ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png'];

  // Animasyonun kesintisiz dönmesi için diziyi çoğaltıyoruz
  const duplicatedReferences = [...referenceLogos, ...referenceLogos, ...referenceLogos, ...referenceLogos];
  const duplicatedPartners = [...partnerLogos, ...partnerLogos, ...partnerLogos, ...partnerLogos];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.style.display = 'none';
    if (e.currentTarget.parentElement) {
      e.currentTarget.parentElement.innerHTML = '<span class="text-xs text-slate-400 font-medium text-center">Logo<br/>Bekleniyor</span>';
    }
  };

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-100 overflow-hidden">
      
      {/* Referanslarımız */}
      <div className="mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <h3 className="text-2xl font-display font-bold text-center text-slate-900">Referanslarımız</h3>
          <div className="w-16 h-1 bg-brand-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="relative flex overflow-hidden group">
          {/* Sol ve Sağ gradient maskesi (Kenarlarda yumuşak kaybolma efekti) */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>
          
          <div className="flex space-x-8 animate-marquee group-hover:[animation-play-state:paused] w-max px-4">
            {duplicatedReferences.map((logo, idx) => (
              <div 
                key={`ref-${idx}`} 
                className="flex-none w-48 h-24 relative bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center p-6 transition-all duration-300 hover:shadow-md hover:border-brand-200"
              >
                <img 
                  src={`/ref/${logo}`} 
                  alt={`Referans ${idx + 1}`} 
                  className="max-w-full max-h-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" 
                  onError={handleImageError} 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Çözüm Ortaklarımız */}
      <div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <h3 className="text-2xl font-display font-bold text-center text-slate-900">Çözüm Ortaklarımız</h3>
          <div className="w-16 h-1 bg-brand-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="relative flex overflow-hidden group">
          {/* Sol ve Sağ gradient maskesi */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>
          
          <div className="flex space-x-8 animate-marquee-reverse group-hover:[animation-play-state:paused] w-max px-4">
            {duplicatedPartners.map((logo, idx) => (
              <div 
                key={`partner-${idx}`} 
                className="flex-none w-48 h-24 relative bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center p-6 transition-all duration-300 hover:shadow-md hover:border-brand-200"
              >
                <img 
                  src={`/tms/${logo}`} 
                  alt={`Çözüm Ortağı ${idx + 1}`} 
                  className="max-w-full max-h-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" 
                  onError={handleImageError} 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default References;
