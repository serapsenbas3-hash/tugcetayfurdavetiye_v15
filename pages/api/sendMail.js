import nodemailer from 'nodemailer'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()
  const { name, guests } = req.body || {}
  if(!name || !guests) return res.status(400).json({error:'Eksik alan'})

  // SMTP credentials must be set as environment variables on Vercel:
  // SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL, TO_EMAIL
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || 587)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const from = process.env.FROM_EMAIL || user
  const to = process.env.TO_EMAIL || 'tt16052025@gmail.com'

  if(!host || !user || !pass){
    return res.status(500).json({error:'SMTP ayarları yapılandırılmamış. Vercel env değişkenlerini ekleyin.'})
  }

  try{
    const transporter = nodemailer.createTransport({
      host, port, secure: port===465, auth:{ user, pass }
    })
    const info = await transporter.sendMail({
      from,
      to,
      subject: `Davet - Katılım: ${name}`,
      text: `Ad: ${name}\nKatılımcı sayısı: ${guests}`,
      html: `<p><strong>Ad:</strong> ${name}</p><p><strong>Katılımcı sayısı:</strong> ${guests}</p>`
    })
    return res.status(200).json({ok:true,info})
  }catch(err){
    console.error(err)
    return res.status(500).json({error:'Gönderim hatası', details: String(err)})
  }
}
