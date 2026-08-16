# Halil Portfolio

React tabanli, TR/EN dil destekli kisisel portfolyo sitesi. GitHub Pages uzerinde ucretsiz yayinlanir.

## Ozellikler

- React + Vite
- Turkce / Ingilizce dil gecisi
- Proje kartlari (demo, kaynak kod, durum etiketleri)
- GitHub Actions ile otomatik deploy

## Gereksinimler

- [Node.js LTS](https://nodejs.org/) (v20+)

## Yerel calistirma

```bash
npm install
npm run dev
```

Tarayicida acin: `http://localhost:5173`

## Projeleri duzenleme

Projeler `src/data/projects.js` dosyasindadir. Her proje icin:

- Baslik ve aciklama (`tr` / `en`)
- Teknoloji etiketleri
- Durum: `live`, `wip`, `archived`
- Demo ve GitHub baglantilari

## GitHub Pages'e yayinlama (kisa adres)

Siteye sadece su adresten ulasmak icin:

```
https://KULLANICI_ADINIZ.github.io
```

GitHub'da repo adi **tam olarak** su formatta olmali:

```
KULLANICI_ADINIZ.github.io
```

Ornek: GitHub kullanici adiniz `halil` ise repo adi `halil.github.io`, site adresi `https://halil.github.io` olur.

### Adimlar

1. GitHub'da yeni bir **public** repo olusturun: `KULLANICI_ADINIZ.github.io`
2. Projeyi GitHub'a push edin:

```bash
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADINIZ/KULLANICI_ADINIZ.github.io.git
git push -u origin main
```

3. Repo **Settings > Pages** bolumune gidin
4. **Build and deployment > Source** olarak **GitHub Actions** secin
5. Bir dakika icinde site yayinlanir:

```
https://KULLANICI_ADINIZ.github.io/
```

## Ozel domain (istege bagli)

GitHub Pages ayarlarindan custom domain ekleyebilirsiniz (or. `halil.dev`). `vite.config.js` icindeki `base: '/'` ayari buna uygun.

## Lisans

Kisisel kullanim icin ozgurce duzenleyebilirsiniz.
