import React from 'react';
import { BookOpen, Clock } from 'lucide-react';

interface BlogPost {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    title: "Excel'den Nasıl Kurtulunur? 5 Adımda Dijital Dönüşüm",
    excerpt: "Excel dosyaları arasında kaybolmaktan bıktınız mı? İşte manuel süreçlerinizi dijitalleştirmenin pratik yol haritası.",
    category: "Dijital Dönüşüm",
    readTime: "5 dk",
    slug: "excelden-kurtulma-rehberi"
  },
  {
    title: "MES Nedir? Üretim Yönetim Sistemi Rehberi",
    excerpt: "Manufacturing Execution System (MES) nedir, ne işe yarar ve işletmenize nasıl değer katar? Detaylı rehber.",
    category: "Üretim",
    readTime: "8 dk",
    slug: "mes-nedir-uretim-yonetim-sistemi"
  },
  {
    title: "Süreç Otomasyonu ile Maliyetleri %40 Düşürün",
    excerpt: "RPA ve süreç otomasyonu ile tekrarlayan işleri robotlara bırakın, ekibiniz stratejik işlere odaklansın.",
    category: "Otomasyon",
    readTime: "6 dk",
    slug: "surec-otomasyonu-maliyet-azaltma"
  }
];

const BlogPreview: React.FC = () => {
  return (
    <section id="blog" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold mb-4">
            <BookOpen className="h-3 w-3" />
            KAYNAK MERKEZİ
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Dijital Dönüşüm Rehberleri
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            İşletmenizi dijitalleştirmenize yardımcı olacak pratik rehberler ve içgörüler
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-brand-300 transition-all group"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-slate-500 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Blog Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "Modelli Mühendislik Dijital Dönüşüm Blog",
            "description": "Dijital dönüşüm, otomasyon ve üretim yönetimi hakkında rehberler",
            "url": "https://www.modelli.com.tr/#blog",
            "publisher": {
              "@type": "Organization",
              "name": "Modelli Mühendislik"
            },
            "blogPost": blogPosts.map(post => ({
              "@type": "BlogPosting",
              "headline": post.title,
              "description": post.excerpt,
              "articleSection": post.category,
              "url": `https://www.modelli.com.tr/blog/${post.slug}`
            }))
          })
        }}
      />
    </section>
  );
};

export default BlogPreview;
