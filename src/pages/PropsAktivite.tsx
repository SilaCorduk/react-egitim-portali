import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// SAĞ BİLEŞEN (CHILD)
const RenkliKart = ({ isim, renk }: { isim: string, renk: string }) => {
  return (
    <div style={{ 
      backgroundColor: renk || '#38bdf8', 
      padding: '80px', 
      borderRadius: '50px', 
      marginTop: '50px',
      color: '#fff',
      fontSize: '48px',
      fontWeight: 'bold',
      textAlign: 'center',
      boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
      transition: 'all 0.3s ease',
      lineHeight: '1.5'
    }}>
      Merhaba {isim || "Yazılımcı"}! 👋 <br />
      <span style={{ fontSize: '28px', opacity: 0.9 }}>Bu dev kart sana Props ile geldi.</span>
    </div>
  );
};

const PropsAktivite = () => {
  const [isim, setIsim] = useState("");
  const [renk, setRenk] = useState("#38bdf8");
  
  // SINAV İÇİN STATE'LER
  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const checkAnswer = () => {
    if (userAnswer.trim().toLowerCase() === "props") {
      setResult("correct");
    } else {
      setResult("wrong");
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0f172a', 
      color: '#fff', 
      padding: '80px', 
      fontFamily: 'Arial' 
    }}>
      <Link to="/" style={{ color: '#38bdf8', textDecoration: 'none', fontSize: '28px' }}>← Labdan Çık</Link>
      
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '100px', color: '#38bdf8', marginBottom: '20px' }}>💎 Props Ustası Labı</h1>
        <p style={{ fontSize: '36px', color: '#94a3b8' }}>Veri akışını canlı olarak simüle et.</p>
      </div>



      {/* ÜST KISIM: CANLI UYGULAMA */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', maxWidth: '1800px', margin: '0 auto 100px auto' }}>
        <div style={{ backgroundColor: '#1e292b', padding: '70px', borderRadius: '50px', border: '1px solid #334155' }}>
          <h2 style={{ fontSize: '50px', color: '#38bdf8', marginBottom: '40px' }}>⚙️ Parent (Üst) Paneli</h2>
          <label style={{ display: 'block', fontSize: '30px', marginBottom: '20px' }}>İsim Değişkeni:</label>
          <input 
            type="text" 
            placeholder="İsim yazar mısın..."
            onChange={(e) => setIsim(e.target.value)}
            style={{ width: '100%', padding: '30px', fontSize: '28px', borderRadius: '25px', border: 'none', marginBottom: '50px', background: '#0f172a', color: '#fff' }}
          />
          <label style={{ display: 'block', fontSize: '30px', marginBottom: '20px' }}>Renk Seç:</label>
          <input type="color" value={renk} onChange={(e) => setRenk(e.target.value)} style={{ width: '100%', height: '120px', borderRadius: '25px', border: 'none', cursor: 'pointer' }} />
        </div>

        <div style={{ backgroundColor: '#1e293b', padding: '70px', borderRadius: '50px', border: '1px solid #334155', textAlign: 'center' }}>
          <h2 style={{ fontSize: '50px', color: '#fbbf24', marginBottom: '40px' }}>🖼️ Child (Alt) Bileşen</h2>
          <RenkliKart isim={isim} renk={renk} />
        </div>
      </div>

      {/*  ANALİZ PANELİ */}
      <div style={{ maxWidth: '1800px', margin: '0 auto 80px auto', backgroundColor: '#1e293b', padding: '80px', borderRadius: '60px', border: '4px solid #38bdf8' }}>
        <h2 style={{ fontSize: '60px', color: '#38bdf8', textAlign: 'center', marginBottom: '50px' }}>🔬 Props Mekanizması Nasıl Çalışıyor?</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '40px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '60px', marginBottom: '20px' }}>📝</div>
            <h3 style={{ fontSize: '32px', color: '#fff' }}>1. State Oluşur</h3>
            <p style={{ fontSize: '22px', color: '#94a3b8' }}>Parent bileşende useState ile bir veri tutulur. Şu anki verin: <strong style={{color: '#38bdf8'}}>{isim || "Yok"}</strong></p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '60px', marginBottom: '20px' }}>🚀</div>
            <h3 style={{ fontSize: '32px', color: '#fff' }}>2. Veri Gönderilir</h3>
            <p style={{ fontSize: '22px', color: '#94a3b8' }}><code>{"<RenkliKart isim={isim} />"}</code> yazarak veriyi bir paket gibi alt bileşene fırlatıyoruz.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎁</div>
            <h3 style={{ fontSize: '32px', color: '#fff' }}>3. Child Veriyi Alır</h3>
            <p style={{ fontSize: '22px', color: '#94a3b8' }}>Alt bileşen (Child) bu veriyi <strong>"props"</strong> parametresiyle yakalar ve ekranda gösterir.</p>
          </div>
        </div>

        <div style={{ marginTop: '60px', backgroundColor: '#0f172a', padding: '40px', borderRadius: '30px', fontFamily: 'monospace' }}>
          <h4 style={{ color: '#fbbf24', fontSize: '28px', marginBottom: '20px' }}>// Şu an gerçekleşen kod transferi:</h4>
          <pre style={{ fontSize: '24px', color: '#818cf8', lineHeight: '1.5' }}>
            {`<RenkliKart \n  isim="${isim || "Yazılımcı"}" \n  renk="${renk}" \n/>`}
          </pre>
        </div>
      </div>




      {/* EN ALT KOD SORU BÖLÜMÜ */}
      <div style={{ maxWidth: '1800px', margin: '0 auto', backgroundColor: '#1e293b', padding: '80px', borderRadius: '60px', border: '2px dashed #38bdf8', textAlign: 'center' }}>
        <h2 style={{ fontSize: '50px', color: '#fbbf24', marginBottom: '30px' }}>🧠 Kendini Test Et!</h2>
        <p style={{ fontSize: '28px', color: '#fff', marginBottom: '40px' }}>
          Aşağıdaki boşluğa, bileşene veri göndermemizi sağlayan parametrenin adını yaz:
        </p>
        
        <div style={{ backgroundColor: '#0f172a', padding: '40px', borderRadius: '30px', display: 'inline-block' }}>
          <code style={{ fontSize: '32px', color: '#818cf8' }}>
            const Merhaba = ( {" { "} 
            <input 
              type="text" 
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="..."
              style={{ background: '#0f172a', border: '1px solid #38bdf8', color: '#fbbf24', width: '120px', padding: '10px', fontSize: '28px', textAlign: 'center', borderRadius: '10px' }}
            />
             {" } "} ) ={">"} ( ... )
          </code>
        </div>

        <div style={{ marginTop: '40px' }}>
          <button 
            onClick={checkAnswer}
            style={{ backgroundColor: '#38bdf8', color: '#0f172a', padding: '20px 60px', fontSize: '24px', fontWeight: 'bold', borderRadius: '20px', border: 'none', cursor: 'pointer' }}
          >
            Cevabı Kontrol Et ✅
          </button>
        </div>

        {result === "correct" && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#2ecc71', borderRadius: '15px', fontSize: '24px', color: '#fff' }}>
            🎉 Harikasın! Props mantığını tam olarak kavradın.
          </div>
        )}
        {result === "wrong" && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#e74c3c', borderRadius: '15px', fontSize: '24px', color: '#fff' }}>
            ❌ Neredeyse oluyordu... İpucu: Parametre adını küçük harflerle yazmayı dene!
          </div>
        )}
      </div>
    </div>
  );
};

export default PropsAktivite;