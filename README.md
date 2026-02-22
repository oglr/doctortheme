# Doctor2 - Modern Doktor Teması

Bootstrap tabanlı, modern, responsive, sade ve çok sayfalı doktor/sağlık teması.

## Proje Özeti

Bu proje, tek sayfa olmayan bir sağlık temasıdır. Sayfalar arası tutarlı tasarım dili, SEO odaklı yapı, çoklu dil desteği ve chatbot asistan içerir.

## Sayfalar

- `index.html` - Ana sayfa, hero alanı ve hızlı randevu
- `hakkimda.html` - Hakkımızda
- `tedaviler.html` - Tedavi içerikleri
- `estetik.html` - Estetik genel sayfası
- `estetik-detay.html` - Estetik detay (burun estetiği, TOC, before/after slider)
- `iletisim.html` - İletişim
- `randevu.html` - Randevu formu

## Öne Çıkan Özellikler

- Responsive tasarım (Bootstrap 5)
- Çok sayfalı yapı
- Ayrı varlık klasörleri: `css/` ve `js/`
- Hızlı randevu akışı (GSM odaklı)
- Estetik detay sayfasında sürgülü öncesi/sonrası karşılaştırma
- TOC (içindekiler) ve anchor tabanlı içerik navigasyonu
- Çoklu dil desteği (TR/EN/DE/AR)
- Yüzen chatbot asistan
- Güçlü SEO temeli:
- Sayfa bazlı meta title/description
- Canonical, Open Graph, Twitter meta
- JSON-LD schema
- `robots.txt` ve `sitemap.xml`

## Teknolojiler

- HTML5
- CSS3
- JavaScript (vanilla)
- Bootstrap 5.3.3 (CDN)
- Bootstrap Icons (CDN)
- Google Fonts (CDN)

## Proje Yapısı

```text
doctor2/
  aix/
    backups/
    scripts/
      create_backup.ps1
    backup_policy.aix
    context_memory.aix
    dialog_log.aix
    walkthrough.aix
  css/
    style.css
  js/
    main.js
  estetik-detay.html
  estetik.html
  hakkimda.html
  iletisim.html
  index.html
  randevu.html
  robots.txt
  sitemap.xml
```

## Local Çalıştırma

Bu proje statik bir web projesidir.

1. Proje klasörünü açın.
2. `index.html` dosyasını tarayıcıda açın.
3. Tercihen bir local server kullanın (örn. VS Code Live Server).

## SEO Notu

Deploy sonrası aşağıdaki alanları kendi domaininize göre güncelleyin:

- `canonical` URL değerleri
- Open Graph görsel URL'leri
- `sitemap.xml` içindeki bağlantılar

## AIX Süreç Dosyaları

Projede bağlam sürekliliği için `aix/` klasörü kullanılır:

- `aix/walkthrough.aix` - Proje walkthrough ve kararlar
- `aix/context_memory.aix` - Kalıcı ihtiyaçlar ve son durum
- `aix/dialog_log.aix` - Prompt/cevap geçmişi
- `aix/backup_policy.aix` - Yedekleme politikası

Majör değişikliklerde yedek:

```powershell
powershell -ExecutionPolicy Bypass -File aix/scripts/create_backup.ps1 -Reason "major-change"
```

Yedek dosyaları:

- `aix/backups/backup_yyyyMMdd_HHmmss_reason.zip`

## Lisans

Bu repo için lisans henüz tanımlanmadı. 

Onur GÜLER