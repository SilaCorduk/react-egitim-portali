import React from 'react';
import { Link } from 'react-router-dom';

const RenderSayfasi = () => {
  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      background: '#f0f4f8', 
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      position: 'relative',
      overflowX: 'hidden',
      padding: '40px 0'
    }}>
      
      {/* SOLDAKİ  DİKEY GÖRSEL */}
      <div style={{
        position: 'fixed',
        left: '20px',
        top: '40px',
        bottom: '40px',
        width: '700px', 
        borderRadius: '80px',
        overflow: 'hidden',
        boxShadow: '0 30px 60px rgba(0,0,0,0.2)',
        zIndex: 1
      }}>
        <img 
          src="/props.jpg" 
          alt="Eğitim Görsel Sol" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>


      {/* SAĞDAKİ  DİKEY GÖRSEL */}
      <div style={{
        position: 'fixed',
        right: '20px',
        top: '40px',
        bottom: '40px',
        width: '700px', 
        borderRadius: '80px',
        overflow: 'hidden',
        boxShadow: '0 30px 60px rgba(0,0,0,0.2)',
        zIndex: 1
      }}>
        <img 
          src="/props2.jpg" 
          alt="Eğitim Görsel Sağ" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>



      {/* NAVİGASYON */}
      <div style={{ width: '1100px', position: 'relative', zIndex: 2 }}>
        
        <div style={{ marginBottom: '30px' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#00d8ff', fontWeight: 'bold', fontSize: '28px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            🏠 Ana Sayfaya Dön
          </Link>
        </div>


        {/* BAŞLIK KARTI 1.BÖLÜM */}
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '80px 40px', 
          borderRadius: '60px', 
          boxShadow: '0 25px 60px rgba(0,0,0,0.1)', 
          textAlign: 'center', 
          marginBottom: '50px'
        }}>
          <div style={{ fontSize: '100px', marginBottom: '20px' }}>🌗</div>
          <h1 style={{ fontSize: '80px', color: '#333', margin: '0 0 20px 0', fontWeight: '900' }}>Koşullu Render</h1>
          <p style={{ fontSize: '32px', color: '#666', fontWeight: '500' }}>Mantıksal Kararlarla Dinamik Arayüz Yönetimi</p>
        </div>




        {/* KONU ANLATIMI: NEDİR? 2.BÖLÜM  */}
        <div style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '55px', marginBottom: '40px', boxShadow: '0 15px 40px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '48px', color: '#6a11cb', marginBottom: '25px' }}>📌 Koşullu Render Nedir?</h2>
          <p style={{ fontSize: '24px', lineHeight: '1.8', color: '#444' }}>
            React'te <strong>Koşullu Render (Conditional Rendering)</strong>, JavaScript'teki koşul yapılarını kullanarak arayüzün (UI) o anki duruma göre farklı bileşenler göstermesini sağlar. Tıpkı gerçek hayattaki kararlarımız gibi; eğer kullanıcı giriş yapmışsa "Profil" sayfasını, yapmamışsa "Giriş" formunu gösteririz.
          </p>
        </div>




        {/* 3.BÖLÜM SOL */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '40px' }}>
          
          <div style={{ backgroundColor: '#fff', padding: '50px', borderRadius: '50px', borderTop: '15px solid #2ecc71', boxShadow: '0 15px 35px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '36px', marginBottom: '20px' }}>✨ Ternary (Üçlü) Operatör</h3>
            <p style={{ fontSize: '22px', lineHeight: '1.6', color: '#555' }}>
              <code>koşul ? doğruysa : yanlışsa</code> <br /><br />
              En sık kullanılan yöntemdir. Bir şeye bakıp iki farklı sonuçtan birini render etmek istediğimizde kullanırız.
            </p>
          </div>


          {/* 3.BÖLÜM SAĞ */}

          <div style={{ backgroundColor: '#fff', padding: '50px', borderRadius: '50px', borderTop: '15px solid #00d8ff', boxShadow: '0 15px 35px rgba(0,0,0,0.05)' }}>
            <h3 style={{ fontSize: '36px', marginBottom: '20px' }}>🚀 Mantıksal && Operatörü</h3>
            <p style={{ fontSize: '22px', lineHeight: '1.6', color: '#555' }}>
              <code>koşul && bileşen</code> <br /><br />
              Sadece koşul <strong>doğru (true)</strong> olduğunda bir şey göstermek istiyorsak, "else" kısmına ihtiyaç duymadan bu kısa yolu kullanırız.
            </p>
          </div>
        </div>


        {/* GERÇEK DÜNYA ÖRNEĞİ (KOD) */}
        <div style={{ backgroundColor: '#2d3436', padding: '60px', borderRadius: '60px', color: '#fff', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '42px', color: '#00d8ff', marginBottom: '30px' }}>💻 Pratik Kod Örneği</h2>
          <div style={{ backgroundColor: '#000', padding: '40px', borderRadius: '30px', border: '2px solid #444', overflowX: 'auto' }}>
            <pre style={{ fontSize: '22px', color: '#2ecc71', fontFamily: 'monospace', lineHeight: '1.5' }}>
{`function HoşgeldinPaneli({ girişYapıldı mı }) {
  return (
    <div>
      {girişYapıldı mı ? (
        <h1>Hoş geldin Sıla! 👋</h1>
      ) : (
        <h1>Lütfen giriş yapın. 🔒</h1>
      )}
    </div>
  );
}`}
            </pre>
          </div>
          <p style={{ marginTop: '25px', fontSize: '22px', fontStyle: 'italic', color: '#aaa' }}>
            Not: React, state değiştiği anda bu koşulu tekrar kontrol eder ve ekranı saniyeler içinde günceller.
          </p>
        </div>

        

        {/* FOOTER - RUBRİK GEREĞİ */}
        <footer style={{ 
          backgroundColor: '#fff', 
          padding: '40px', 
          borderRadius: '50px', 
          textAlign: 'center', 
          boxShadow: '0 -10px 30px rgba(0,0,0,0.05)' 
        }}>
          <p style={{ fontSize: '22px', color: '#333', fontWeight: 'bold' }}>
            © 2026 - Samsun Üniversitesi Software Engineering
          </p>
          <div style={{ marginTop: '30px' }}>
            <Link to="/render-lab" style={{ 
              backgroundColor: '#6a11cb', color: '#fff', padding: '25px 60px', borderRadius: '30px', textDecoration: 'none', fontSize: '28px', fontWeight: 'bold'
            }}>
              Şimdi Uygula 🚀
            </Link>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default RenderSayfasi;