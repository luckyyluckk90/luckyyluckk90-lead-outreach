# Lead Outreach — Phase 1

CRM lite + panel + Telegram test bildirimi. **Toplu / soğuk e-posta yok** (gönderim domain’i henüz yok; Phase 3 bekliyor).

Repo: [luckyyluckk90/luckyyluckk90-lead-outreach](https://github.com/luckyyluckk90/luckyyluckk90-lead-outreach)

## Yerel çalıştırma

```bash
npm install
cp .env.example .env.local
# ADMIN_PASSWORD ve isteğe bağlı Telegram alanlarını doldur
npm run dev
```

Aç: [http://localhost:3000](http://localhost:3000) — giriş için `ADMIN_PASSWORD` (varsayılan örnek: `changeme`).

## Ortam değişkenleri

| Değişken | Zorunlu | Açıklama |
|----------|---------|----------|
| `ADMIN_PASSWORD` | Evet (prod) | Tek paylaşılan giriş şifresi |
| `SESSION_SECRET` | Hayır | Cookie imza; yoksa şifre kullanılır |
| `TELEGRAM_BOT_TOKEN` | Test için | BotFather bot token |
| `TELEGRAM_CHAT_ID` | Test için | Bildirimlerin gideceği chat id |
| `NEXT_PUBLIC_SUPABASE_URL` | Hayır | Phase 1’de kullanılmaz; şema hazır |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Hayır | Phase 1’de kullanılmaz |

Veri: yerel JSON dosyası `data/leads.json` (yoksa örnek seed yazılır). Supabase şeması: `supabase/schema.sql`.

## Telegram kurulumu (BotFather)

1. Telegram’da [@BotFather](https://t.me/BotFather) → `/newbot` → isim/username ver → **token** kopyala → `TELEGRAM_BOT_TOKEN`.
2. Bota bir mesaj at (örn. `/start`).
3. Chat id almak için tarayıcıda:  
   `https://api.telegram.org/bot<TOKEN>/getUpdates`  
   `chat.id` değerini `TELEGRAM_CHAT_ID` yap.
4. Panelde **Telegram test bildirimi gönder**.

## Ne var / ne yok

**Var (Phase 1)**

- Şifre kapısı (cookie oturum)
- Lead listesi / ekle / düzenle / sil
- Durum: `new | contacted | replied | won | pass`
- Panel: durum sayıları + son leadler
- CSV içe aktarma (opsiyonel)
- Telegram test “önemli cevap” mesajı

**Yok (bilinçli)**

- Toplu / cold email (Resend) — **Phase 3**, özel domain + SPF/DKIM sonrası
- Prospect scraper / Maps crawler — Phase 2
- Fortune / Binexe koduna bağlanma

## CSV başlıkları

`company,city,niche,contactName,email,phone,website,status,notes`

## Scriptler

```bash
npm run dev    # geliştirme
npm run build  # production build
npm run start  # production sunucu
npm run lint
```
