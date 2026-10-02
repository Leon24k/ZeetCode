---
title: Loop (for & while)
summary: Mengulang pekerjaan yang sama tanpa harus menulis kode berkali-kali.
analogy: Kasir yang memindai belanjaan satu per satu
---

Pada materi ini, kamu akan mempelajari:

- cara mengulang kode dengan `for`,
- cara membuat deretan angka dengan `range()`,
- pola akumulasi dan pola penghitung,
- cara mengulang selama syarat terpenuhi dengan `while`,
- cara menghentikan atau melewati putaran dengan `break` dan `continue`.

## Analogi: kasir yang memindai belanjaan

Coba perhatikan kasir di minimarket. Ia mengambil satu barang, memindainya, lalu menaruhnya ke kantong. Setelah itu, ia mengambil barang berikutnya dan melakukan hal yang sama. Proses ini terus berulang sampai keranjang kosong.

Kasir tidak butuh instruksi baru untuk setiap barang. Ia cukup tahu satu langkah yang perlu diulang, lalu menerapkannya pada semua barang.

Di dalam pemrograman, pengulangan seperti ini disebut **loop** atau **perulangan**.

## Perulangan dengan for

`for` digunakan untuk mengambil data satu per satu dari sekumpulan data, lalu menjalankan kode yang sama untuk setiap data tersebut.

```python
belanjaan = ["sabun", "roti", "susu"]

for barang in belanjaan:
    print("Memindai", barang)
```

Hasilnya:

```
Memindai sabun
Memindai roti
Memindai susu
```

Cara membacanya: "untuk setiap `barang` di dalam `belanjaan`, jalankan kode di bawahnya." Variabel `barang` akan berisi `"sabun"` pada putaran pertama, `"roti"` pada putaran kedua, dan seterusnya.

Seperti `if`, baris `for` diakhiri titik dua `:`, dan kode yang diulang ditulis menjorok ke dalam.

## Membuat deretan angka dengan range()

Jika kamu ingin mengulang sebanyak jumlah tertentu, gunakan `range()`.

```python
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4
```

Perhatikan bahwa `range(5)` dimulai dari **0** dan berhenti **sebelum** 5. Berikut beberapa variasi penulisannya:

| Penulisan         | Deretan angka   |
| ----------------- | --------------- |
| `range(5)`        | 0, 1, 2, 3, 4   |
| `range(1, 6)`     | 1, 2, 3, 4, 5   |
| `range(0, 10, 2)` | 0, 2, 4, 6, 8   |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1   |

Angka pertama adalah titik awal, angka kedua adalah batas (tidak ikut dihitung), dan angka ketiga adalah langkahnya.

## Pola akumulasi: menjumlahkan semuanya

Salah satu pola yang paling sering dipakai adalah **akumulasi**. Kamu menyiapkan sebuah variabel dengan nilai awal, lalu menambahkannya sedikit demi sedikit di setiap putaran.

```python
harga = [5000, 12000, 3000]
total = 0

for h in harga:
    total = total + h  # bisa disingkat menjadi total += h

print(total)  # 20000
```

Mari kita lihat apa yang terjadi di setiap putaran:

| Putaran | `h`    | `total` setelahnya |
| ------- | ------ | ------------------ |
| awal    | -      | 0                  |
| 1       | 5000   | 5000               |
| 2       | 12000  | 17000              |
| 3       | 3000   | 20000              |

Kuncinya ada pada nilai awal. Variabel `total` harus dibuat **sebelum** perulangan dimulai. Jika ditulis di dalam perulangan, nilainya akan kembali menjadi 0 di setiap putaran.

## Pola penghitung: menggabungkan for dan if

Perulangan juga bisa digabungkan dengan kondisi. Misalnya, kamu ingin menghitung berapa siswa yang lulus.

```python
nilai = [80, 65, 90, 70, 75]
jumlah_lulus = 0

for n in nilai:
    if n >= 75:
        jumlah_lulus += 1

print(jumlah_lulus)  # 3
```

Perhatikan indentasinya. `if` berada di dalam `for`, dan `jumlah_lulus += 1` berada di dalam `if`. Jadi, penghitung hanya bertambah saat syaratnya terpenuhi.

## Perulangan dengan while

Berbeda dengan `for`, `while` terus mengulang **selama syaratnya bernilai `True`**. Perulangan ini cocok digunakan saat kamu tidak tahu pasti berapa kali pengulangan dibutuhkan.

Contohnya, kamu menabung Rp50.000 setiap bulan dan ingin tahu berapa bulan yang dibutuhkan untuk mencapai Rp300.000.

```python
tabungan = 0
bulan = 0

while tabungan < 300000:
    tabungan += 50000
    bulan += 1

print(bulan)  # 6
```

Ada satu hal yang wajib diperhatikan saat menggunakan `while`: **pastikan syaratnya suatu saat menjadi `False`**. Jika `tabungan += 50000` lupa ditulis, nilai `tabungan` tidak pernah berubah, sehingga perulangan berjalan selamanya. Kondisi ini disebut **infinite loop**. Di ZeetCode, kode yang berjalan lebih dari 5 detik akan dihentikan secara otomatis.

## Menghentikan dan melewati putaran

Ada dua kata kunci yang bisa mengatur jalannya perulangan:

- `break` menghentikan perulangan saat itu juga.
- `continue` melewati sisa kode di putaran saat ini, lalu langsung lanjut ke putaran berikutnya.

```python
for angka in [3, 8, -1, 5]:
    if angka < 0:
        break          # berhenti saat bertemu angka negatif
    print(angka)       # 3, 8
```

```python
for angka in [3, 8, -1, 5]:
    if angka < 0:
        continue       # lewati angka negatif
    print(angka)       # 3, 8, 5
```

## Kesalahan yang sering terjadi

- **Nilai awal ditulis di dalam perulangan.** Variabel seperti `total = 0` harus ditulis sebelum `for`.
- **Salah memahami batas `range()`.** `range(1, 5)` menghasilkan 1 sampai 4, bukan 1 sampai 5.
- **Infinite loop.** Pada `while`, pastikan ada nilai yang berubah di setiap putaran.
- **`return` di dalam perulangan.** Jika `return` ditulis di dalam `for`, fungsi akan langsung berhenti di putaran pertama. Tulis `return` setelah perulangan selesai, kecuali kamu memang ingin berhenti lebih awal.

## Rangkuman

- `for item in data:` mengambil data satu per satu dan menjalankan kode yang sama.
- `range(awal, batas, langkah)` membuat deretan angka. Batasnya tidak ikut dihitung.
- Pola akumulasi: siapkan nilai awal sebelum perulangan, lalu tambahkan di setiap putaran.
- `while syarat:` mengulang selama syarat bernilai `True`. Pastikan syarat tersebut bisa berubah.
- `break` menghentikan perulangan, sedangkan `continue` melewati putaran saat ini.

Sudah siap? Yuk, praktikkan perulangan pada latihan berikut.
