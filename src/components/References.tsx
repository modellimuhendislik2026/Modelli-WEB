import React, { useState } from 'react';

interface Logo {
  src: string;
  alt: string;
}

// Referans logoları: dosyalar hazır olunca buraya eklenir. Liste boşken bölüm gizlenir.
const REFERANSLAR: Logo[] = [];

// Çözüm ortakları: public/tms/ altındaki logolar
const COZUM_ORTAKLARI: Logo[] = [
  { src: '/tms/beckhoff.png', alt: 'Beckhoff' },
  { src: '/tms/optris.png', alt: 'Optris' },
  { src: '/tms/phoenix.png', alt: 'Phoenix' },
  { src: '/tms/pilz.png', alt: 'Pilz' },
  { src: '/tms/processsensors.png', alt: 'Process Sensors' },
  { src: '/tms/schneider.png', alt: 'Schneider' },
  { src: '/tms/technovision.png', alt: 'Technovision' },
  { src: '/tms/tekpan.png', alt: 'Tekpan' },
];

// Yüklenemeyen logo: hata durumu React ile tutulur (DOM'a doğrudan yazılmaz)
const LogoKutusu: React.FC<{ logo: Logo; gizli: boolean }> = ({ logo, gizli }) => {
  const [hata, setHata] = useState(false);
  return (
    <div
      aria-hidden={gizli ? 'true' : undefined}
      className="flex-none w-48 h-24 relative bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center p-6 transition-all duration-300 hover:shadow-md hover:border-brand-200"
    >
      {hata ? (
        <span className="text-xs text-slate-400 font-medium text-center">Logo<br/>Bekleniyor</span>
      ) : (
        <img
          src={logo.src}
          alt={logo.alt}
          loading="lazy"
          className="max-w-full max-h-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          onError={() => setHata(true)}
        />
      )}
    </div>
  );
};

// Kayan şerit: sonsuz döngü için 4 kez çoğaltılır; kopyalar ekran okuyucudan gizlenir
const KayanSerit: React.FC<{ logolar: Logo[]; ters?: boolean }> = ({ logolar, ters = false }) => {
  const kopyalar = [0, 1, 2, 3].flatMap((kopya) =>
    logolar.map((logo) => ({ logo, kopya }))
  );
  return (
    <div className="relative flex overflow-hidden group">
      {/* Sol ve Sağ gradient maskesi (Kenarlarda yumuşak kaybolma efekti) */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>

      <div className={`flex space-x-8 ${ters ? 'animate-marquee-reverse' : 'animate-marquee'} group-hover:[animation-play-state:paused] w-max px-4`}>
        {kopyalar.map(({ logo, kopya }) => (
          <LogoKutusu key={`${kopya}-${logo.src}`} logo={logo} gizli={kopya > 0} />
        ))}
      </div>
    </div>
  );
};

const References: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 border-b border-slate-100 overflow-hidden">

      {/* Referanslarımız (logo yoksa gizli) */}
      {REFERANSLAR.length > 0 && (
        <div className="mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
            <h2 className="text-2xl font-display font-bold text-center text-slate-900">Referanslarımız</h2>
            <div className="w-16 h-1 bg-brand-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <KayanSerit logolar={REFERANSLAR} />
        </div>
      )}

      {/* Çözüm Ortaklarımız */}
      <div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <h2 className="text-2xl font-display font-bold text-center text-slate-900">Çözüm Ortaklarımız</h2>
          <div className="w-16 h-1 bg-brand-500 mx-auto mt-4 rounded-full"></div>
        </div>
        <KayanSerit logolar={COZUM_ORTAKLARI} ters />
      </div>

    </section>
  );
};

export default References;
