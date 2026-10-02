---
title: Kenalan dengan Python
summary: "Langkah pertama: memahami apa itu program, menulis kode pertamamu, dan mengenal cara kerja soal latihan."
analogy: Memberi instruksi kepada asisten yang sangat patuh
---

Pada materi ini, kamu akan mempelajari:

- apa itu program dan mengapa kita belajar Python,
- cara menampilkan tulisan dengan `print()`,
- perbedaan teks dan angka,
- cara menulis komentar,
- cara menggabungkan teks,
- cara mengerjakan soal latihan di ZeetCode.

Kamu tidak perlu pengalaman apa pun untuk memulai. Cukup baca pelan-pelan dan coba setiap contohnya.

## Analogi: asisten yang sangat patuh

Bayangkan kamu punya seorang asisten yang sangat rajin dan sangat patuh. Ia bisa mengerjakan apa saja dengan cepat dan tidak pernah lelah. Namun, ada satu kekurangannya: ia **tidak bisa menebak maksudmu**. Ia hanya melakukan persis apa yang kamu tulis, langkah demi langkah, dari atas ke bawah.

Jika kamu menulis "Beli gula 1 kg", ia akan membeli gula 1 kg. Jika kamu salah tulis menjadi "Beli gul 1 kg", ia akan bingung dan berhenti, karena ia tidak tahu apa itu "gul".

Komputer bekerja persis seperti asisten tersebut. **Program** adalah kumpulan instruksi yang kamu tulis untuk komputer. **Python** adalah salah satu bahasa yang bisa digunakan untuk menulis instruksi itu.

## Mengapa Python?

Python banyak dipilih sebagai bahasa pertama karena:

- **Mudah dibaca.** Kode Python terlihat hampir seperti kalimat bahasa Inggris sederhana.
- **Banyak dipakai.** Python digunakan untuk analisis data, kecerdasan buatan, otomatisasi, aplikasi web, dan banyak lagi.
- **Populer di wawancara kerja.** Banyak perusahaan mengizinkan kandidat mengerjakan soal coding dengan Python.

## Program pertamamu: print()

Perintah paling sederhana di Python adalah `print()`. Perintah ini menampilkan tulisan ke layar.

```python
print("Halo, Dunia!")
```

Hasilnya:

```
Halo, Dunia!
```

Perhatikan bagian-bagiannya:

- `print` adalah nama perintahnya.
- Tanda kurung `( )` membungkus apa yang ingin ditampilkan.
- Tanda kutip `" "` menandakan bahwa isinya adalah **teks**.

Python menjalankan instruksi **dari atas ke bawah**, satu baris demi satu baris.

```python
print("Selamat pagi!")
print("Hari ini kita belajar Python.")
print("Semangat!")
```

Hasilnya:

```
Selamat pagi!
Hari ini kita belajar Python.
Semangat!
```

## Teks dan angka itu berbeda

Di Python, teks harus diapit tanda kutip. Kamu boleh memakai kutip ganda `"..."` atau kutip tunggal `'...'`. Sementara itu, angka ditulis tanpa tanda kutip.

```python
print("Bandung")  # teks
print(2026)       # angka
print(7 + 3)      # 10, karena Python menghitungnya
print("7 + 3")    # 7 + 3, karena ini teks, bukan perhitungan
```

Dua baris terakhir menunjukkan perbedaan penting. Tanpa tanda kutip, `7 + 3` dihitung menjadi `10`. Dengan tanda kutip, `"7 + 3"` hanya dianggap sebagai tulisan biasa.

Python juga bisa digunakan seperti kalkulator:

```python
print(15000 + 3000)  # 18000  penjumlahan
print(50000 - 32000) # 18000  pengurangan
print(4 * 12000)     # 48000  perkalian (menggunakan tanda bintang)
print(10 / 4)        # 2.5    pembagian (menggunakan garis miring)
```

Perhatikan bahwa perkalian ditulis dengan `*`, bukan `x`, dan pembagian ditulis dengan `/`, bukan `:`. Operator hitung lainnya akan dibahas lebih lengkap di topik Operator & Ekspresi.

## Komentar: catatan untuk manusia

Semua tulisan setelah tanda pagar `#` disebut **komentar**. Python mengabaikan komentar sepenuhnya. Komentar hanya ditujukan untuk manusia yang membaca kode, termasuk dirimu sendiri di masa depan.

```python
# Program ini menampilkan sapaan
print("Halo!")  # komentar juga boleh ditulis di akhir baris
```

Gunakan komentar untuk menjelaskan **mengapa** sebuah kode ditulis, terutama jika maksudnya tidak langsung terlihat.

## Menggabungkan teks

Teks bisa digabungkan dengan tanda `+`.

```python
print("Halo, " + "Sari" + "!")  # Halo, Sari!
```

Perhatikan spasi setelah koma pada `"Halo, "`. Python tidak menambahkan spasi secara otomatis. Jika spasinya lupa ditulis, hasilnya menjadi `Halo,Sari!`.

Ada satu hal yang perlu diingat: teks **tidak bisa** langsung digabungkan dengan angka.

```python
print("Umur saya " + 19)  # TypeError
```

Cara mengatasinya akan kamu pelajari di topik Variabel & Tipe Data.

## Error itu normal

Saat belajar coding, kamu pasti akan sering bertemu **error**. Ini sangat wajar, bahkan programmer berpengalaman pun mengalaminya setiap hari. Error adalah cara Python memberi tahu bahwa ada instruksi yang tidak ia pahami.

```python
print("Halo)
```

Kode di atas lupa menutup tanda kutip, sehingga Python menampilkan `SyntaxError`. Di ZeetCode, setiap error akan dijelaskan dengan bahasa yang mudah dipahami, lengkap dengan baris yang bermasalah. Baca penjelasannya, perbaiki kodenya, lalu jalankan lagi.

## Cara mengerjakan soal di ZeetCode

Setiap soal latihan sudah menyiapkan sebuah **fungsi** untukmu. Bentuknya kurang lebih seperti ini:

```python
def salam():
    # tulis kode kamu di sini
    pass
```

Kamu akan mempelajari fungsi secara lengkap di topik Fungsi. Untuk sekarang, cukup pahami tiga aturan berikut:

1. **Tulis kodemu di dalam fungsi**, yaitu di baris yang menjorok ke dalam. Ganti baris `pass` dengan kodemu.
2. **Kirim hasilnya dengan `return`**, bukan `print()`. Sistem test memeriksa nilai yang kamu kembalikan.
3. **Klik Jalankan.** Sistem akan menguji fungsimu, lalu menampilkan test mana yang lulus dan mana yang gagal.

Contohnya, jika soal meminta fungsi yang mengembalikan teks `"Halo, Dunia!"`, jawabannya adalah:

```python
def salam():
    return "Halo, Dunia!"
```

Perbedaan `return` dan `print()` sederhananya seperti ini. `print()` seperti **mengucapkan** jawaban dengan suara keras, sedangkan `return` seperti **menyerahkan** kertas jawaban kepada guru. Guru hanya bisa menilai jawaban yang diserahkan kepadanya.

Kamu boleh menjalankan kode sebanyak apa pun. Jika gagal, baca keterangannya, perbaiki, lalu coba lagi. Jika masih bingung, buka petunjuk satu per satu.

## Kesalahan yang sering terjadi

- **Lupa tanda kutip pada teks.** `print(Halo)` menghasilkan `NameError` karena Python mengira `Halo` adalah nama sesuatu.
- **Tanda kutip tidak berpasangan.** `print("Halo')` menghasilkan `SyntaxError`. Gunakan jenis kutip yang sama di awal dan akhir.
- **Huruf besar-kecil tertukar.** `Print("Halo")` menghasilkan error. Perintah Python peka huruf besar-kecil, jadi tulis `print`.
- **Lupa spasi saat menggabungkan teks.** `"Halo," + "Sari"` menghasilkan `Halo,Sari`.
- **Menggunakan `print` di soal latihan.** Hasil harus dikirim dengan `return`.

## Rangkuman

- Program adalah kumpulan instruksi untuk komputer. Python menjalankannya dari atas ke bawah.
- `print()` menampilkan tulisan ke layar.
- Teks diapit tanda kutip, sedangkan angka ditulis tanpa tanda kutip.
- Tulisan setelah `#` adalah komentar dan diabaikan oleh Python.
- Teks bisa digabungkan dengan `+`. Perhatikan spasinya.
- Error itu normal. Baca penjelasannya, perbaiki, lalu coba lagi.
- Di soal latihan, tulis kode di dalam fungsi dan kirim hasilnya dengan `return`.

Selamat, kamu sudah menyelesaikan materi pertama! Sekarang, coba kerjakan latihan di bawah ini.
