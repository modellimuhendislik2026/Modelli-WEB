import React, { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const SUBMIT_COOLDOWN_MS = 30000;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    interest: ''
  });
  
  const [honeypot, setHoneypot] = useState('');
  const lastSubmitAt = useRef(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [kvkkOnay, setKvkkOnay] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Tuzak alanı doluysa bot sayılır: sessizce başarılı göster, gönderme
    if (honeypot) {
      setSubmitStatus('success');
      return;
    }
    // İstemci tarafı bekleme süresi
    if (Date.now() - lastSubmitAt.current < SUBMIT_COOLDOWN_MS) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
      return;
    }
    // Kimlikler yoksa gönderme; hata kutusu e-posta adresini gösterir
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Alıcı adresi EmailJS panelindeki şablonda sabittir; istemciden gönderilmez.
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        company: formData.company,
        interest: formData.interest || 'Belirtilmedi',
        message: formData.message,
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      lastSubmitAt.current = Date.now();

      setSubmitStatus('success');
      
      // Formu temizle
      setFormData({ name: '', email: '', phone: '', company: '', message: '', interest: '' });
      setKvkkOnay(false);
      
      // 5 saniye sonra success mesajını kaldır
      setTimeout(() => setSubmitStatus('idle'), 5000);
      
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      
      // 5 saniye sonra error mesajını kaldır
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold mb-4">
              <MessageSquare className="h-3 w-3" />
              BİZE ULAŞIN
            </div>
            <h3 id="contact-heading" className="text-4xl font-display font-bold text-slate-900 mb-6">
              Dijital Dönüşüm Yolculuğunuzu Başlatalım
            </h3>
            <p className="text-slate-600 mb-10 leading-relaxed text-lg">
              İşletmenizin ihtiyaçlarını analiz etmek ve size en uygun otomasyon çözümünü sunmak için hazırız. 
              Aşağıdaki formu doldurun, uzman ekibimiz sizi arasın.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-5 p-4 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-brand-200 transition-colors">
                <div className="bg-brand-50 p-4 rounded-full text-brand-600">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Bizi Arayın</h4>
                  <a href="tel:+902329353405" className="text-slate-600 hover:text-brand-600 transition-colors">(0232) 935 34 05</a>
                </div>
              </div>
              
              <div className="flex items-center gap-5 p-4 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-brand-200 transition-colors">
                <div className="bg-brand-50 p-4 rounded-full text-brand-600">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">E-posta Gönderin</h4>
                  <a href="mailto:bilgi@modelli.com.tr" className="text-slate-600 hover:text-brand-600 transition-colors">bilgi@modelli.com.tr</a>
                </div>
              </div>

              <div className="flex items-center gap-5 p-4 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-brand-200 transition-colors">
                <div className="bg-brand-50 p-4 rounded-full text-brand-600">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Bize Gelin</h4>
                  <p className="text-slate-600">Halkapınar, 1348. Sk. No:5 D:227, 35170 Konak/İzmir</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 md:p-10 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 rounded-bl-full -mr-4 -mt-4"></div>
            
            <h4 className="text-2xl font-bold text-slate-900 mb-8 relative z-10">Ücretsiz Analiz Formu</h4>
            <form onSubmit={handleSubmit} className="space-y-5 relative z-10" aria-label="İletişim Formu">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700">Ad Soyad</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                    placeholder="Adınız Soyadınız"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="company" className="text-sm font-semibold text-slate-700">Firma Adı</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    maxLength={150}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                    placeholder="Şirketiniz"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-700">E-posta</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    maxLength={254}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                    placeholder="ornek@sirket.com"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Telefon</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    maxLength={20}
                    pattern="[0-9+()\s\-]{7,20}"
                    title="Geçerli bir telefon numarası girin (yalnız rakam, +, parantez, boşluk ve tire)"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                    placeholder="0555 555 55 55"
                  />
                </div>
              </div>
              
              <div className="space-y-1">
                  <label htmlFor="interest" className="text-sm font-semibold text-slate-700">İlgilendiğiniz Konu</label>
                  <div className="relative">
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Lütfen seçiniz</option>
                      <option value="excel">Excel'den Kurtulma / Dijitalleştirme</option>
                      <option value="automation">Süreç Otomasyonu (RPA)</option>
                      <option value="custom">Özel Web Yazılımı</option>
                      <option value="consulting">Dijital Danışmanlık</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

              <div className="space-y-1">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">Mesajınız</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  maxLength={2000}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all resize-none placeholder:text-slate-400"
                  placeholder="Mevcut sürecinizden ve yaşadığınız sorunlardan kısaca bahsedin..."
                ></textarea>
              </div>

              {/* KVKK açık rıza / aydınlatma onayı (zorunlu). Metin hukuk görüşüyle onaylanmalı. */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="kvkk-onay"
                  name="kvkkOnay"
                  checked={kvkkOnay}
                  onChange={(e) => setKvkkOnay(e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <label htmlFor="kvkk-onay" className="text-sm text-slate-600">
                  Form bilgilerimin talebime yanıt vermek amacıyla işlenmesini ve e-posta hizmeti aracılığıyla iletilmesini, KVKK Aydınlatma Metni'ni okuduğumu kabul ediyorum.
                </label>
              </div>

              {/* Tuzak alanı (spam botları için): görünmez, odaklanmaz */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Web sitesi</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Success Message */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-800 text-center">
                  <strong>✓ Başarılı!</strong> Mesajınız gönderildi. En kısa sürede size dönüş yapacağız.
                </div>
              )}

              {/* Error Message */}
              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-center">
                  <strong>✗ Hata!</strong> Mesaj gönderilemedi. Lütfen <a href="mailto:bilgi@modelli.com.tr" className="underline">bilgi@modelli.com.tr</a> adresine e-posta gönderin.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full group flex items-center justify-center gap-2 bg-[#3366FF] hover:bg-[#2952CC] text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-[#3366FF]/30 hover:shadow-[#3366FF]/50 hover:-translate-y-1 ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Gönderiliyor...
                  </>
                ) : (
                  <>
                    Gönder
                    <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;