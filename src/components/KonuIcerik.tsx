import React from 'react';

// TypeScript'e seciliKonu'nun ne olduğunu öğretiyoruz
interface IcerikProps {
  seciliKonu: string | null;
}

const KonuIcerik: React.FC<IcerikProps> = ({ seciliKonu }) => {
  if (!seciliKonu) return null;

  return (
    <div style={{ 
      width: '85%', 
      margin: '30px auto', 
      padding: '40px', 
      backgroundColor: '#fff', 
      borderRadius: '20px', 
      borderLeft: '15px solid #00d8ff',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      textAlign: 'left'
    }}>
      {seciliKonu === 'props' && (
        <div>
          <h2 style={{ color: '#00d8ff', fontSize: '36px' }}>💎 Props Nedir?</h2>
          <p style={{ fontSize: '22px', lineHeight: '1.8' }}>
            Props, bileşenler arası veri taşımayı sağlar. 
            Üst bileşenden alt bileşene bilgi aktarırken kullanılır.
          </p>
        </div>
      )}

      {seciliKonu === 'dongu' && (
        <div>
          <h2 style={{ color: '#00d8ff', fontSize: '36px' }}>🔄 Döngüler (Map)</h2>
          <p style={{ fontSize: '22px', lineHeight: '1.8' }}>
            Listeleri ekrana basmak için .map() fonksiyonu kullanılır.
          </p>
        </div>
      )}

      {seciliKonu === 'render' && (
        <div>
          <h2 style={{ color: '#00d8ff', fontSize: '36px' }}>⚡ Koşullu Render</h2>
          <p style={{ fontSize: '22px', lineHeight: '1.8' }}>
            Şartlara göre farklı arayüz elemanlarını gösterme işlemidir.
          </p>
        </div>
      )}
    </div>
  );
};

export default KonuIcerik;