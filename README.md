# İsmail Okutucu — kişisel sayfa

Yayında: https://ismolatta.github.io

Düz HTML/CSS/JS, derleme yok. `main` dalına push'lanan her şey 1–2 dakika içinde GitHub Pages'te yayına girer.

## Dosyalar
| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa iskeleti, WFJ kartı, Career zaman çizelgesi, Contact, meta / paylaşım etiketleri |
| `config.js` | IMDb, LinkedIn ve Pinterest profil linkleri, favori filmler/diziler, IMDb listeleri, Spotify kullanıcısı, ilk çalan liste, en çok beğenilen 20 sanatçı |
| `playlists.js` | Spotify listeleri (sekme → grup → `[id, ad, kapak]`) |
| `main.js` | Film & TV ve Music bölümlerini `config.js` / `playlists.js`'ten çizer |
| `style.css` | Tüm stiller |
| `assets/` | `io-icon.svg` (sekme ikonu, İO monogramı), `apple-touch-icon.png` (ana ekran ikonu, aynı monogram), WFJ amblemi `wfj-emblem.svg`, paylaşım görseli `og.png` (1200×630), `career/` altında okul ve şirket logoları |

## Sık güncellemeler
- **Yeni Spotify listesi:** `playlists.js`'te ilgili gruba `['<playlist id>', 'Ad', '<kapak>']` satırı ekle. ID, liste linkindeki `open.spotify.com/playlist/<id>` kısmı; kapak, `open.spotify.com/oembed?url=<liste linki>` → `thumbnail_url` içindeki `/image/<kapak>` kısmı.
- **Music → Artists:** `config.js` → `artists`. Takip edilen sanatçılardan, Liked Songs'ta en çok şarkısı olan ilk 20; elle güncellenir (sayım tarihi dosyadaki yorumda). Fotoğraf ID'si `open.spotify.com/oembed?url=<sanatçı linki>` → `thumbnail_url` içindeki `/image/<id>` kısmı.
- **Favori film/dizi ya da IMDb listesi:** `config.js` → `favorites` / `lists`. Poster ID'si, IMDb resim adresindeki `m.media-amazon.com/images/M/<id>._V1_…` kısmı.
- **Career:** `index.html` → `#career` içindeki `<li class="step">` blokları. Logo `assets/career/`'a; etiket `stepTag edu` (Education) ya da `stepTag work` (Experience).
- **Contact:** e-posta adresi `index.html` → `#contact` içindeki `mailto:` linkinde (hem `href` hem görünen metin).
- **WFJ istatistikleri** (7,000+, 500+, 24 hikâye): `index.html` içinde elle yazılı.

## Yerelde bakmak
`./serve.ps1` çalıştır, sonra http://localhost:5050 adresini aç. Port sabit: **5050**.

## Kendi alan adı
Settings → Pages → Custom domain'den bağlanabilir. Bağlarsan `index.html`'deki `canonical`, `og:url` ve `og:image` adreslerini yeni alan adına göre güncelle.
