# HEYTGAH ev tekstili kataloğu

Node.js 24 ile `npm ci` ve `npm run dev` çalıştırın. Üretim derlemesi için `npm run build` kullanın.

## Marka ve katalog

- Marka adı, logo yolu ve örnek katalog bildirimi `lib/site.ts` içinde.
- Ürünler, kategoriler ve iki dildeki ürün bilgileri `lib/catalog.ts` içinde.
- Görseller `public/images` altında. Örnek fotoğrafları marka fotoğraflarıyla değiştirin ve örnek katalog bildirimini kapatın.

## Vercel

Projeyi Next.js olarak içe aktarın. Vercel proje ayarlarına `SITE_URL` ve ülke koduyla birlikte `WHATSAPP_NUMBER` ekleyin. Önizleme için bu ayarları `.env.local` içine yazabilirsiniz. Örnek değişkenler `.env.example` içinde. Değişikliklerden sonra yeniden derleyin.
