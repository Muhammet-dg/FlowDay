<div align="center">

<img src="public/favicon.svg" alt="FlowDay Logo" width="76" height="76" />

# FlowDay

**Kişisel Görev, Proje, Rutin ve Öğrenme Planlayıcısı (PWA)**

Modern, mobil öncelikli ve çevrimdışı çalışabilen; günlük görevleri, uzun vadeli projeleri, alışkanlık rutinlerini ve öğrenme notlarını tek bir sakin arayüzde birleştiren Full-Stack Progressive Web App.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_DB-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![PWA](https://img.shields.io/badge/PWA-Offline_Ready-5A0FC8?style=flat-square&logo=pwa&logoColor=white)](https://vite-pwa-org.netlify.app/)

</div>

---

## Proje Hakkında

**FlowDay**, dağınık yapılacaklar listeleri yerine odaklanmayı merkeze alan kişisel bir verimlilik uygulamasıdır. Mobil cihazlarda yerel uygulama (native app) hissi verecek şekilde **PWA** standartlarına uygun olarak geliştirilmiş; kimlik doğrulama, bulut senkronizasyonu, arka plan bildirimleri ve veri güvenliği için **Supabase** ve **Firebase Cloud Messaging** mimarisiyle desteklenmiştir.

---

## Öne Çıkan Özellikler

- **Görev Yönetimi ve Hızlı Ekleme (Quick Capture):** Öncelik seviyeleri (`Düşük`, `Orta`, `Yüksek`), kategori ve proje filtreleme, alt görevler (subtasks), erteleme (snooze), silme geri alma (Undo Toast), tamamlama arşivi ve odak modu (`FocusModal`).
- **Proje ve Kilometre Taşı Takibi:** Özel renk/ikon seçimi, başlangıç ve hedef tarihleri, kilometre taşları (milestones), otomatik ilerleme yüzdesi ve son 7 günlük proje ritmi takibi.
- **Günlük Rutinler ve Seri (Streak) Sistemi:** Günlük, hafta içi, hafta sonu veya özel gün tekrar kuralları; günlük tamamlama/atlama kayıtları ve kesintisiz seri sayacı.
- **Öğrendiklerim Günlüğü:** Projelere bağlanabilen ve etiketlenebilen günlük öğrenme notları.
- **İstatistik ve Analitik Ekranı:** Dönemsel tamamlama oranları, günlük aktivite yoğunluk takvimi (heatmap) ve rutin performans metrikleri.
- **Çevrimdışı PWA ve Otomatik Güncelleme:** Workbox tabanlı precaching, Supabase istekleri için `NetworkFirst` önbellekleme stratejisi ve yeni sürüm hazır olduğunda tek tıkla yenileme bildirimi.
- **Push Bildirim Altyapısı:** Web Push (VAPID), Firebase Cloud Messaging (ön/arka plan Service Worker) ve Supabase Edge Functions entegrasyonu.
- **Gece / Gündüz Teması ve Özel Tipografi:** İki tema için ayrı tasarlanmış organik katmanlı arka plan, `Sora` + `Figtree` yerel (self-hosted WOFF2) Türkçe uyumlu tipografi sistemi ve WCAG AA kontrast uyumu.
- **Güvenli Bulut Senkronizasyonu ve Yedekleme:** Supabase Auth + Row Level Security (RLS) ile kullanıcı bazlı veri izolasyonu, ayrıca JSON içe/dışa aktarma desteği.

---

## Teknoloji Yığını

| Katman | Teknolojiler |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide React |
| **Backend & Veritabanı** | Supabase (PostgreSQL, Auth, Row Level Security, Edge Functions / Deno) |
| **PWA & Çevrimdışı** | `vite-plugin-pwa`, Workbox (`generateSW`, `autoUpdate`, `NetworkFirst`) |
| **Bildirimler** | Firebase Cloud Messaging (FCM), Web Push API (VAPID), Upstash QStash *(opsiyonel)* |
| **Kod Kalitesi** | TypeScript strict type-checking, Oxlint |

---

## Mimari ve Mühendislik Kararları

- **Modüler Custom Hook Mimarisi:** İş mantığı ve Supabase CRUD operasyonları `useAuth`, `useTasks`, `useProjects`, `useRoutines`, `useLearnings`, `useStats`, `useStreak`, `useNotifications` ve `useTheme` hook'larına ayrılarak bileşenler sade ve test edilebilir tutuldu.
- **Kod Bölme (Code Splitting):** `ProjectsView` ve `StatsView` gibi yoğun sekmeler `React.lazy` + `Suspense` ile tembel yüklenerek ilk açılış paket boyutu optimize edildi.
- **Güvenli Service Worker Enjeksiyonu:** `public/firebase-messaging-sw.js` içinde hiçbir sabit API anahtarı tutulmaz; `vite.config.ts` içindeki özel Vite eklentisi (`injectFirebaseSwEnv`), geliştirme ve üretim derlemelerinde ortam değişkenlerini dinamik olarak enjekte eder.
- **Sıfır Harici Font Bağımlılığı:** `Sora` ve `Figtree` (`latin` + `latin-ext`) WOFF2 font dosyaları paket içine dahil edilerek hem tam Türkçe karakter desteği hem de çevrimdışı tutarlılık sağlandı.

---

## Proje Yapısı

```text
├── public/
│   ├── fonts/                   # Self-hosted Sora & Figtree WOFF2 fontları
│   ├── icons/                   # PWA & maskable uygulama ikonları
│   ├── firebase-messaging-sw.js # FCM arka plan Service Worker şablonu
│   └── push-sw.js               # Web Push & bildirim tıklama yardımcısı
├── src/
│   ├── components/              # Arayüz bileşenleri (Tasks, Projects, Routines, Stats, Modals)
│   ├── hooks/                   # Durum yönetimi ve Supabase veri hook'ları
│   ├── lib/                     # Supabase, Firebase, Web Push, QStash istemcileri
│   ├── types/                   # Uygulama genelinde paylaşılan TypeScript tipleri
│   ├── App.tsx                  # Ana uygulama düzeni ve sekme yönlendirmesi
│   └── index.css                # Tema token'ları (gece/gündüz) ve tipografi kuralları
├── supabase/
│   ├── functions/               # Deno Edge Functions (bildirim gönderim servisleri)
│   └── migrations/              # PostgreSQL tablo ve RLS migration dosyaları
├── .env.example                 # Ortam değişkenleri şablonu
└── vite.config.ts               # Vite, Tailwind CSS, PWA ve SW env eklentisi
```

---

## Kurulum ve Yerel Çalıştırma

### 1. Depoyu Klonlayın ve Bağımlılıkları Yükleyin

```bash
git clone https://github.com/Muhammet-dg/FlowDay.git
cd FlowDay
npm install
```

### 2. Ortam Değişkenlerini Yapılandırın

`.env.example` dosyasını `.env` olarak kopyalayın ve kendi proje bilgilerinizi girin:

```bash
cp .env.example .env
```

| Değişken | Zorunluluk | Açıklama |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | **Zorunlu** | Supabase proje URL'si |
| `VITE_SUPABASE_ANON_KEY` | **Zorunlu** | Supabase Publishable / Anon istemci anahtarı |
| `VITE_FIREBASE_*` | Opsiyonel | Firebase Cloud Messaging web yapılandırması |
| `VITE_VAPID_PUBLIC_KEY` | Opsiyonel | Web Push VAPID genel anahtarı |
| `VITE_QSTASH_URL` / `VITE_QSTASH_TOKEN` | Opsiyonel | Hatırlatıcı zamanlama için Upstash QStash bilgileri |

### 3. Veritabanı Migration'larını Uygulayın

`supabase/migrations/` klasöründeki SQL dosyalarını Supabase Dashboard (**SQL Editor**) veya Supabase CLI üzerinden çalıştırarak tabloları ve RLS politikalarını oluşturun:

- `20260806_user_fcm_tokens.sql`
- `20261116_projects_learnings_and_task_extensions.sql`
- `20261119_routines_and_routine_logs.sql`

### 4. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

---

## Kullanılabilir Komutlar

```bash
npm run dev        # Geliştirme sunucusunu başlatır (http://localhost:5173)
npm run build      # Üretim (production) + PWA derlemesini oluşturur
npm run preview    # Üretim derlemesini yerelde önizler
npm run lint       # Oxlint ile statik kod analizi çalıştırır
npx tsc --noEmit   # TypeScript tip kontrolünü çalıştırır
```

---

## Lisans

Bu proje kişisel portföy ve açık kaynak paylaşım amacıyla geliştirilmiştir.
