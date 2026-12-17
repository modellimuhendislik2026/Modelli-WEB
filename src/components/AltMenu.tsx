import React, { useState, useEffect, useRef } from 'react';
import { Linkedin, Instagram, X, Shield, FileText, MapPin, Phone, Mail, Facebook, Youtube } from 'lucide-react';
import { scrollToSection, scrollToTop } from '../utils/scrollTo';

// Yasal metinlerin sabit yürürlük tarihi (her açılışta bugünü göstermesin).
// Hukuk görüşüyle onaylanana kadar gözden geçirilmeli.
const YASAL_METIN_TARIHI = '17.12.2026';

type LegalTur = 'privacy' | 'terms' | 'kvkk';

const AltMenu: React.FC = () => {
  const [legalModalOpen, setLegalModalOpen] = useState<LegalTur | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const oncekiOdak = useRef<HTMLElement | null>(null);

  // Escape ile kapat (yalnız pencere açıkken dinle)
  useEffect(() => {
    if (!legalModalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModalOpen(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [legalModalOpen]);

  // Pencere açıkken gövde kaydırmasını kilitle; kapanınca önceki değere döndür
  useEffect(() => {
    if (!legalModalOpen) return;
    const oncekiTasma = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = oncekiTasma;
    };
  }, [legalModalOpen]);

  // Odak: pencere açılınca içeri al, kapanınca tetikleyen öğeye geri dön
  useEffect(() => {
    if (legalModalOpen) {
      dialogRef.current?.focus();
    } else if (oncekiOdak.current) {
      oncekiOdak.current.focus();
      oncekiOdak.current = null;
    }
  }, [legalModalOpen]);

  // Odak tuzağı: Tab pencere dışına çıkmasın
  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !dialogRef.current) return;
    const odaklanilabilir = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]');
    if (odaklanilabilir.length === 0) return;
    const ilk = odaklanilabilir[0];
    const son = odaklanilabilir[odaklanilabilir.length - 1];
    const aktif = document.activeElement;
    if (e.shiftKey && (aktif === ilk || aktif === dialogRef.current)) {
      e.preventDefault();
      son.focus();
    } else if (!e.shiftKey && aktif === son) {
      e.preventDefault();
      ilk.focus();
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#') {
      scrollToTop();
    } else {
      scrollToSection(href.substring(1));
    }
  };

  const openLegalModal = (type: LegalTur) => {
    oncekiOdak.current = document.activeElement as HTMLElement | null;
    setLegalModalOpen(type);
  };

  return (
    <>
      <footer className="bg-white text-slate-600 py-12 border-t-2 border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
            {/* Logo and Description */}
            <div className="col-span-1 md:col-span-4">
              <div className="inline-flex flex-col w-fit">
                <img
                  src="/logoalt.png"
                  alt="Modelli Mühendislik"
                  className="h-20 w-auto mb-6 object-contain"
                  referrerPolicy="no-referrer"
                />

                {/* Sosyal Medya İkonları */}
                <div className="flex justify-between w-full gap-2">
                  <a href="https://wa.me/902329353405" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile yazın (yeni sekmede)" className="bg-slate-100 p-2.5 rounded-lg text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all shadow-sm hover:shadow-md flex-1 flex justify-center items-center">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </a>
                  <a href="https://www.linkedin.com/company/modelli-m%C3%BChendislik-otomasyon/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (yeni sekmede)" className="bg-slate-100 p-2.5 rounded-lg text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all shadow-sm hover:shadow-md flex-1 flex justify-center items-center">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href="https://www.instagram.com/modellimuhendislik/" target="_blank" rel="noopener noreferrer" aria-label="Instagram (yeni sekmede)" className="bg-slate-100 p-2.5 rounded-lg text-[#E1306C] hover:bg-gradient-to-tr hover:from-[#F56040] hover:to-[#833AB4] hover:text-white transition-all shadow-sm hover:shadow-md flex-1 flex justify-center items-center">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href="https://www.facebook.com/profile.php?id=61573371628194" target="_blank" rel="noopener noreferrer" aria-label="Facebook (yeni sekmede)" className="bg-slate-100 p-2.5 rounded-lg text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all shadow-sm hover:shadow-md flex-1 flex justify-center items-center">
                    <Facebook className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href="https://www.youtube.com/@modellim%C3%BChendislik" target="_blank" rel="noopener noreferrer" aria-label="YouTube (yeni sekmede)" className="bg-slate-100 p-2.5 rounded-lg text-[#FF0000] hover:bg-[#FF0000] hover:text-white transition-all shadow-sm hover:shadow-md flex-1 flex justify-center items-center">
                    <Youtube className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Hızlı Erişim */}
            <div className="col-span-1 md:col-span-2">
              <h4 className="text-slate-900 font-bold mb-4">Hızlı Erişim</h4>
              <ul className="space-y-2 text-sm font-medium">
                <li>
                  <a
                    href="#"
                    onClick={(e) => handleLinkClick(e, '#')}
                    className="text-slate-600 hover:text-brand-600 transition-colors cursor-pointer"
                  >
                    Ana Sayfa
                  </a>
                </li>
                <li>
                  <a
                    href="#kurumsal"
                    onClick={(e) => handleLinkClick(e, '#kurumsal')}
                    className="text-slate-600 hover:text-brand-600 transition-colors cursor-pointer"
                  >
                    Kurumsal
                  </a>
                </li>
                <li>
                  <a
                    href="#blog"
                    onClick={(e) => handleLinkClick(e, '#blog')}
                    className="text-slate-600 hover:text-brand-600 transition-colors cursor-pointer"
                  >
                    Hizmetlerimiz
                  </a>
                </li>
                <li>
                  <a
                    href="#benefits"
                    onClick={(e) => handleLinkClick(e, '#benefits')}
                    className="text-slate-600 hover:text-brand-600 transition-colors cursor-pointer"
                  >
                    Neden Biz?
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleLinkClick(e, '#contact')}
                    className="text-slate-600 hover:text-brand-600 transition-colors cursor-pointer"
                  >
                    İletişim
                  </a>
                </li>
              </ul>
            </div>

            {/* Projelerimiz: ayrı proje sayfaları olmadığı için bağlantı değil, metin */}
            <div className="col-span-1 md:col-span-2">
              <h4 className="text-slate-900 font-bold mb-4">Projelerimiz</h4>
              <ul className="space-y-2 text-sm font-medium">
                <li className="text-slate-600">Üretim Takip (MES)</li>
                <li className="text-slate-600">B2B Portallar</li>
                <li className="text-slate-600">CRM Entegrasyonları</li>
                <li className="text-slate-600">Mobil Uygulamalar</li>
              </ul>
            </div>

            {/* İletişim Bilgileri */}
            <div className="col-span-1 md:col-span-4">
              <h4 className="text-slate-900 font-bold mb-4">İletişim Bilgileri</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Modelli+Mühendislik+İzmir"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-slate-600 hover:text-brand-600 transition-colors group"
                  >
                    <MapPin className="h-5 w-5 text-brand-600 shrink-0 mt-0.5 group-hover:text-brand-500 transition-colors" aria-hidden="true" />
                    <span>Halkapınar Mah. 1348 Sok.<br/>No:5/227 Teknik Malzeme İş Merkezi<br/>Konak / İzmir</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+902329353405" className="flex items-center gap-3 text-slate-600 hover:text-brand-600 transition-colors group">
                    <Phone className="h-5 w-5 text-brand-600 shrink-0 group-hover:text-brand-500 transition-colors" aria-hidden="true" />
                    <span>+90(232)935 3405</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:bilgi@modelli.com.tr" className="flex items-center gap-3 text-slate-600 hover:text-brand-600 transition-colors group">
                    <Mail className="h-5 w-5 text-brand-600 shrink-0 group-hover:text-brand-500 transition-colors" aria-hidden="true" />
                    <span>bilgi@modelli.com.tr</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t-2 border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium">
            <p className="text-slate-700">&copy; {new Date().getFullYear()} Modelli Mühendislik. Tüm hakları saklıdır.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <button type="button" onClick={() => openLegalModal('privacy')} className="text-slate-600 hover:text-brand-600 transition-colors">Gizlilik Politikası</button>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <button type="button" onClick={() => openLegalModal('kvkk')} className="text-slate-600 hover:text-brand-600 transition-colors">KVKK Metni</button>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <button type="button" onClick={() => openLegalModal('terms')} className="text-slate-600 hover:text-brand-600 transition-colors">Kullanım Şartları</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      {legalModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setLegalModalOpen(null)} aria-hidden="true"></div>

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            tabIndex={-1}
            onKeyDown={handleDialogKeyDown}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden focus:outline-none"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="bg-brand-100 p-2 rounded-lg text-brand-600">
                  {legalModalOpen === 'privacy' || legalModalOpen === 'kvkk' ? <Shield className="h-6 w-6" aria-hidden="true" /> : <FileText className="h-6 w-6" aria-hidden="true" />}
                </div>
                <h3 id="legal-modal-title" className="text-xl font-bold text-slate-900">
                  {legalModalOpen === 'privacy' ? 'Gizlilik Politikası' : legalModalOpen === 'kvkk' ? 'KVKK Aydınlatma Metni' : 'Kullanım Şartları'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalModalOpen(null)}
                aria-label="Pencereyi kapat"
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full p-1 transition-colors"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto text-slate-600 text-sm leading-relaxed space-y-4">
              {legalModalOpen === 'privacy' ? (
                <>
                  <p><strong>Son Güncelleme:</strong> {YASAL_METIN_TARIHI}</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">1. Giriş</h4>
                  <p>Modelli Mühendislik ("Şirket") olarak, web sitemizi ziyaret eden kullanıcılarımızın gizliliğine saygı duyuyor ve verilerinizin güvenliğini önemsiyoruz. Bu Gizlilik Politikası, kişisel verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklamaktadır.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">2. Toplanan Veriler</h4>
                  <p>Web sitemiz üzerinden "Ücretsiz Analiz Formu" veya iletişim kanalları aracılığıyla bizimle paylaştığınız Ad, Soyad, Firma Adı, E-posta ve Telefon numarası gibi kişisel verileriniz, yalnızca size hizmet sunmak amacıyla toplanmaktadır.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">3. Verilerin Kullanımı</h4>
                  <p>Toplanan veriler şu amaçlarla kullanılır:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Talebinize istinaden size geri dönüş sağlamak,</li>
                    <li>Hizmetlerimiz hakkında bilgilendirme yapmak,</li>
                    <li>Müşteri memnuniyetini artırmak ve süreçleri yönetmek.</li>
                  </ul>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">4. Veri Güvenliği ve Paylaşımı</h4>
                  <p>Kişisel verileriniz, yasal zorunluluklar haricinde üçüncü şahıslarla paylaşılmamaktadır. Verileriniz, yetkisiz erişime karşı endüstri standardı güvenlik önlemleriyle korunmaktadır.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">5. Çerezler (Cookies)</h4>
                  <p>Sitemiz, kullanıcı deneyimini iyileştirmek için çerezler kullanabilir. Tarayıcı ayarlarınızdan çerez tercihlerinizi yönetebilirsiniz.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">6. İletişim</h4>
                  <p>Gizlilik politikamızla ilgili sorularınız için <a href="mailto:bilgi@modelli.com.tr" className="text-brand-600 hover:underline">bilgi@modelli.com.tr</a> adresinden bize ulaşabilirsiniz.</p>
                </>
              ) : legalModalOpen === 'kvkk' ? (
                <>
                  <p><strong>Son Güncelleme:</strong> {YASAL_METIN_TARIHI}</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">1. Veri Sorumlusunun Kimliği</h4>
                  <p>Modelli Mühendislik olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, kişisel verileriniz veri sorumlusu sıfatıyla tarafımızca işlenmektedir.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">2. Kişisel Verilerin İşlenme Amacı</h4>
                  <p>Toplanan kişisel verileriniz (Ad, Soyad, İletişim Bilgileri vb.), şirketimiz tarafından sunulan ürün ve hizmetlerden sizleri faydalandırmak, iletişim faaliyetlerini yürütmek ve müşteri ilişkileri yönetimi süreçlerini planlamak amacıyla işlenmektedir.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">3. İşlenen Kişisel Verilerin Kimlere ve Hangi Amaçla Aktarılabileceği</h4>
                  <p>Kişisel verileriniz, yasal olarak aktarılması gereken idari ve resmi makamlara, hukuki zorunluluklar nedeniyle ve kanunlarda öngörülen amaçlarla sınırlı olarak aktarılabilecektir. Bunun dışında üçüncü şahıslarla ticari amaçla paylaşılmamaktadır.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">4. Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi</h4>
                  <p>Kişisel verileriniz, web sitemizdeki formlar, e-posta iletişimleri ve telefon görüşmeleri aracılığıyla elektronik ve fiziki ortamlarda, KVKK'nın 5. ve 6. maddelerinde belirtilen hukuki sebeplere dayanılarak toplanmaktadır.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">5. İlgili Kişinin Hakları</h4>
                  <p>KVKK'nın 11. maddesi uyarınca veri sahipleri; kişisel verilerinin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme haklarına sahiptir.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">6. İletişim</h4>
                  <p>KVKK kapsamındaki haklarınızı kullanmak için <a href="mailto:bilgi@modelli.com.tr" className="text-brand-600 hover:underline">bilgi@modelli.com.tr</a> adresi üzerinden bizimle iletişime geçebilirsiniz.</p>
                </>
              ) : (
                <>
                  <p><strong>Son Güncelleme:</strong> {YASAL_METIN_TARIHI}</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">1. Kabul</h4>
                  <p>Modelli Mühendislik web sitesini ziyaret ederek, bu Kullanım Şartları'nı kabul etmiş sayılırsınız. Şartları kabul etmiyorsanız, lütfen siteyi kullanmayınız.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">2. Hizmetlerin Kapsamı</h4>
                  <p>Modelli Mühendislik, işletmelere yönelik dijital dönüşüm, yazılım ve otomasyon hizmetleri sunar. Sitede yer alan bilgiler bilgilendirme amaçlıdır ve Modelli Mühendislik, hizmet detaylarında haber vermeksizin değişiklik yapma hakkını saklı tutar.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">3. Fikri Mülkiyet</h4>
                  <p>Bu web sitesindeki tüm tasarımlar, metinler, grafikler, logolar ve yazılım kodları Modelli Mühendislik'e aittir. İzinsiz kopyalanması, çoğaltılması veya ticari amaçla kullanılması yasaktır.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">4. Sorumluluk Reddi</h4>
                  <p>Modelli Mühendislik, web sitesinin kesintisiz veya hatasız çalışacağını garanti etmez. Sitedeki bilgilerin doğruluğu konusunda azami özen gösterilse de, olası hatalardan veya eksikliklerden dolayı sorumluluk kabul edilmez.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">5. Üçüncü Taraf Bağlantılar</h4>
                  <p>Sitemiz, üçüncü taraf web sitelerine bağlantılar içerebilir. Bu sitelerin içeriğinden veya gizlilik uygulamalarından Modelli Mühendislik sorumlu değildir.</p>

                  <h4 className="text-lg font-bold text-slate-900 mt-4">6. Değişiklikler</h4>
                  <p>Modelli Mühendislik, bu kullanım şartlarını dilediği zaman güncelleme hakkını saklı tutar. Değişiklikler sitede yayınlandığı andan itibaren geçerli olur.</p>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModalOpen(null)}
                className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium text-sm"
              >
                Anladım, Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AltMenu;
