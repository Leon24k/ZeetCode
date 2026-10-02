---
title: Harga Setelah Diskon
difficulty: sedang
patterns: [Operasi aritmatika, Persentase]
function: harga_diskon
starter: |
  def harga_diskon(harga, persen):
      # harga: harga awal barang
      # persen: besar diskon dalam persen, contoh 20 berarti 20%
      # Kembalikan harga setelah dipotong diskon (angka bulat).
      pass


  print(harga_diskon(100000, 20))
tests:
  - call: "harga_diskon(100000, 20)"
    expected: 80000
  - call: "harga_diskon(45000, 10)"
    expected: 40500
  - call: "harga_diskon(25000, 0)"
    expected: 25000
    label: tidak ada diskon
  - call: "harga_diskon(30000, 100)"
    expected: 0
    label: gratis
  - call: "harga_diskon(9999, 50)"
    expected: 5000
    label: potongan dibulatkan ke bawah
hints:
  - "Pisahkan soal ini menjadi dua langkah. Pertama, hitung besar potongannya. Kedua, kurangi harga awal dengan potongan tersebut."
  - "Besar potongan adalah `harga * persen // 100`. Gunakan `//` agar hasilnya tetap berupa angka bulat."
  - "Setelah mendapatkan potongan, kembalikan `harga - potongan`."
solution: |
  def harga_diskon(harga, persen):
      potongan = harga * persen // 100
      return harga - potongan
explanation: |
  Soal ini melatihmu memecah perhitungan menjadi langkah-langkah kecil dan menyimpan hasil sementara di variabel. Dengan variabel `potongan`, kode menjadi lebih mudah dibaca dan diperiksa.

  Mengapa perkaliannya dilakukan sebelum pembagian? Coba bandingkan untuk `harga = 9999` dan `persen = 50`:

  - `9999 * 50 // 100` menghasilkan `4999`, sehingga harga akhirnya `5000`.
  - `9999 // 100 * 50` menghasilkan `4950`, karena bagian desimalnya sudah terbuang lebih dulu.

  Urutan operasi bisa memengaruhi hasil. Sebagai patokan, lakukan perkalian terlebih dahulu sebelum pembagian bulat.
---

Sebuah toko online sedang mengadakan promo akhir bulan. Setiap barang mendapat potongan harga dalam persen. Kamu diminta membuat fungsi untuk menghitung harga akhir yang harus dibayar pembeli.

### Tugas kamu

Lengkapi fungsi `harga_diskon(harga, persen)` dengan ketentuan berikut:

- `harga` adalah harga awal barang.
- `persen` adalah besar diskon, misalnya `20` berarti 20%.
- Besar potongan dihitung dari `harga × persen ÷ 100`, lalu **dibulatkan ke bawah**.
- Kembalikan harga setelah dikurangi potongan, dalam bentuk angka bulat.

### Contoh

```python
harga_diskon(100000, 20)  # potongan 20000, harga akhir 80000
harga_diskon(45000, 10)   # potongan 4500, harga akhir 40500
```
