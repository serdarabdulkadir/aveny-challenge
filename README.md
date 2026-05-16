# Aveny — Proje Yönetim Paneli

Bu proje, Aveny bünyesinde geliştirilen dahili bir **proje yönetim panelidir.** Müşteri projelerini listelemek ve detaylarını görüntülemek amacıyla geliştirilmiştir.

## Kurulum

```bash
npm install
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

---

## 🚨 Görev

Bu repo sana devredildi. Bir önceki geliştirici projeyi yarım bıraktı.

Müşteri bugün aradı:

> _"Projeler sayfasına giriyorum, hiçbir şey göremiyorum. Bir projeye tıklayabildiğimde de hangisine tıklarsam aynısını görüyorum. Sekme başlığında da 'undefined | Aveny' yazıyor."_

Müşteri canlı kullanımda. **Acil.**

---

## Beklenen Çalışma Şekli

### Sayfa yapısı

```
/                 → Ana sayfa
/projects         → Proje listesi
/projects/[id]    → Proje detay sayfası
```

### Sekme başlıkları (metadata)

| Sayfa            | Beklenen `<title>`     |
| ---------------- | ---------------------- |
| `/`              | `Aveny`                |
| `/projects`      | `Projeler \| Aveny`    |
| `/projects/[id]` | `{Proje Adı} \| Aveny` |

Detay sayfasında ayrıca `description` metadata'sı da olmalı:

```
{Proje Adı} projesine ait detay bilgileri
```

### Detay sayfası davranışı

- `/projects/1` → 1 numaralı projeye ait bilgiler görünmeli
- `/projects/2` → 2 numaralı projeye ait bilgiler görünmeli
- Olmayan bir ID girilirse → kullanıcıya anlamlı bir "bulunamadı" mesajı gösterilmeli

---

## Teslim

1 Saatlik süre dolduğunda yanına şunu ekle:

**3-5 cümlelik kısa not:**

- Ne buldun?
- Neden kaynaklanıyordu?
- Ne yaptın?

> Not kısmı en az kod kadar önemli.

---

## Kurallar

- Yapay zeka araçları kullanılamaz (ChatGPT, Claude, Copilot vb.)
- İnternet araştırması ve Next.js dokümantasyonu serbesttir
- Süre içinde ekiple iletişim kurulmaz. Kolay gelsin 🥂

---

### Teslim Notu

Projeler sayfasında listenin gelmediğini gördüm, bunun nedeni kodda listeyi göstermek için yazılan şartlı ifade ters yazılmışsın (length <= 0), onu iki dakikada düzelttim. Detay sayfasına girince de hep aynı proje geliyordu çünkü oraya ID'yi elle '1' diye yazmışsın, onu da id ye göre parametreden gelecek şekilde dinamik yaptım. Son olarak bu yeni Next.js versiyonunda params artık asenkron çalıştığı için sekme başlığı undefined görünüyordu, await kullanarak o sorunu da hallettim ve yaptığım düzenlemeler için kendimce açıklamalar ekledim. Şu an olmayan bir ID yazınca da hata vermiyor, adam akıllı bulunamadı diyor.