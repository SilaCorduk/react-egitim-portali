import { useState } from 'react'
import AktiviteKart from '../components/AktiviteKart.tsx'
import KonuIcerik from '../components/KonuIcerik'
import { Link } from 'react-router-dom';

function AnaSayfa() {
  const [seciliKonu, setSeciliKonu] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: 'linear-gradient(180deg, #ffffff 0%, #eef2f3 100%)', minHeight: '100vh', margin: 0, padding: 0 }}>
      
      {/* MESH GRADIENT BULUTLARI */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, overflow: 'hidden', background: '#f4f7f6' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '600px', height: '600px', background: 'rgba(0, 216, 255, 0.15)', borderRadius: '50%', filter: 'blur(120px)' }} />
        <div style={{ position: 'absolute', bottom: '5%', right: '-10%', width: '700px', height: '700px', background: 'rgba(106, 17, 203, 0.1)', borderRadius: '50%', filter: 'blur(150px)' }} />
      </div>

      <header style={{ padding: '20px', backgroundColor: '#fff', textAlign: 'center' }}>
        <h1 style={{ margin: 0, color: '#333' }}>React Eğitim Sayfam</h1>
      </header>

      
      {/* NAVİGASYON - TÜM BUTONLAR */}
      <nav style={{ 
        backgroundColor: '#fff', 
        padding: '40px 5%', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        borderBottom: '6px solid #00d8ff', 
        position: 'sticky', 
        top: 0, 
        zIndex: 100,
        boxShadow: '0 8px 30px rgba(0,0,0,0.1)' 
      }}>
        <div style={{ display: 'flex', gap: '35px' }}>
          {[
            { isim: 'React', yol: '/react-nedir' },
            { isim: 'Props', yol: '/props' },
            { isim: 'Döngüler (Map)', yol: '/dongu' },
            { isim: 'Koşullu Render', yol: '/render' }
          ].map((item) => (
            <Link 
              key={item.yol}
              to={item.yol} 
              style={{ 
                textDecoration: 'none', 
                // Hepsi aynı açık lacivert tonda başlıyor
                backgroundColor: '#5b84b1', 
                color: '#fff', 
                fontWeight: '900', 
                fontSize: '26px',
                padding: '22px 50px',
                borderRadius: '25px',
                transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                display: 'inline-block',
                border: 'none',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
              }}
              onMouseEnter={(e) => {
                // Üzerine geldiğinde butonun koyu lacivert olması için yaptım
                e.currentTarget.style.backgroundColor = '#1e293b'; 
                e.currentTarget.style.transform = 'scale(1.1) translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(30, 41, 59, 0.4)';
              }}
              onMouseLeave={(e) => {
                // Mouse çekilince hepsi yine aynı açık tona döner
                e.currentTarget.style.backgroundColor = '#5b84b1';
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
              }}
            >
              {item.isim}
            </Link>
          ))}
        </div>

        {/* AKTİVİTELER - SAĞDAKİ  BUTON */}
        <a href="#aktiviteler" style={{ 
          textDecoration: 'none', 
          backgroundColor: '#0f172a', 
          color: '#fff', 
          padding: '25px 60px', 
          borderRadius: '50px', 
          fontWeight: 'bold', 
          fontSize: '28px',
          boxShadow: '0 15px 30px rgba(15, 23, 42, 0.4)',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#1e293b';
            e.currentTarget.style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#0f172a';
            e.currentTarget.style.transform = 'scale(1)';
        }}
        >
          Aktiviteler 🎯
        </a>
      </nav>
      <main style={{ width: '100%' }}>
        
        {/* HERO SECTION */}
        <div style={{ position: 'relative', width: '100%', height: '550px', overflow: 'hidden' }}>
          <img src="/react-resim.jpg" alt="React" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', top: '50%', right: '8%', transform: 'translateY(-50%)', color: '#fff', textShadow: '3px 3px 15px rgba(0,0,0,0.9)', textAlign: 'right' }}>
            <h1 style={{ fontSize: '130px', margin: 0, lineHeight: '0.9' }}>REACT</h1>
            <h2 style={{ fontSize: '90px', margin: 0 }}>NEDİR?</h2>
          </div>
        </div>

        {/* REACT NEDİR GİRİŞ KARTI - LACİVERT TASARIM */}
        <Link to="/react-nedir" style={{ textDecoration: 'none', display: 'block', width: '90%', margin: '40px auto' }}>
          <div style={{ 
            backgroundColor: '#1e375a', 
            padding: '60px 40px', 
            borderRadius: '40px', 
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            cursor: 'pointer',
            border: '2px solid #00d8ff'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)';
            e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.3)';
          }}
          >
            <h2 style={{ fontSize: '48px', color: '#fff', marginBottom: '20px', fontWeight: '900' }}>
              React Dünyasına Hoş Geldin! 👋
            </h2>
            <p style={{ fontSize: '24px', color: '#00d8ff', fontWeight: 'bold' }}>
              React'i temelinden öğrenmek ve büyüleyici dünyasını keşfetmek için tıkla 🚀
            </p>
          </div>
        </Link>
              
        <KonuIcerik seciliKonu={seciliKonu} />

        {/* AKTİVİTELER BÖLÜMÜ */}
        <div id="aktiviteler" style={{ 
          position: 'relative', padding: '120px 0', textAlign: 'center',
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/aktiviteler.jpg')`, 
          backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed'
        }}>
          <h2 style={{ fontSize: '56px', color: '#fff', marginBottom: '80px', textShadow: '2px 2px 10px rgba(0,0,0,0.5)' }}>
            🎯 Öğrenme Aktiviteleri
          </h2>

          <div style={{ display: 'flex', gap: '50px', justifyContent: 'center', flexWrap: 'wrap', padding: '0 5%' }}>
            
            <AktiviteKart 
              baslik="1. Props Ustası" 
              aciklama="Bileşenler arası veri taşımayı uygulamalı öğren." 
              butonMetni="Lab'a Gir 💎" 
              onTikla={() => window.location.href = "/props-lab"} 
            />
            
            <AktiviteKart 
              baslik="2. Map Sihirbazı" 
              aciklama="Sadece uygulama! Dizileri saniyeler içinde listeye dönüştür." 
              butonMetni="Lab'a Gir 🧪" 
              onTikla={() => window.location.href = "/map-lab"} 
            />
            
            <AktiviteKart 
                baslik="3. Render Dedektifi" 
                aciklama="Koşullara göre UI değiştirmeyi anında deneyimle." 
                butonMetni="Lab'a Gir 🌗" 
                onTikla={() => window.location.href = "/render-lab"} 
            />

            <AktiviteKart 
                baslik="4. State Mimarı" 
                aciklama="React'in kalbi olan State ve Input yönetimini keşfet." 
                butonMetni="Lab'a Gir ⚡" 
                onTikla={() => window.location.href = "/react-aktivite"} 
            />

          </div>
        </div>
      </main>

      {/* GÜNCELLENMİŞ ALT FOOTER */}
      <footer style={{ 
        textAlign: 'center', 
        padding: '50px 20px', 
        backgroundColor: '#fff', 
        color: '#2d3436', 
        borderTop: '1px solid #eee',
        marginTop: '20px'
      }}>
        <p style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 8px 0', letterSpacing: '1px' }}>
          © 2026 | SAMSUN ÜNİVERSİTESİ
        </p>
        <p style={{ fontSize: '16px', color: '#999', textTransform: 'uppercase', letterSpacing: '2px' }}>
          Software Engineering Project
        </p>
      </footer>
    </div>
  );
}

export default AnaSayfa;