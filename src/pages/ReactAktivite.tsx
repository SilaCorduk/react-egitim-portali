import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ReactAktivite = () => {
  const [metin, setMetin] = useState("");
  const [renk, setRenk] = useState("#6a11cb");

  // SINAV İÇİN STATE'LER
  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const checkAnswer = () => {
    if (userAnswer.trim().toLowerCase() === "usestate") {
      setResult("correct");
    } else {
      setResult("wrong");
    }
  };

  //  SAYFA LACİVERT TON 
  const containerStyle = {
    minHeight: '100vh',
    padding: '80px',
    fontFamily: 'Arial',
    backgroundColor: '#0f172a', // Lacivert tema
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  };

  return (
    <div style={containerStyle as React.CSSProperties}>
      
      {/* 2- "LABDAN ÇIK" (ANA SAYFA) LİNKİ */}
      <Link to="/" style={{ color: '#38bdf8', textDecoration: 'none', fontSize: '28px', alignSelf: 'flex-start', fontWeight: 'bold' }}>
        ← Labdan Çık
      </Link>

      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '90px', color: '#38bdf8', marginBottom: '20px' }}>⚡ React State Laboratuvarı</h1>
        <p style={{ fontSize: '32px', color: '#94a3b8' }}>Veriyi değiştir, arayüzün anlık tepkisini izle.</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '60px', 
        maxWidth: '1700px', 
        width: '100%',
        marginBottom: '80px'
      }}>
        


        {/* KONTROL PANELİ ÜST SOL*/}
        <div style={{ backgroundColor: '#1e293b', padding: '60px', borderRadius: '50px', border: '1px solid #334155' }}>
          <h2 style={{ fontSize: '45px', color: '#38bdf8', marginBottom: '40px' }}>⚙️ Veri Girişi</h2>
          
          <div style={{ marginBottom: '40px' }}>
            <p style={{ fontSize: '24px', fontWeight: 'bold' }}>İsmini Yaz:</p>
            <input 
              type="text" 
              placeholder="Bir şeyler yaz..."
              value={metin}
              onChange={(e) => setMetin(e.target.value)}
              style={{ width: '100%', padding: '25px', fontSize: '24px', borderRadius: '20px', border: 'none', backgroundColor: '#0f172a', color: '#fff' }}
            />
          </div>

          <div>
            <p style={{ fontSize: '24px', fontWeight: 'bold' }}>Tema Rengi Seç:</p>
            <div style={{ display: 'flex', gap: '20px' }}>
              {['#6a11cb', '#2ecc71', '#e74c3c', '#f1c40f'].map((c) => (
                <div 
                  key={c}
                  onClick={() => setRenk(c)}
                  style={{ 
                    width: '60px', height: '60px', borderRadius: '50%', backgroundColor: c, 
                    cursor: 'pointer', border: renk === c ? '5px solid #fff' : 'none' 
                  }} 
                />
              ))}
            </div>
          </div>
        </div>

         

        {/* CANLI ÖNİZLEME ÜST SAĞ */}
        <div style={{ 
          backgroundColor: renk, 
          padding: '60px', 
          borderRadius: '50px', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          color: '#fff',
          transition: 'all 0.5s ease',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
        }}>
          <h2 style={{ fontSize: '45px', marginBottom: '30px' }}>🖼️ Canlı Önizleme</h2>
          <div style={{ fontSize: '120px', marginBottom: '20px' }}>🚀</div>
          <h3 style={{ fontSize: '50px', textAlign: 'center' }}>{metin || "Burada ismin görünecek..."}</h3>
          <p style={{ fontSize: '24px', opacity: 0.8 }}>React State şu an bu bileşeni yönetiyor!</p>
        </div>
      </div>



      {/* 3- KOD AÇIKLAMA BLOĞU  */}
      <div style={{ 
        width: '100%', maxWidth: '1700px', 
        backgroundColor: '#1e293b', padding: '60px', borderRadius: '50px', 
        border: '4px solid #38bdf8', marginBottom: '60px'
      }}>
        <h2 style={{ fontSize: '50px', color: '#38bdf8', textAlign: 'center', marginBottom: '40px' }}>🔬 Neler Oluyor?</h2>
        <div style={{ backgroundColor: '#0f172a', padding: '40px', borderRadius: '30px', fontFamily: 'monospace', fontSize: '24px' }}>
          <p style={{ color: '#fbbf24', margin: '0 0 15px 0' }}>// State Mekanizması:</p>
          <code style={{ color: '#818cf8', display: 'block', lineHeight: '1.6' }}>
            const [metin, setMetin] = <span style={{ color: '#38bdf8' }}>useState</span>(""); <br />
            {`// Kullanıcı veri girdikçe setMetin fonksiyonu state'i günceller \n// ve React sadece değişen bu alanı sanal DOM üzerinden render eder!`}
          </code>
        </div>
      </div>

      {/* 🔥 INTERAKTİF SINAV BÖLÜMÜ */}
      <div style={{ 
        maxWidth: '1700px', 
        width: '100%',
        backgroundColor: '#1e293b', 
        padding: '80px', 
        borderRadius: '60px', 
        border: '2px dashed #38bdf8', 
        textAlign: 'center' 
      }}>
        <h2 style={{ fontSize: '50px', color: '#fbbf24', marginBottom: '30px' }}>🧠 Kendini Test Et!</h2>
        <p style={{ fontSize: '28px', color: '#fff', marginBottom: '40px' }}>
          React'te bileşenlerin anlık durumunu tutmak için hangi hook kullanılır?
        </p>
        
        <div style={{ backgroundColor: '#0f172a', padding: '40px', borderRadius: '30px', display: 'inline-block', border: '1px solid #334155' }}>
          <code style={{ fontSize: '32px', color: '#818cf8' }}>
            const [data, setData] = 
            <input 
              type="text" 
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="..."
              style={{ background: '#0f172a', border: '1px solid #38bdf8', color: '#fbbf24', width: '200px', padding: '10px', fontSize: '28px', textAlign: 'center', borderRadius: '10px', margin: '0 15px' }}
            />
            ("");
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
            🎉 Harikasın! State ustası yolunda dev bir adım attın!
          </div>
        )}
        {result === "wrong" && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#e74c3c', borderRadius: '15px', fontSize: '24px', color: '#fff' }}>
            ❌ Bir daha dene ... İpucu: Küçük harflerle "useState" yazmalısın.
          </div>
        )}
      </div>

    </div>
  );
};

export default ReactAktivite;