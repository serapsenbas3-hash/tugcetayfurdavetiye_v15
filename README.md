
Tuğçe & Tayfur — Düğün Davetiyesi (Next.js)

İçerik:
- pages/_app.js
- pages/index.js (3 bölümlü site: kapak, bilgi, form)
- pages/api/sendMail.js (nodemailer ile SMTP üzerinden mail gönderir)
- public/ahlar-koprusu.png
- public/İSTEME.jpg
- styles/globals.css
- package.json, next.config.js

Nasıl deploy edilir (Vercel):
1. ZIP'i çıkarın veya GitHub'a yükleyin.
2. Vercel'e repo'yu bağlayın ve deploy edin.
3. Mail göndermek için Vercel proje ayarlarına (Settings → Environment Variables) aşağıdaki değişkenleri ekleyin:
   - SMTP_HOST : örn smtp.gmail.com (eğer Gmail kullanıyorsanız App Password gereklidir)
   - SMTP_PORT : 465 veya 587
   - SMTP_USER : SMTP kullanıcı adı (örn e-posta)
   - SMTP_PASS : SMTP şifresi veya uygulama parolası
   - FROM_EMAIL : (opsiyonel) gönderici adresi
   - TO_EMAIL : (opsiyonel) alıcı adresi (default: tt16052025@gmail.com)
4. Deploy sonrası formu test edin. Form gönderildiğinde API route nodemailer ile e-posta gönderecektir.

Not: Gmail kullanıyorsanız "App Password" oluşturmanız ve SMTP bilgilerini bu şekilde girmeniz gerekir. Daha kolay yol isterseniz Formspree veya EmailJS gibi servisleri tercih edebiliriz.
