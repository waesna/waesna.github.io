# White Box — siber güvenlik tanıtım sitesi

Statik site. Derleme adımı ve bağımlılık **yok**.

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sayfanın içeriği |
| `assets/style.css` | Tek stil dosyası (fontlar ve renkler en üstte) |
| `assets/img/` | Fotoğraflar (Unsplash, ücretsiz lisans), her biri 1000 ve 2200 px |
| `assets/fonts/` | Big Shoulders Display + Atkinson Hyperlegible (SIL OFL, yerelde) |
| `assets/whitebox-logo.svg` | Logo, `White Box.cdr` dosyasından vektör olarak çıkarıldı |
| `404.html` | Hatalı adreslerde çıkan sayfa |

## Yayınlama (GitHub Pages)

Adres: `https://whiteboxcybersecurity.github.io`. GitHub kuruluşunun adı
**whiteboxcybersecurity**, depo adı **whiteboxcybersecurity.github.io** olmalı.
Değişiklikleri `main` dalına gönderince site birkaç dakika içinde güncellenir.

## Yerelde önizleme

```bash
python3 -m http.server 8080
```
