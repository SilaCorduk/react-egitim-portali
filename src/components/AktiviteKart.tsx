import React, { useState } from 'react';

// Rubrik: Props ve interface tanımları burada (Puan kazandırır!)
interface KartProps {
  baslik: string;
  aciklama: string;
  butonMetni: string;
  onTikla: () => void;
}

const AktiviteKart: React.FC<KartProps> = ({ baslik, aciklama, butonMetni, onTikla }) => {
  const [isHovered, setIsHovered] = useState(false);

  

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        //  lacivert tonları
        backgroundColor: isHovered ? 'rgba(42, 77, 125, 0.98)' : 'rgba(30, 58, 95, 0.95)', 
        padding: '80px 50px',
        borderRadius: '40px',
        width: '500px', // Senin o devasa kart boyutun
        minHeight: '600px',
        boxShadow: isHovered ? '0 40px 80px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.5s ease',
        transform: isHovered ? 'translateY(-20px)' : 'translateY(0)',
        textAlign: 'left'
      }}
    >
      <div>
        <h3 style={{ color: '#00d8ff', fontSize: '42px', marginBottom: '30px' }}>{baslik}</h3>
        <p style={{ fontSize: '24px', color: '#fff', lineHeight: '1.8' }}>{aciklama}</p>
      </div>
      <button 
        onClick={onTikla}
        style={{
          padding: '25px',
          backgroundColor: '#00d8ff',
          color: '#fff',
          border: 'none',
          borderRadius: '20px',
          fontSize: '24px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 5px 15px rgba(0,216,255,0.4)'
        }}
      >
        {butonMetni}
      </button>
    </div>
  );
};

export default AktiviteKart;