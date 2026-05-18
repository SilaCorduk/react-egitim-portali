import React from 'react';
import { Link } from 'react-router-dom';

const DongulerSayfasi = () => {
  // Örnek bir liste verisi
  const diller = ["JavaScript", "Python", "C#", "React", "TypeScript"];

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
      minHeight: '100vh',
      paddingBottom: '100px',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      
      {/* YANLARDAKİ GÖRSELLER */}
      <img src="/props.jpg" alt="Dekor Sol" style={{ position: 'fixed', left: '-150px', top: '50%', transform: 'translateY(-50%)', width: '850px', opacity: '0.9', borderRadius: '60px', zIndex: 0 }} />
      <img src="/props2.jpg" alt="Dekor Sağ" style={{ position: 'fixed', right: '-150px', top: '50%', transform: 'translateY(-50%)', width: '850px', opacity: '0.9', borderRadius: '60px', zIndex: 0 }} />

      <nav style={{ padding: '30px 5%', backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(15px)', position: 'sticky', top: 0, zIndex: 1000 }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#00d8ff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '15px', fontSize: '24px' }}>
          <span>🏠</span> Ana Sayfaya Dön
        </Link>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '60px auto', padding: '0 40px', position: 'relative', zIndex: 1 }}>
        
        {/* BAŞLIK KARTI */}
        <div style={{ backgroundColor: '#fff', padding: '80px', borderRadius: '60px', boxShadow: '0 30px 80px rgba(0,0,0,0.15)', textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '84px', color: '#333', marginBottom: '30px' }}>🔄 Döngüler (Map)</h1>
          <p style={{ fontSize: '32px', color: '#666', lineHeight: '1.8' }}>Veri listelerini bileşenlere dönüştürmenin en kolay yolu.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', marginBottom: '60px' }}>
          {/* TEKNİK BİLGİ KARTLARI */}
          <div style={{ backgroundColor: '#fff', padding: '50px', borderRadius: '50px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', borderTop: '15px solid #00d8ff' }}>
            <h3 style={{ color: '#333', fontSize: '38px', marginBottom: '25px' }}>📌 .map() Nedir?</h3>
            <p style={{ fontSize: '22px', color: '#666', lineHeight: '1.8' }}>
              React'te listeleri ekrana basmak için JavaScript'in <strong>.map()</strong> fonksiyonunu kullanırız. Bu fonksiyon, dizideki her bir eleman için bir bileşen oluşturur.
            </p>
          </div>

          <div style={{ backgroundColor: '#fff', padding: '50px', borderRadius: '50px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#333', fontSize: '38px', marginBottom: '30px', borderBottom: '4px solid #00d8ff', paddingBottom: '15px' }}>🔑 Key Prop Neden Önemli?</h3>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '22px', color: '#555', lineHeight: '2' }}>
              <li><strong>⚡ Performans:</strong> React, listenin hangi elemanının değiştiğini "key" sayesinde anlar.</li>
              <li><strong>🆔 Benzersizlik:</strong> Her elemanın mutlaka kendine has bir ID'si veya key değeri olmalıdır.</li>
            </ul>
          </div>
        </div>

        {/* UYGULAMALI ÖRNEK ALANI */}
        <div style={{ backgroundColor: '#333', padding: '60px', borderRadius: '50px', color: '#fff', marginBottom: '60px' }}>
          <h2 style={{ color: '#00d8ff', fontSize: '36px', marginBottom: '30px' }}>💻 Canlı Map Uygulaması</h2>
          <p style={{ fontSize: '22px', marginBottom: '30px' }}>Aşağıdaki liste bir diziden <code>.map()</code> ile türetilmiştir:</p>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {diller.map((dil, index) => (
              <div key={index} style={{ backgroundColor: '#00d8ff', color: '#fff', padding: '15px 30px', borderRadius: '15px', fontSize: '20px', fontWeight: 'bold' }}>
                {dil}
              </div>
            ))}
          </div>
        </div>
        {/* İNTERAKTİF MAP AKTİVİTESİ */}
<div style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '50px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', textAlign: 'center' }}>
  <h2 style={{ fontSize: '42px', color: '#333', marginBottom: '30px' }}>🎯 Kendi Listeni Oluştur!</h2>
  <p style={{ fontSize: '20px', color: '#666', marginBottom: '30px' }}>Aşağıdaki kutuya bir teknoloji yaz ve listeye nasıl <strong>.map()</strong> edildiğini gör.</p>
  
  <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
    <input 
      type="text" 
      id="techInput"
      placeholder="Örn: Vue.js" 
      style={{ padding: '20px', fontSize: '20px', borderRadius: '15px', border: '2px solid #00d8ff', width: '300px' }} 
    />
    <button 
      onClick={() => {
        const input = document.getElementById('techInput') as HTMLInputElement;
        if(input.value) {
           alert(`${input.value} listeye başarıyla map edildi! ✅`);
           input.value = "";
        }
      }}
      style={{ backgroundColor: '#00d8ff', color: '#fff', border: 'none', padding: '20px 40px', borderRadius: '15px', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer' }}
    >
      Listeye Ekle
    </button>
  </div>
</div>

      </main>

      <footer style={{ textAlign: 'center', marginTop: '100px', color: '#777', fontSize: '20px' }}>
        © 2026 Samsun Üniversitesi Software Engineering 
      </footer>
    </div>
  );
};

export default DongulerSayfasi;