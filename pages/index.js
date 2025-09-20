import { useEffect, useState } from 'react'

export default function Home() {
  const [time, setTime] = useState({d:0,h:0,m:0,s:0})
  const [msg, setMsg] = useState('')

  useEffect(()=>{
    const target = new Date(2025,9,4,19,0,0)
    function tick(){
      const now = new Date()
      let diff = target - now
      if(diff < 0) diff = 0
      const d = Math.floor(diff / (1000*60*60*24))
      const h = Math.floor(diff / (1000*60*60) % 24)
      const m = Math.floor(diff / (1000*60) % 60)
      const s = Math.floor(diff / 1000 % 60)
      setTime({d,h,m,s})
    }
    tick()
    const t = setInterval(tick,1000)
    return ()=>clearInterval(t)
  },[])

  async function handleSubmit(e){
    e.preventDefault()
    setMsg('Gönderiliyor...')
    const form = new FormData(e.target)
    const payload = { name: form.get('name'), guests: form.get('guests') }
    const res = await fetch('/api/sendMail', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    })
    if(res.ok){ setMsg('Teşekkürler — katılım bilgisi gönderildi.') ; e.target.reset() }
    else { setMsg('Gönderim hatası. Lütfen daha sonra tekrar deneyin.') }
  }

  return (
    <div className="site">
      <section className="page hero" style={{backgroundImage:"url('/ahlar-koprusu.png')"}}>
        <div className="overlay"></div>
        <div className="hero-inner">
          <h1 className="hero-title">Tuğçe <span className="amp">&</span> Tayfur</h1>
          <p className="hero-sub">Bir ömür boyu sürecek mutluluğumuza ilk adımı atarken siz değerli dostlarımızı aramızda görmekten onur duyarız.</p>
          <p className="hero-hint">Detaylar için aşağı kaydırınız..</p>
        </div>
      </section>

      <section className="page info">
        <div className="card">
          <h2>Düğün Bilgileri</h2>
          <p><strong>Adres:</strong> Ezo Davet<br/>33, Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
          <p><strong>Tarih:</strong> 4 Ekim 2025 Cumartesi</p>
          <p><strong>Saat:</strong> 19:00 &nbsp;|&nbsp; <strong>Nikah:</strong> 19:15</p>
          <a className="btn" href="https://www.google.com/maps/place/Ezo+Davet/" target="_blank" rel="noreferrer">Yol Tarifi</a>
          <div className="countdown">
            <div><strong>{time.d}</strong><div>gün</div></div>
            <div><strong>{time.h}</strong><div>saat</div></div>
            <div><strong>{time.m}</strong><div>dakika</div></div>
            <div><strong>{time.s}</strong><div>saniye</div></div>
          </div>
        </div>
      </section>

      <section className="page form" style={{backgroundImage:"url('/İSTEME.jpg')"}}>
        <div className="form-wrap">
          <h3>Katılım Bildirimi</h3>
          <form onSubmit={handleSubmit}>
            <label>Adınız Soyadınız</label>
            <input name="name" required/>
            <label>Katılımcı Sayısı</label>
            <input name="guests" type="number" min="1" defaultValue="1" required/>
            <button className="btn submit">Gönder</button>
          </form>
          {msg && <p className="form-msg">{msg}</p>}
        </div>
      </section>

      <style jsx>{`
        .site { font-family: Inter, Arial, sans-serif }
        .page { min-height:100vh; display:flex; align-items:center; justify-content:center; padding:40px; background-size:cover; background-position:center }
        .hero { position:relative }
        .overlay { position:absolute; inset:0; background:rgba(255,255,255,0.6); backdrop-filter:blur(6px) }
        .hero-inner{ position:relative; text-align:center; z-index:2; max-width:900px }
        .hero-title{ font-family: 'Playfair Display', serif; font-size:56px; font-weight:700; font-style:italic; color:#000 }
        .amp{ margin:0 10px }
        .hero-sub{ margin-top:20px; font-size:18px; font-style:italic }
        .info{ background:linear-gradient(180deg,#f3fbf3,#e9f5ea) }
        .card{ background:rgba(255,255,255,0.9); padding:28px; border-radius:12px; text-align:center; max-width:800px }
        .btn{ display:inline-block; margin-top:16px; padding:10px 18px; background:#6fbf73; color:#fff; border-radius:999px; text-decoration:none }
        .countdown{ display:flex; gap:24px; justify-content:center; margin-top:20px }
        .form{ position:relative }
        .form-wrap{ position:relative; z-index:2; background:rgba(255,255,255,0.9); padding:20px; border-radius:10px; max-width:520px; width:100%; margin-top:80px }
        .form input{ width:100%; padding:10px; margin-top:8px; border-radius:6px; border:1px solid #ddd }
        .submit{ background:#6fbf73; color:#fff; padding:10px; margin-top:12px; border:none; border-radius:8px; cursor:pointer; width:100% }
        .form-msg{ margin-top:12px; color:green }
      `}</style>
    </div>
  )
}
