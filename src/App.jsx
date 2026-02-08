import React, { useState } from 'react';
import './App.css'; // CSS faylni shu yerda ulaymiz

const CATEGORIES = ["Tortlar", "Pirojniylar", "Chtlar", "Pechuyela", "Milliy shirinliklar"];

function App() {
  const [formData, setFormData] = useState({ name: '', phone: '', product: 'Milliy shirinliklar', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Yuborilmoqda...');
    
    // Telegram ma'lumotlari
    const TOKEN = "8272365498:AAFrkBDvFutgpCH1R_MbQhJ-2ITmMhsbPNo";
    const CHAT_ID = "5664878102";
    
    const text = `🥐 *YANGI BUYURTMA (IRODA BAKERY)*\n\n👤 *Mijoz:* ${formData.name}\n📞 *Tel:* ${formData.phone}\n🍰 *Mahsulot:* ${formData.product}\n📝 *Izoh:* ${formData.message}`;

    try {
      const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: text, parse_mode: 'Markdown' }),
      });
      
      if (res.ok) {
        setStatus('Muvaffaqiyatli! ✅');
        setFormData({ name: '', phone: '', product: 'Milliy shirinliklar', message: '' });
      } else { 
        setStatus('Xatolik yuz berdi ❌'); 
      }
    } catch { 
      setStatus('Tarmoq xatosi 🌐'); 
    }
  };

  return (
    <div className="bakery-container">
      <div className="overlay">
        <div className="glass-card">
          <div className="logo-section">
             <div className="bakery-icon">🧁</div>
             <h1>Iroda Bakery</h1>
             <p>Buyurtma berish formasi</p>
          </div>

          <form onSubmit={handleSubmit}>
            <input 
              type="text" 
              placeholder="Ismingiz" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required 
            />
            
            <input 
              type="text" 
              placeholder="Telefoningiz (faqat raqam)" 
              value={formData.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ""); // Faqat raqam kiritish cheklovi
                setFormData({...formData, phone: value});
              }}
              required 
            />

            <div className="category-label">Nima buyurtma qilasiz?</div>
            <div className="chips-grid">
              {CATEGORIES.map(cat => (
                <div 
                  key={cat} 
                  className={`chip-item ${formData.product === cat ? 'active' : ''}`}
                  onClick={() => setFormData({...formData, product: cat})}
                >
                  {cat}
                </div>
              ))}
            </div>

            <textarea 
              placeholder="Qo'shimcha ma'lumotlar..." 
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            />

            <button type="submit" className="yuborish-btn">Yuborish</button>
          </form>

          {status && <div className="status-msg">{status}</div>}
        </div>
      </div>
    </div>
  );
}

export default App;