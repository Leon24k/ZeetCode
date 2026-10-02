---
title: Operator & Ekspresi
summary: Menghitung dengan Python, mulai dari tambah-kurang sampai sisa bagi, pangkat, dan urutan operasi.
analogy: Kalkulator di HP yang bisa diprogram
---

Pada materi ini, kamu akan mempelajari:

- operator hitung yang tersedia di Python,
- perbedaan pembagian biasa (`/`) dan pembagian bulat (`//`),
- kegunaan operator sisa bagi (`%`),
- urutan pengerjaan operasi dan cara mengaturnya dengan tanda kurung,
- cara singkat memperbarui nilai variabel, seperti `+=`,
- cara membulatkan angka dengan `round()`.

## Analogi: kalkulator di HP yang bisa diprogram

Hampir semua orang pernah memakai kalkulator di HP untuk menghitung belanjaan atau membagi tagihan. Python bisa melakukan hal yang sama, bahkan lebih. Bedanya, perhitungan di Python bisa **disimpan**, **diulang**, dan **dipakai untuk data yang berbeda-beda**.

Bayangkan kamu harus menghitung diskon untuk 500 produk di sebuah toko online. Dengan kalkulator, kamu perlu mengetik ulang perhitungannya 500 kali. Dengan Python, rumusnya cukup ditulis satu kali.

Setiap perhitungan yang kamu tulis, seperti `harga * jumlah`, disebut **ekspresi**. Python menghitung ekspresi tersebut, lalu menghasilkan sebuah nilai.

## Operator hitung

Berikut operator hitung yang tersedia di Python.

| Operator | Nama            | Contoh    | Hasil |
| -------- | --------------- | --------- | ----- |
| `+`      | penjumlahan     | `7 + 3`   | `10`  |
| `-`      | pengurangan     | `7 - 3`   | `4`   |
| `*`      | perkalian       | `7 * 3`   | `21`  |
| `/`      | pembagian       | `7 / 2`   | `3.5` |
| `//`     | pembagian bulat | `7 // 2`  | `3`   |
| `%`      | sisa bagi       | `7 % 2`   | `1`   |
| `**`     | pangkat         | `2 ** 3`  | `8`   |

Empat operator pertama tentu sudah tidak asing. Mari kita bahas tiga operator terakhir lebih dalam.

## Pembagian biasa dan pembagian bulat

Operator `/` selalu menghasilkan angka desimal (`float`), bahkan jika hasilnya bulat.

```python
print(10 / 2)  # 5.0, bukan 5
print(10 / 4)  # 2.5
```

Operator `//` menghasilkan **pembagian bulat**. Bagian desimalnya dibuang, dan hasilnya dibulatkan ke bawah.

```python
print(10 // 4)  # 2
print(7 // 2)   # 3
```

Gunakan `//` saat hasil yang kamu butuhkan harus berupa bilangan bulat. Misalnya, berapa banyak kardus yang bisa diisi penuh, atau berapa jam dalam 135 menit.

## Sisa bagi

Operator `%` (dibaca "modulo") menghasilkan **sisa** dari sebuah pembagian.

```python
print(7 % 2)   # 1, karena 7 = 2 x 3 + 1
print(10 % 3)  # 1, karena 10 = 3 x 3 + 1
print(12 % 4)  # 0, karena 12 habis dibagi 4
```

Operator ini sering dipakai untuk dua hal:

1. **Memeriksa apakah sebuah bilangan habis dibagi.** Jika `angka % 2 == 0`, artinya angka tersebut genap.
2. **Memecah satuan**, terutama jika digabungkan dengan `//`.

Contohnya, ada 50 botol air mineral yang akan dimasukkan ke kardus berisi 12 botol.

```python
botol = 50
isi_kardus = 12

kardus_penuh = botol // isi_kardus  # 4
sisa_botol = botol % isi_kardus     # 2
```

Hasilnya, ada 4 kardus yang terisi penuh dan 2 botol yang tersisa.

## Pangkat

Operator `**` digunakan untuk perpangkatan.

```python
print(3 ** 2)     # 9, yaitu 3 x 3
print(2 ** 10)    # 1024
print(9 ** 0.5)   # 3.0, pangkat setengah sama dengan akar
```

## Urutan pengerjaan operasi

Python mengikuti urutan operasi yang sama dengan pelajaran matematika di sekolah:

1. tanda kurung `( )`,
2. pangkat `**`,
3. perkalian dan pembagian: `*`, `/`, `//`, `%`,
4. penjumlahan dan pengurangan: `+`, `-`.

Operasi dengan tingkat yang sama dikerjakan dari kiri ke kanan.

```python
print(2 + 3 * 4)    # 14, perkalian dikerjakan lebih dulu
print((2 + 3) * 4)  # 20, tanda kurung dikerjakan lebih dulu
```

Perbedaan kecil ini bisa membuat hasil perhitunganmu salah. Contohnya, menghitung rata-rata dari dua nilai:

```python
nilai_a = 80
nilai_b = 90

salah = nilai_a + nilai_b / 2    # 125.0, karena hanya nilai_b yang dibagi
benar = (nilai_a + nilai_b) / 2  # 85.0
```

Jika ragu, tambahkan tanda kurung. Tanda kurung tidak mengubah hasil yang sudah benar, tetapi membuat maksud kodemu lebih jelas.

## Cara singkat memperbarui variabel

Kamu sudah tahu cara memperbarui nilai variabel, misalnya `saldo = saldo + 5000`. Python menyediakan cara penulisan yang lebih singkat.

```python
saldo = 10000
saldo += 5000   # sama dengan saldo = saldo + 5000  → 15000
saldo -= 2000   # sama dengan saldo = saldo - 2000  → 13000
saldo *= 2      # sama dengan saldo = saldo * 2     → 26000
```

Penulisan seperti `+=` akan sangat sering kamu gunakan, terutama di dalam perulangan.

## Membulatkan angka

Hasil perhitungan desimal terkadang memiliki banyak angka di belakang koma. Gunakan `round()` untuk membulatkannya.

```python
print(round(3.14159, 2))  # 3.14, dua angka di belakang koma
print(round(2.7))         # 3, tanpa argumen kedua hasilnya bilangan bulat
```

Perlu kamu ketahui, perhitungan desimal di komputer kadang menghasilkan angka yang sedikit tidak tepat.

```python
print(0.1 + 0.2)  # 0.30000000000000004
```

Ini bukan kesalahan kodemu, melainkan cara komputer menyimpan angka desimal. Untuk keperluan tampilan, gunakan `round()`.

## Kesalahan yang sering terjadi

- **Menggunakan `x` untuk perkalian atau `:` untuk pembagian.** Gunakan `*` dan `/`.
- **Mengira `/` menghasilkan bilangan bulat.** `10 / 2` menghasilkan `5.0`. Gunakan `//` jika butuh bilangan bulat.
- **Lupa tanda kurung.** `a + b / 2` berbeda dengan `(a + b) / 2`.
- **Menggunakan `^` untuk pangkat.** Di Python, `^` bukan operator pangkat. Gunakan `**`.
- **Membagi dengan nol.** `10 / 0` atau `10 % 0` menghasilkan `ZeroDivisionError`.

## Rangkuman

- Operator hitung: `+`, `-`, `*`, `/`, `//`, `%`, dan `**`.
- `/` selalu menghasilkan desimal, sedangkan `//` menghasilkan pembagian bulat ke bawah.
- `%` menghasilkan sisa bagi. Gabungkan dengan `//` untuk memecah satuan.
- Urutan operasi: kurung, pangkat, kali-bagi, lalu tambah-kurang.
- `x += 1` adalah cara singkat untuk menulis `x = x + 1`.
- Gunakan `round(angka, digit)` untuk membulatkan angka.

Saatnya mempraktikkan berbagai operator ini di latihan berikut.
