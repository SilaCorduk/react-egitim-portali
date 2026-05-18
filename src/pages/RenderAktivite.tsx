import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RenderAktivite = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
    {/*SAYFA KARANLIK MODDA AÇILMASI İÇİN   */}
  const [isDarkMode, setIsDarkMode] = useState(true);


  {/* SINAV İÇİN STATE'LER    */}
  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const checkAnswer = () => {
    if (userAnswer.trim() === "?") {
      setResult("correct");
    } else {
      setResult("wrong");
    }
  };

  const containerStyle = {
    minHeight: '100vh',
    padding: '80px',
    fontFamily: 'Arial',
    transition: 'all 0.5s ease',
    backgroundColor: isDarkMode ? '#1a1a2e' : '#f0f2f5',
    color: isDarkMode ? '#fff' : '#1a1a2e'
  };

  return (
    <div style={containerStyle}>
      <Link to="/" style={{ color: '#6a11cb', textDecoration: 'none', fontSize: '28px' }}>← Labdan Çık</Link>


      {/* ÜST BAŞLIK        */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '90px', marginBottom: '20px' }}>🌗 Render Laboratuvarı</h1>
        <p style={{ fontSize: '32px', opacity: 0.8 }}>Koşulları değiştir, arayüzün nasıl tepki verdiğini izle.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', maxWidth: '1700px', margin: '0 auto' }}>
        


        {/* 1.BÖLÜM SOL KOŞUL ANAHTARLARI*/}
        <div style={{ backgroundColor: isDarkMode ? '#16213e' : '#fff', padding: '60px', borderRadius: '50px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
          <h2 style={{ fontSize: '45px', marginBottom: '40px', color: '#6a11cb' }}>⚙️ Koşul Anahtarları</h2>
          
          <div style={{ marginBottom: '40px' }}>
            <p style={{ fontSize: '24px' }}>Sistem Modu:</p>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={{ padding: '20px 40px', fontSize: '22px', borderRadius: '20px', cursor: 'pointer', border: 'none', backgroundColor: '#6a11cb', color: '#fff' }}
            >
              {isDarkMode ? '🌞 Aydınlık Moda Geç' : '🌙 Karanlık Moda Geç'}
            </button>
          </div>

          <div>
            <p style={{ fontSize: '24px' }}>Kullanıcı Durumu:</p>
            <button 
              onClick={() => setIsLoggedIn(!isLoggedIn)}
              style={{ padding: '20px 40px', fontSize: '22px', borderRadius: '20px', cursor: 'pointer', border: 'none', backgroundColor: isLoggedIn ? '#e74c3c' : '#2ecc71', color: '#fff' }}
            >
              {isLoggedIn ? '🔴 Çıkış Yap' : '🟢 Giriş Yap'}
            </button>
          </div>
        </div>



        {/* 1.BÖLÜM SAĞ ALAN DİNAMİK ARAYÜZ */}
        <div style={{ backgroundColor: isDarkMode ? '#0f3460' : '#fff', padding: '60px', borderRadius: '50px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ fontSize: '45px', marginBottom: '30px' }}>🖼️ Dinamik Arayüz</h2>
          
          {isLoggedIn ? (
            <div style={{ animation: 'fadeIn 0.5s' }}>
              <div style={{ fontSize: '100px' }}>👤</div>
              <h3 style={{ fontSize: '40px' }}>Hoş Geldin, Sıla!</h3>
              <p style={{ fontSize: '24px' }}>Şu an tüm mühendislik araçlarına erişimin var.</p>
            </div>
          ) : (
            <div style={{ animation: 'fadeIn 0.5s' }}>
              <div style={{ fontSize: '100px' }}>🔒</div>
              <h3 style={{ fontSize: '40px' }}>Lütfen Giriş Yapın</h3>
              <p style={{ fontSize: '24px' }}>İçeriği görmek için yukarıdaki butona basmalısın.</p>
            </div>
          )}
        </div>
      </div>



      {/* ARKA PLANDAKİ MANTIK SİYAH ÖĞRETİCİ NOT */}
      <div style={{ maxWidth: '1700px', margin: '80px auto 40px', backgroundColor: isDarkMode ? '#16213e' : '#fff', padding: '60px', borderRadius: '50px', border: '4px solid #6a11cb' }}>
        <h2 style={{ fontSize: '50px', textAlign: 'center', marginBottom: '40px' }}>🔬 Arka Plandaki Mantık</h2>
        <div style={{ backgroundColor: '#000', padding: '40px', borderRadius: '30px', color: '#2ecc71', fontSize: '24px', fontFamily: 'monospace' }}>
          <pre>
{`{isLoggedIn ? (
  <UserProfile /> // Giriş yapılmışsa burası çalışır
) : (
  <LoginForm />    // Yapılmamışsa burası çalışır
)}`}
          </pre>
        </div>
      </div>




      {/* EN ALT SINAV BÖLÜMÜ */}
      <div style={{ 
        maxWidth: '1700px', 
        margin: '40px auto', 
        backgroundColor: isDarkMode ? '#16213e' : '#fff', 
        padding: '80px', 
        borderRadius: '60px', 
        border: '2px dashed #6a11cb', 
        textAlign: 'center' 
      }}>
        <h2 style={{ fontSize: '50px', color: '#6a11cb', marginBottom: '30px' }}>🧠 Kendini Test Et!</h2>
        <p style={{ fontSize: '28px', marginBottom: '40px' }}>
          React'te Ternary Operator (Üçlü Operatör) kullanılırken hangi işaret soru sormamızı sağlar?
        </p>
        
        <div style={{ backgroundColor: '#000', padding: '40px', borderRadius: '30px', display: 'inline-block', border: '1px solid #6a11cb' }}>
          <code style={{ fontSize: '32px', color: '#2ecc71' }}>
            isLoggedIn 
            <input 
              type="text" 
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="..."
              style={{ background: '#000', border: '1px solid #6a11cb', color: '#ff7675', width: '80px', padding: '10px', fontSize: '28px', textAlign: 'center', borderRadius: '10px', margin: '0 15px' }}
            />
            ( {"<"}HoşGeldin {"/>"} ) : ( {"<"}GirişYap {"/>"} )
          </code>
        </div>

        <div style={{ marginTop: '40px' }}>
          <button 
            onClick={checkAnswer}
            style={{ backgroundColor: '#6a11cb', color: '#fff', padding: '20px 60px', fontSize: '24px', fontWeight: 'bold', borderRadius: '20px', border: 'none', cursor: 'pointer' }}
          >
            Cevabı Kontrol Et ✅
          </button>
        </div>

        {result === "correct" && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#2ecc71', borderRadius: '15px', fontSize: '24px', color: '#fff' }}>
            🎉 Harikasın ! Sayfa artık tam senin istediğin modda başlıyor.
          </div>
        )}
        {result === "wrong" && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#e74c3c', borderRadius: '15px', fontSize: '24px', color: '#fff' }}>
            ❌ Ufak bir hata... İpucu: Bir soru sormak için hangi işareti kullanırız?
          </div>
        )}
      </div>
    </div>
  );
};

export default RenderAktivite;