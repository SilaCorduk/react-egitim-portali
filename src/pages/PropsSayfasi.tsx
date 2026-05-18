import React from 'react';
import { Link } from 'react-router-dom';

const PropsSayfasi = () => {
  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
      minHeight: '100vh',
      paddingBottom: '100px', // Alt boşluk büyütüldü
      position: 'relative',
      overflowX: 'hidden'
    }}>
      
      {/* YANLARDAKİ  GÖRSELLER - Sabitlik için zIndex ve konumlar güçlendirildi */}
      <img src="/props.jpg" alt="Dekor Sol" style={{ position: 'fixed', left: '-150px', top: '50%', transform: 'translateY(-50%)', width: '850px', opacity: '0.9', borderRadius: '60px', zIndex: 0 }} />
      <img src="/props2.jpg" alt="Dekor Sağ" style={{ position: 'fixed', right: '-150px', top: '50%', transform: 'translateY(-50%)', width: '850px', opacity: '0.9', borderRadius: '60px', zIndex: 0 }} />

      {/* ÜST NAVİGASYON */}
      <nav style={{ padding: '30px 5%', backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(15px)', position: 'sticky', top: 0, zIndex: 1000 }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#00d8ff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '15px', fontSize: '24px' }}>
          <span>🏠</span> Ana Sayfaya Dön
        </Link>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '60px auto', padding: '0 40px', position: 'relative', zIndex: 1 }}>
        


        {/* BAŞLIK KARTI */}
        <div style={{ backgroundColor: '#fff', padding: '80px', borderRadius: '60px', boxShadow: '0 30px 80px rgba(0,0,0,0.15)', textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '84px', color: '#333', marginBottom: '30px' }}>💎 Props Nedir?</h1>
          <p style={{ fontSize: '32px', color: '#666', lineHeight: '1.8' }}>Bileşenler arası veri transferinin en akıllı yolu.</p>
        </div>




        {/* BİLGİ ALANI  */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', marginBottom: '60px' }}>
          
          {/* SOL KUTU: NELER GÖNDEREBİLİRİZ? */}
          <div style={{ backgroundColor: '#fff', padding: '50px', borderRadius: '50px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderTop: '15px solid #00d8ff' }}>
            <h3 style={{ color: '#333', fontSize: '38px', marginBottom: '25px', textAlign: 'center' }}>📦 Neler Gönderebiliriz?</h3>
            <p style={{ fontSize: '22px', color: '#666', textAlign: 'center', marginBottom: '30px' }}>Props her türlü JavaScript verisini taşıyabilir:</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '20px', fontSize: '18px' }}><strong>✨ String:</strong> "Merhaba"</div>
              <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '20px', fontSize: '18px' }}><strong>🔢 Number:</strong> 2026</div>
              <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '20px', fontSize: '18px' }}><strong>✅ Boolean:</strong> true</div>
              <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '20px', fontSize: '18px' }}><strong>📦 Array:</strong> [1, 2, 3]</div>
              <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '20px', fontSize: '18px' }}><strong>💎 Object:</strong> {'{ id: 1 }'}</div>
              <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '20px', fontSize: '18px' }}><strong>⚙️ Function:</strong> onTikla()</div>
            </div>
          </div>

          {/* SAĞ KUTU: NEDEN PROPS KULLANIRIZ? */}
          <div style={{ backgroundColor: '#fff', padding: '50px', borderRadius: '50px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ color: '#333', fontSize: '38px', marginBottom: '30px', borderBottom: '4px solid #00d8ff', paddingBottom: '15px' }}>🚀 Neden Props Kullanırız?</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '22px', color: '#555', lineHeight: '2' }}>
              <li style={{ marginBottom: '25px' }}><strong>🔄 Tekrar Kullanılabilirlik:</strong> Aynı bileşeni farklı verilerle kullanabiliriz.</li>
              <li style={{ marginBottom: '25px' }}><strong>📡 Tek Yönlü Veri Akışı:</strong> Veriler Parent'tan Child'a akar.</li>
              <li><strong>🧩 Dinamik Yapı:</strong> Bileşenleri anlık güncelleriz.</li>
            </ul>
          </div>
        </div>

        {/* ALT İÇERİK KARTLARI TEMEL MANTIK */}
        <div style={{ display: 'grid', gap: '50px' }}>
          <section style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '50px', borderLeft: '20px solid #00d8ff' }}>
            <h2 style={{ color: '#00d8ff', fontSize: '36px', marginBottom: '20px' }}>📍 Temel Mantık</h2>
            <p style={{ fontSize: '24px', color: '#444', lineHeight: '2' }}>
              Props (Properties), bir üst bileşenden alt bileşene veri aktarmak için kullanılır. 
              Tıpkı bir fonksiyonun parametre alması gibi, React bileşenleri de dışarıdan verileri "props" olarak kabul eder.
            </p>
          </section>



        {/* SİYAH KOD ÖRNEĞİ */}
          <section style={{ backgroundColor: '#333', padding: '60px', borderRadius: '50px', color: '#fff' }}>
            <h2 style={{ color: '#00d8ff', marginBottom: '30px', fontSize: '36px' }}>💻 Kod Örneği</h2>
            <div style={{ backgroundColor: '#222', padding: '40px', borderRadius: '25px', fontFamily: 'monospace', fontSize: '22px', color: '#a6e22e', overflowX: 'auto' }}>
              <p style={{ margin: 0 }}>{"// Parent: <Kart baslik='React' />"}</p>
              <p style={{ margin: '15px 0 0 0' }}>{"function Kart(props) {"}</p>
              <p style={{ margin: 0, paddingLeft: '30px' }}>{"return <h1>{props.baslik}</h1>;"}</p>
              <p style={{ margin: 0 }}>{"}"}</p>
            </div>
          </section>



            {/* ALTIN KURAL EN ALT */}
          <section style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '50px', borderLeft: '20px solid #ff4757' }}>
            <h2 style={{ color: '#ff4757', fontSize: '36px', marginBottom: '20px' }}>⚠️ Altın Kural: Değiştirilemez!</h2>
            <p style={{ fontSize: '24px', color: '#444', lineHeight: '2' }}>
              Props asla çocuk bileşen içinde değiştirilemez (**Read-Only**). 
              Veriyi sadece "okuyabiliriz". Eğer verinin değişmesini istiyorsak "State" kullanmamız gerekir.
            </p>
          </section>
        </div>
      </main>

      <footer style={{ textAlign: 'center', marginTop: '100px', color: '#777', fontSize: '20px' }}>
        © 2026 Samsun Üniversitesi Software Engineering 
      </footer>
    </div>
  );
};

export default PropsSayfasi;