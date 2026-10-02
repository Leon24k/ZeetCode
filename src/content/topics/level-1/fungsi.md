---
title: Fungsi
summary: Membungkus langkah-langkah kerja menjadi satu perintah yang bisa dipanggil berulang kali.
analogy: Resep masakan
---

Pada materi ini, kamu akan mempelajari:

- apa itu fungsi dan mengapa fungsi penting,
- cara membuat fungsi dengan `def`,
- perbedaan parameter dan argumen,
- perbedaan `return` dan `print()`,
- cara memberi nilai bawaan pada parameter,
- cara memanggil fungsi dari dalam fungsi lain.

## Analogi: resep masakan

Coba bayangkan resep nasi goreng di buku masak. Resep itu berisi **bahan** yang dibutuhkan dan **langkah-langkah** memasaknya. Setelah semua langkah selesai, kamu mendapatkan **hasil**, yaitu sepiring nasi goreng.

Resep tersebut cukup ditulis satu kali, tetapi bisa dipakai berkali-kali. Kamu juga bisa mengganti bahannya. Gunakan telur untuk nasi goreng telur, atau ayam untuk nasi goreng ayam. Langkahnya tetap sama.

**Fungsi** bekerja dengan cara yang sama:

- **Parameter** adalah bahan yang dibutuhkan.
- **Isi fungsi** adalah langkah-langkahnya.
- **Nilai yang dikembalikan** (`return`) adalah hasilnya.

Sebenarnya, kamu sudah sering memakai fungsi tanpa menyadarinya. `print()`, `len()`, `int()`, dan `range()` adalah fungsi bawaan Python. Kali ini, kamu akan belajar membuat fungsimu sendiri.

## Membuat fungsi dengan def

Fungsi dibuat dengan kata kunci `def`, diikuti nama fungsi, tanda kurung berisi parameter, dan titik dua.

```python
def sapa(nama):
    pesan = f"Halo, {nama}!"
    return pesan
```

Kode di atas baru **mendefinisikan** fungsi. Python belum menjalankan apa pun. Untuk menjalankannya, kamu perlu **memanggil** fungsi tersebut.

```python
hasil = sapa("Sari")
print(hasil)  # Halo, Sari!

print(sapa("Budi"))  # Halo, Budi!
```

## Parameter dan argumen

Dua istilah ini sering tertukar, padahal artinya berbeda:

- **Parameter** adalah nama variabel di dalam definisi fungsi, misalnya `nama` pada `def sapa(nama):`.
- **Argumen** adalah nilai yang kamu kirim saat memanggil fungsi, misalnya `"Sari"` pada `sapa("Sari")`.

Sebuah fungsi bisa memiliki lebih dari satu parameter. Saat dipanggil, argumen diisikan sesuai urutannya.

```python
def luas_persegi_panjang(panjang, lebar):
    return panjang * lebar

print(luas_persegi_panjang(4, 3))  # 12
```

Pada contoh di atas, `4` masuk ke `panjang` dan `3` masuk ke `lebar`.

## return dan print itu berbeda

Ini adalah bagian yang paling sering membingungkan pemula, jadi mari kita bahas pelan-pelan.

- `print()` hanya **menampilkan** teks ke layar. Nilainya tidak bisa dipakai lagi oleh kode lain.
- `return` **mengirim hasil** kembali ke bagian kode yang memanggil fungsi. Hasil tersebut bisa disimpan ke variabel, dihitung, atau dikirim ke fungsi lain.

Perhatikan perbedaannya:

```python
def tambah_print(a, b):
    print(a + b)

def tambah_return(a, b):
    return a + b

x = tambah_print(2, 3)   # layar menampilkan 5
print(x)                 # None, karena tidak ada yang dikembalikan

y = tambah_return(2, 3)  # tidak ada yang tampil
print(y * 10)            # 50, karena nilainya bisa dipakai lagi
```

Fungsi yang tidak memiliki `return` akan otomatis mengembalikan `None`. Itulah sebabnya, di soal latihan ZeetCode, hasil harus dikirim dengan `return`. Sistem test memeriksa nilai yang dikembalikan, bukan teks yang ditampilkan.

Satu hal lagi: `return` juga **menghentikan** fungsi saat itu juga. Kode di bawah `return` tidak akan dijalankan.

## Parameter dengan nilai bawaan

Kamu bisa memberi nilai bawaan (*default*) pada parameter. Jika argumen untuk parameter tersebut tidak dikirim, nilai bawaannya yang digunakan.

```python
def harga_akhir(harga, diskon=0):
    return harga - harga * diskon // 100

print(harga_akhir(50000))      # 50000, diskon memakai nilai bawaan 0
print(harga_akhir(50000, 10))  # 45000
```

Parameter dengan nilai bawaan harus ditulis **setelah** parameter yang tidak memiliki nilai bawaan.

## Variabel di dalam fungsi

Variabel yang dibuat di dalam fungsi hanya bisa dipakai di dalam fungsi tersebut. Variabel ini disebut **variabel lokal**.

```python
def hitung():
    hasil = 10
    return hasil

hitung()
print(hasil)  # NameError: name 'hasil' is not defined
```

Jika kamu ingin memakai hasil dari sebuah fungsi, simpan nilai yang dikembalikan ke variabel: `hasil = hitung()`.

## Memanggil fungsi dari fungsi lain

Fungsi bisa memanggil fungsi lain. Dengan cara ini, masalah besar bisa dipecah menjadi bagian-bagian kecil yang lebih mudah dikerjakan.

```python
def subtotal(harga, jumlah):
    return harga * jumlah

def total_dengan_pajak(harga, jumlah):
    sebelum_pajak = subtotal(harga, jumlah)
    pajak = sebelum_pajak * 10 // 100
    return sebelum_pajak + pajak

print(total_dengan_pajak(15000, 2))  # 33000
```

Setiap fungsi hanya mengurus satu tugas. Kode seperti ini lebih mudah dibaca, diuji, dan diperbaiki jika ada kesalahan.

## Kesalahan yang sering terjadi

- **Menggunakan `print` alih-alih `return`.** Fungsi akan mengembalikan `None`, sehingga test gagal.
- **Lupa memanggil fungsi.** Menulis `def` saja belum menjalankan apa pun.
- **Lupa tanda kurung saat memanggil.** `sapa` (tanpa kurung) tidak menjalankan fungsi. Tulis `sapa("Sari")`.
- **Jumlah argumen tidak sesuai.** Memanggil `luas_persegi_panjang(4)` menghasilkan `TypeError` karena fungsi tersebut membutuhkan dua argumen.
- **`return` terlalu awal.** Kode di bawah `return` tidak akan pernah dijalankan.

## Rangkuman

- Fungsi membungkus langkah-langkah kerja menjadi satu perintah yang bisa dipanggil berulang kali.
- Buat fungsi dengan `def nama(parameter):`, lalu panggil dengan `nama(argumen)`.
- `return` mengirim hasil dan menghentikan fungsi. `print()` hanya menampilkan teks.
- Fungsi tanpa `return` mengembalikan `None`.
- Parameter bisa diberi nilai bawaan, misalnya `diskon=0`.
- Pecah masalah besar menjadi beberapa fungsi kecil yang saling memanggil.

Saatnya berlatih membuat fungsimu sendiri.
