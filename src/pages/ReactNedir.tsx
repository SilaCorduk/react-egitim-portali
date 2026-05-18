import React from 'react';
import { Link } from 'react-router-dom';

const ReactNedir = () => {
  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', background: '#f0f4f8', minHeight: '100vh',
      display: 'flex', justifyContent: 'center', position: 'relative', overflowX: 'hidden', padding: '40px 0'
    }}>
      
      {/* YAN GÖRSELLER  */}
      <div style={{ position: 'fixed', left: '20px', top: '40px', bottom: '40px', width: '700px', borderRadius: '80px', overflow: 'hidden', zIndex: 1, boxShadow: '0 30px 60px rgba(0,0,0,0.2)' }}>
        <img src="/props.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ position: 'fixed', right: '20px', top: '40px', bottom: '40px', width: '700px', borderRadius: '80px', overflow: 'hidden', zIndex: 1, boxShadow: '0 30px 60px rgba(0,0,0,0.2)' }}>
        <img src="/props2.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* ORTA EN ÜST İÇERİK */}
      <div style={{ width: '1100px', position: 'relative', zIndex: 2 }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#6a11cb', fontWeight: 'bold', fontSize: '28px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          🏠 Ana Sayfaya Dön
        </Link>

        {/* BÜYÜK BAŞLIK KARTI */}
        <div style={{ backgroundColor: '#fff', padding: '80px 40px', borderRadius: '60px', textAlign: 'center', margin: '40px 0', boxShadow: '0 25px 60px rgba(0,0,0,0.1)' }}>
          <h1 style={{ fontSize: '85px', fontWeight: '900', color: '#2d3436' }}>React Nedir? ⚛️</h1>
          <p style={{ fontSize: '32px', color: '#666' }}>Modern Web Geliştirmenin Temel Taşı</p>
        </div>

        {/* 2. BÖLÜM: BİLEŞEN TABANLI MİMARİ */}
        <div style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '55px', marginBottom: '40px', boxShadow: '0 15px 40px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '48px', color: '#6a11cb', marginBottom: '25px' }}>🧩 Bileşen (Component) Mantığı</h2>
          <p style={{ fontSize: '24px', lineHeight: '1.8', color: '#444' }}>
            React'in en büyük gücü <strong>Bileşen Tabanlı (Component-Based)</strong> olmasıdır. Web sayfanızdaki her şeyi (buton, arama çubuğu, profil kartı) bağımsız birer parça olarak tasarlarsınız. Bu parçaları istediğiniz her yerde tekrar tekrar kullanabilirsiniz.
          </p>
          <div style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '30px', marginTop: '20px', borderLeft: '10px solid #6a11cb' }}>
            <h4 style={{ fontSize: '24px', margin: '0 0 10px 0' }}>💡 Örnek:</h4>
            <p style={{ fontSize: '20px', margin: 0 }}>Bir "Abone Ol" butonu yaparsınız; bu butonu ister ana sayfada, ister video altında tek bir satır kodla çağırabilirsiniz.</p>
          </div>
        </div>

        {/* 3. BÖLÜM: JSX NEDİR? */}
        <div style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '55px', marginBottom: '40px', boxShadow: '0 15px 40px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '48px', color: '#2ecc71', marginBottom: '25px' }}>✍️ JSX: JavaScript ve HTML'in Dansı</h2>
          <p style={{ fontSize: '24px', lineHeight: '1.8', color: '#444' }}>
            React kullanırken HTML ve JavaScript'i birbirinden ayırmazsınız. <strong>JSX (JavaScript XML)</strong> sayesinde, JavaScript dosyalarınızın içinde doğrudan HTML yazabilirsiniz. Bu, kodun okunabilirliğini ve yazım hızını inanılmaz artırır.
          </p>
          <div style={{ backgroundColor: '#2d3436', padding: '30px', borderRadius: '25px', marginTop: '20px' }}>
            <code style={{ color: '#2ecc71', fontSize: '22px', fontFamily: 'monospace' }}>
              const element = &lt;h1&gt;Merhaba Sıla!&lt;/h1&gt;;
            </code>
          </div>
        </div>

        {/* 4. BÖLÜM: VIRTUAL DOM */}
        <div style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '55px', marginBottom: '40px', boxShadow: '0 15px 40px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '48px', color: '#00d8ff', marginBottom: '25px' }}>⚡ Neden Bu Kadar Hızlı? (Virtual DOM)</h2>
          <p style={{ fontSize: '24px', lineHeight: '1.8', color: '#444' }}>
            React, sayfanın tamamını her seferinde yenilemek yerine <strong>Virtual DOM (Sanal DOM)</strong> kullanır. Bir veri değiştiğinde, React sadece değişen kısmı tespit eder ve sadece o noktayı günceller. Bu da uygulamalarınızın saniyeler içinde tepki vermesini sağlar.
          </p>
        </div>

        {/* ✨ YENİ EKLENEN 4.5 BÖLÜM: REACT HOOKS ✨ */}
        <div style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '55px', marginBottom: '40px', borderLeft: '15px solid #00d8ff', boxShadow: '0 15px 40px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '48px', color: '#38bdf8', marginBottom: '25px' }}>🎣 React Hook'lar Nedir?</h2>
          <p style={{ fontSize: '24px', lineHeight: '1.8', color: '#444' }}>
            Modern React dünyasının en büyük yeniliği <strong>Hook'lardır</strong>. Fonksiyonel bileşenlerin içinde durum (state) yönetimi yapmamızı sağlarlar. Karmaşık "Class" yapılarını kullanmadan, çok daha temiz ve performanslı kod yazmamıza imkan tanırlar.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
             <div style={{ backgroundColor: '#f0f9ff', padding: '20px', borderRadius: '20px' }}>
                <strong style={{ color: '#0369a1', fontSize: '22px' }}>useState</strong>
                <p style={{ fontSize: '18px', margin: '5px 0 0 0' }}>Bileşen içinde veri saklamamızı ve ekranı güncellenmemizi sağlar.</p>
             </div>
             <div style={{ backgroundColor: '#f0f9ff', padding: '20px', borderRadius: '20px' }}>
                <strong style={{ color: '#0369a1', fontSize: '22px' }}>useEffect</strong>
                <p style={{ fontSize: '18px', margin: '5px 0 0 0' }}>Sayfa açıldığında veya veriler değiştiğinde otomatik işlemler yapar.</p>
             </div>
          </div>
        </div>

        {/* 5. BÖLÜM: ÖĞRETİCİ TABLO */}
        <div style={{ backgroundColor: '#fff', padding: '60px', borderRadius: '55px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '40px', marginBottom: '30px', textAlign: 'center' }}>📊 React vs Geleneksel JS</h2>
          <table style={{ width: '100%', fontSize: '22px', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eee' }}>
                <th style={{ padding: '20px' }}>Özellik</th>
                <th style={{ padding: '20px' }}>React (TSX)</th>
                <th style={{ padding: '20px' }}>Klasik JavaScript</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '20px' }}>Güncelleme</td>
                <td style={{ padding: '20px' }}>Sadece değişen alan (Hızlı)</td>
                <td style={{ padding: '20px' }}>Tüm sayfa (Yavaş)</td>
              </tr>
              <tr>
                <td style={{ padding: '20px' }}>Yapı</td>
                <td style={{ padding: '20px' }}>Bileşen Tabanlı</td>
                <td style={{ padding: '20px' }}>Sayfa Tabanlı</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* UYGULAMA KARTI */}
        <div style={{ backgroundColor: '#2d3436', padding: '80px', borderRadius: '60px', color: '#fff', textAlign: 'center', boxShadow: '0 30px 70px rgba(0,0,0,0.3)' }}>
          <h2 style={{ fontSize: '52px', color: '#00d8ff', marginBottom: '30px' }}>🎮 Şimdi Sıra Sende!</h2>
          <p style={{ fontSize: '26px', marginBottom: '40px' }}>Teorik bilgileri aldın, şimdi laboratuvarlarda uygulama yaparak ustalığını konuştur!</p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link to="/props-lab" style={{ backgroundColor: '#00d8ff', color: '#2d3436', padding: '25px 50px', borderRadius: '35px', fontSize: '24px', fontWeight: '900', textDecoration: 'none' }}>
                Props'u Dene 💎
            </Link>
            <Link to="/render-lab" style={{ backgroundColor: '#6a11cb', color: '#fff', padding: '25px 50px', borderRadius: '35px', fontSize: '24px', fontWeight: '900', textDecoration: 'none' }}>
                Render'ı Çöz 🌗
            </Link>
          </div>
        </div>

        {/* FOOTER - RUBRİK GEREĞİ */}
        <footer style={{ marginTop: '60px', padding: '40px', textAlign: 'center', background: '#fff', borderRadius: '40px', boxShadow: '0 -10px 30px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '22px', color: '#333', fontWeight: 'bold' }}>
            © 2026  - Samsun Üniversitesi Software Engineering 
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ReactNedir;