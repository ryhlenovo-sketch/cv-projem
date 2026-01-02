import React from 'react';
import './App.css';
import { FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

function App() {
  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', lineHeight: '1.6', color: '#333' }}>
      {/* Kişisel Bilgiler */}
      <header style={{ textAlign: 'center', backgroundColor:'#283593', padding: '30px', color: 'white', borderRadius: '10px' }}>
        <h1 style={{ margin: '0' }}>Rabia Karabulut</h1>
        <p style={{ margin: '10px 0' }}>E-posta: rabia.karabulut@kun.edu.tr | Tel: 05424358256</p>
      </header>

      <div style={{ maxWidth: '800px', margin: 'auto' }}>
        {/* Eğitim Bilgileri */}
        <section style={{ marginTop: '30px' }}>
          <h2 style={{ borderBottom: '2px solid #2c3e50', color: '#2c3e50' }}>Eğitim Bilgileri</h2>
          <p><strong>Üniversite:</strong> Kapadokya Meslek Yüksek Okulu</p>
          <p><strong>Bölüm:</strong> Bilgisayar Programcılığı</p>
          <p><strong>Mezuniyet:</strong> 2026</p>
        </section>

        {/* İş Deneyimi */}
        <section style={{ marginTop: '30px' }}>
          <h2 style={{ borderBottom: '2px solid #2c3e50', color: '#2c3e50' }}>İş Deneyimi</h2>
          <p><strong>Şirket:</strong> Aski Genel Müdürlüğü</p>
          <p><strong>Pozisyon:</strong> Bilgi İşlem Stajyeri</p>
          <p><strong>Süre:</strong> 10 Ay</p>
          <p><strong>Açıklama:</strong> 2023-2024 eğitim yılında Coğrafi Sistemler bölümü Müdürlüğünde yapıldı.</p>
        </section>

        {/* Yetenekler ve Hobiler */}
        <section style={{ marginTop: '30px' }}>
          <h2 style={{ borderBottom: '2px solid #2c3e50', color: '#2c3e50' }}>Yetenekler & Hobiler</h2>
          <p><strong>Yetenekler:</strong> JavaScript, React, HTML5, CSS3, Git</p>
          <p><strong>Hobiler:</strong> Seyahat, Kitap Okumak</p>
        </section>
      </div>

      {/* Sosyal Medya İkonları */}
      <footer style={{ textAlign: 'center', marginTop: '50px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px' }}>
        <h3 style={{ color: '#2c3e50' }}>Sosyal Medya</h3>
        <div style={{ fontSize: '35px', display: 'flex', justifyContent: 'center', gap: '30px' }}>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: '#0077b5' }}><FaLinkedin /></a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: '#1da1f2' }}><FaTwitter /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: '#e4405f' }}><FaInstagram /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
