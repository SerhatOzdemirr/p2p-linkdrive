<div align="center">

<img src="client/public/logo.png" alt="P2P LinkDrive" width="110" />

# P2P LinkDrive

**Tarayıcıdan tarayıcıya, uçtan uca şifreli, sıfır bilgi (zero-knowledge) dosya paylaşımı.**

Dosyaların hiçbir sunucuya uğramaz — WebRTC DataChannel üzerinden doğrudan karşı tarafa, AES-GCM 256-bit ile şifrelenmiş olarak gider.

[![Live Demo](https://img.shields.io/badge/Canlı_Demo-linkdrive.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://linkdrive.vercel.app)

<br/>

<a href="#-kullanılan-teknolojiler">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,js,nodejs,express,docker,nginx,netlify,vercel&perline=10" alt="Tech stack" />
</a>

</div>

---

## ✨ Özellikler

| | Özellik | Açıklama |
|---|---|---|
| 🔐 | **Uçtan uca şifreleme** | AES-GCM 256-bit, her mesajda yeni 96-bit IV. Anahtar `extractable: false` olarak Web Crypto'da tutulur. |
| 🕵️ | **Zero-Knowledge** | Şifre anahtarı URL'nin `#fragment` kısmındadır; tarayıcı bunu sunucuya **hiç göndermez**. |
| ⚡ | **Doğrudan P2P transfer** | WebRTC DataChannel, 128 KB chunk'lar, `bufferedAmount` tabanlı backpressure. |
| 🔁 | **Kaldığı yerden devam** | Yarım kalan transferler IndexedDB'de tutulur; sayfa yenilense bile resume edilir. |
| 📁 | **Klasör & çoklu dosya** | Klasörler yapısı korunarak ZIP'lenir; alınan dosyalar tek ZIP olarak indirilebilir. |
| 🖼️ | **Önizleme & HEIC desteği** | Görsel/PDF önizleme (pdf.js), iPhone HEIC fotoğraflarını JPG/PNG'ye çevirme. |
| 💬 | **Sohbet** | Gerçek zamanlı mesajlaşma, okundu bilgisi (tek/çift tik). |
| 📞 | **Sesli / görüntülü arama** | Native WebRTC; ekran paylaşımı ve uçan emoji reaksiyonları. |
| 📝 | **Ortak editör** | Metin/kod dosyalarını birlikte düzenleme, yorum, kilit ve değişiklik vurgusu. |
| 📡 | **Yakındaki cihazlar** | Aynı ağdaki cihazları otomatik bulur (AirDrop / Snapdrop mantığı). |
| 📱 | **PWA** | Uygulama olarak yüklenebilir, offline shell, OS bildirimleri, QR kod ile link paylaşımı. |
| 🌗 | **Açık / koyu tema** | Sistem temasına uyumlu. |

---

## 🛠 Kullanılan Teknolojiler

### Frontend

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

### Gerçek Zamanlı İletişim & Güvenlik

![WebRTC](https://img.shields.io/badge/WebRTC-333333?style=for-the-badge&logo=webrtc&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![Web Crypto](https://img.shields.io/badge/Web_Crypto_API-AES--GCM_256-2E7D32?style=for-the-badge&logo=letsencrypt&logoColor=white)
![IndexedDB](https://img.shields.io/badge/IndexedDB-FF6F00?style=for-the-badge&logo=databricks&logoColor=white)

### Backend (Sinyal Sunucusu)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)

### Kütüphaneler

![PDF.js](https://img.shields.io/badge/PDF.js-EC1C24?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)
![JSZip](https://img.shields.io/badge/JSZip-4B5563?style=for-the-badge&logo=files&logoColor=white)
![heic2any](https://img.shields.io/badge/heic2any-HEIC→JPG-0EA5E9?style=for-the-badge&logo=webassembly&logoColor=white)
![QR Code](https://img.shields.io/badge/react--qr--code-111111?style=for-the-badge&logo=qrcode&logoColor=white)

### DevOps & Deploy

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

---

## 🏗 Mimari

```
URL: /room/{32-hex-roomId}#{64-hex-aesKey}
```

- `roomId` → sunucu görür (yalnızca oda eşleştirmesi için)
- `aesKey` → `#` fragment'ta kalır, sunucuya **hiç gitmez** (Zero-Knowledge)

```
 ┌──────────────┐        SDP / ICE (sinyal)        ┌──────────────┐
 │  Gönderen    │ ◄──────── Socket.io ───────────► │   Alıcı      │
 │  (Tarayıcı)  │          Node.js + Express       │  (Tarayıcı)  │
 └──────┬───────┘                                  └──────┬───────┘
        │                                                 │
        └────── WebRTC DataChannel (AES-GCM şifreli) ─────┘
                   dosya · sohbet · arama · editör
```

1. Gönderen bir oda oluşturur; rastgele `roomId` ve 256-bit anahtar üretilir.
2. Link (veya QR kod) karşı tarafa iletilir.
3. Sinyal sunucusu sadece SDP/ICE mesajlarını aktarır; bağlantı kurulunca devreden çıkar.
4. Tüm veri, doğrudan iki tarayıcı arasında şifreli olarak akar. NAT arkasındaki bağlantılar için isteğe bağlı TURN desteklenir.

**Wire format:** `[12 byte IV][ciphertext + 16 byte auth-tag]`

---

## 🚀 Hızlı Başlangıç

### Gereksinimler

- Node.js 20+
- npm

### Sunucu

```bash
cd server
npm install
npm run dev        # http://localhost:3001
```

### Client

```bash
cd client
npm install
cp .env.example .env
npm run dev        # http://localhost:5173
```

### Ortam Değişkenleri (`client/.env`)

| Değişken | Açıklama |
|---|---|
| `VITE_SERVER_URL` | Sinyal sunucusunun adresi (ör. `http://localhost:3001`) |
| `VITE_TURN_URL` | *(Opsiyonel)* TURN sunucusu — NAT arkası bağlantılar için |
| `VITE_TURN_USER` | *(Opsiyonel)* TURN kullanıcı adı |
| `VITE_TURN_PASS` | *(Opsiyonel)* TURN şifresi |

Sunucu tarafında `CLIENT_URL` (CORS) ve `PORT` ayarlanabilir.

---

## 🐳 Docker ile Çalıştırma

```bash
docker compose up --build
```

Uygulama **http://localhost:8080** adresinde açılır. Client, Nginx üzerinden servis edilir ve `/socket.io/` istekleri iç ağdaki sinyal sunucusuna proxy'lenir; sunucu dışarıya kapalıdır.

---

## 📂 Proje Yapısı

```
p2p-linkdrive/
├── client/                 # React + Vite frontend
│   ├── public/             # PWA manifest, service worker, logo
│   └── src/
│       ├── core/           # webrtc, crypto, signalling, zip, heic, preview, idb
│       ├── hooks/          # useRoom, useFileTransfer, useChat, useCall, useDocEditor, useNearby...
│       ├── components/     # Chat, FileTransfer, Call, DocEditor, ShareLink...
│       └── pages/          # Landing, Room
├── server/                 # Node.js + Socket.io sinyal sunucusu
│   ├── index.js
│   └── roomManager.js
├── docker-compose.yml
└── netlify.toml
```

---

## 🗺 Yol Haritası

- [x] Faz 1: P2P bağlantı + DataChannel
- [x] Faz 2: AES-GCM şifreleme + klasör desteği
- [x] Faz 3: Dosya transferi + backpressure
- [x] Faz 4: Resume + hata yönetimi
- [x] Ekstra: Sohbet, sesli/görüntülü arama, ortak editör, yakındaki cihazlar, PWA

---

<div align="center">

Made with ❤️ by [Serhat Özdemir](https://github.com/SerhatOzdemirr)

</div>
