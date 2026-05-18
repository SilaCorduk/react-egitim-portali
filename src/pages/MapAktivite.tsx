import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MapAktivite = () => {
  const [techs, setTechs] = useState<string[]>(["React", "Vite", "C#"]);
  const [inputValue, setInputValue] = useState("");

  // SINAV İÇİN STATE'LER
  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const ekle = () => {
    if (inputValue.trim()) {
      setTechs([...techs, inputValue]);
      setInputValue("");
    }
  };

  const checkAnswer = () => {
    if (userAnswer.trim().toLowerCase() === "map") {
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
      fontFamily: 'Arial, sans-serif',
      padding: '60px'
    }}>
      <Link to="/" style={{ color: '#38bdf8', textDecoration: 'none', fontSize: '24px' }}>
        ← Laboratuvardan Çık
      </Link>

      <div style={{ textAlign: 'center', marginBottom: '70px' }}>
        <h1 style={{ fontSize: '80px', color: '#38bdf8', marginBottom: '20px' }}>🧪 Map Sihirbazı Labı</h1>
        <p style={{ fontSize: '32px', color: '#94a3b8' }}>Dizideki verilerin bileşene dönüşme sürecini incele.</p>
      </div>

      {/* ANA IZGARA: DEĞİŞMEDİ */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', maxWidth: '1700px', margin: '0 auto 80px auto' }}>


        
        {/* SOL TARAF: UYGULAMA ALANI (Görseldekiyle aynı) */}
        <div style={{ backgroundColor: '#1e293b', padding: '60px', borderRadius: '50px', border: '1px solid #334155' }}>
          <h2 style={{ color: '#38bdf8', marginBottom: '40px', fontSize: '42px' }}>🎮 Canlı Uygulama</h2>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '50px' }}>
            <input 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Teknoloji ekle..." 
              style={{ padding: '25px', fontSize: '24px', borderRadius: '20px', border: 'none', flex: 1, backgroundColor: '#0f172a', color: '#fff' }} 
            />
            <button onClick={ekle} style={{ backgroundColor: '#38bdf8', color: '#0f172a', border: 'none', padding: '0 45px', borderRadius: '20px', fontSize: '24px', fontWeight: 'bold', cursor: 'pointer' }}>
              Ekle ✨
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '25px', padding: '30px', border: '3px dashed #334155', borderRadius: '30px', minHeight: '300px', alignItems: 'flex-start' }}>
            {techs.map((t, i) => (
              <div key={i} style={{ 
                background: '#38bdf8', 
                color: '#0f172a', 
                padding: '25px 50px', 
                borderRadius: '20px', 
                fontSize: '32px', 
                fontWeight: 'bold',
                boxShadow: '0 10px 20px rgba(0,0,0,0.3)'
              }}>
                {t}
              </div>
            ))}
          </div>
        </div>





        {/* SAĞ TARAF: KOD ANALİZİ  */}
        <div style={{ backgroundColor: '#1e293b', padding: '60px', borderRadius: '50px', border: '1px solid #334155' }}>
          <h2 style={{ color: '#fbbf24', marginBottom: '30px', fontSize: '42px' }}>🔬 Kod Analizi</h2>
          
          <div style={{ backgroundColor: '#0f172a', padding: '35px', borderRadius: '25px', fontFamily: 'monospace', fontSize: '22px', color: '#94a3b8', marginBottom: '40px' }}>
            <p style={{ color: '#fbbf24', margin: '0 0 15px 0' }}>// Arka planda dönen sihir:</p>
            <code style={{ display: 'block', lineHeight: '1.8' }}>
              <span style={{ color: '#818cf8' }}>techs</span>.<span style={{ color: '#38bdf8' }}>map</span>((<span style={{ color: '#f472b6' }}>item</span>, <span style={{ color: '#f472b6' }}>index</span>) ={">"} ( <br />
              &nbsp;&nbsp;{"<"}<span style={{ color: '#38bdf8' }}>div</span> key={"{"}index{"}"}{">"} <br />
              &nbsp;&nbsp;&nbsp;&nbsp;{"{"}<span style={{ color: '#fff' }}>item</span>{"}"} <br />
              &nbsp;&nbsp;{"<"}/<span style={{ color: '#38bdf8' }}>div</span>{">"} <br />
              ))
            </code>
          </div>

          <div style={{ color: '#94a3b8', fontSize: '24px', lineHeight: '1.8' }}>
            <h3 style={{ color: '#fff', fontSize: '32px', marginBottom: '20px' }}>💡 Ne Oluyor?</h3>
            <ul style={{ paddingLeft: '30px' }}>
              <li style={{ marginBottom: '15px' }}><strong>Dizi (Array):</strong> Şu an bellekte dinamik bir veri var.</li>
              <li style={{ marginBottom: '15px' }}><strong>Map Döngüsü:</strong> React her elemanı tek tek bir bileşene çeviriyor.</li>
              <li><strong>Key Kullanımı:</strong> Her kutu benzersiz bir kimlik (index) alıyor.</li>
            </ul>
          </div>
        </div>
      </div>







      {/*  EN ALT KISIM: KOD SINAVI  */}
      <div style={{ maxWidth: '1700px', margin: '0 auto', backgroundColor: '#1e293b', padding: '80px', borderRadius: '60px', border: '2px dashed #38bdf8', textAlign: 'center' }}>
        <h2 style={{ fontSize: '50px', color: '#fbbf24', marginBottom: '30px' }}>🧠 Kendini Test Et!</h2>
        <p style={{ fontSize: '28px', color: '#fff', marginBottom: '40px' }}>
          Dizideki verileri döngüye sokup ekrana basmak için kullandığımız o meşhur fonksiyonun adı nedir?
        </p>
        
        <div style={{ backgroundColor: '#0f172a', padding: '40px', borderRadius: '30px', display: 'inline-block', border: '1px solid #334155' }}>
          <code style={{ fontSize: '32px', color: '#818cf8' }}>
            techs.
            <input 
              type="text" 
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="..."
              style={{ background: '#0f172a', border: '1px solid #38bdf8', color: '#fbbf24', width: '120px', padding: '10px', fontSize: '28px', textAlign: 'center', borderRadius: '10px' }}
            />
            ((item) ={">"} ( ... ))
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




        {/* SONUÇ MESAJLARI */}
        {result === "correct" && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#2ecc71', borderRadius: '15px', fontSize: '24px', color: '#fff' }}>
            🎉 Muhteşem! Map Sihirbazı olduğunu kanıtladın!
          </div>
        )}
        {result === "wrong" && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#e74c3c', borderRadius: '15px', fontSize: '24px', color: '#fff' }}>
            ❌ Ufak bir hata var... İpucu: Sayfanın en tepesindeki başlığa dikkatli bak!
          </div>
        )}
      </div>

    </div>
  );
};

export default MapAktivite;