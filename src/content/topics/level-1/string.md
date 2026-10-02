---
title: String
summary: Mengolah teks, mulai dari mengambil huruf, mengubah format, sampai memecah kalimat menjadi kata-kata.
analogy: Kalung manik-manik huruf
---

Pada materi ini, kamu akan mempelajari:

- cara mengakses huruf di dalam teks dengan index dan slicing,
- method yang sering dipakai untuk mengubah format teks,
- cara mencari dan mengganti bagian teks,
- cara memecah teks menjadi list dan menggabungkannya kembali,
- cara menelusuri teks huruf demi huruf.

## Analogi: kalung manik-manik huruf

Pernah melihat gelang atau kalung manik-manik yang bertuliskan nama? Setiap manik berisi satu huruf, dan manik-manik itu disusun berurutan pada seutas tali.

**String** (teks) di Python bekerja dengan cara yang sama. String adalah deretan karakter yang tersusun berurutan. Karena berurutan, setiap karakter memiliki posisi, persis seperti elemen di dalam list.

Namun, ada satu perbedaan penting. Setelah kalung selesai dirangkai, kamu tidak bisa mengganti satu manik di tengahnya begitu saja. Kamu perlu merangkai kalung baru. String juga seperti itu: **isinya tidak bisa diubah**. Setiap operasi yang "mengubah" string sebenarnya menghasilkan string baru.

## Mengakses karakter dengan index dan slicing

Cara mengakses string sama seperti list. Index dimulai dari 0, dan index negatif menghitung dari belakang.

```python
kota = "Bandung"
#       0123456

print(kota[0])    # B
print(kota[-1])   # g
print(kota[0:4])  # Band
print(kota[-3:])  # ung
print(len(kota))  # 7
```

Ada satu trik slicing yang sering dipakai, yaitu `[::-1]` untuk membalik teks.

```python
print(kota[::-1])  # gnudnaB
```

Karena string tidak bisa diubah, kode berikut akan menghasilkan error.

```python
kota[0] = "b"  # TypeError: 'str' object does not support item assignment
```

## Mengubah format teks

Python menyediakan banyak method untuk mengolah teks. Semua method ini **mengembalikan string baru**, sehingga hasilnya perlu disimpan ke variabel.

```python
nama = "  sari wulandari  "

print(nama.strip())          # 'sari wulandari'      hapus spasi di awal dan akhir
print(nama.upper())          # '  SARI WULANDARI  '  huruf kapital semua
print(nama.lower())          # '  sari wulandari  '  huruf kecil semua
print(nama.strip().title())  # 'Sari Wulandari'      huruf pertama setiap kata kapital
```

Perhatikan contoh terakhir. Method bisa dipanggil secara berantai: hasil `.strip()` langsung diproses oleh `.title()`.

Kesalahan yang sering terjadi adalah memanggil method tanpa menyimpan hasilnya.

```python
nama = "sari"
nama.upper()   # hasilnya dibuang
print(nama)    # sari, tidak berubah

nama = nama.upper()
print(nama)    # SARI
```

## Mencari dan mengganti

```python
kalimat = "aku suka kopi, kamu suka teh"

print("kopi" in kalimat)               # True
print(kalimat.count("suka"))           # 2
print(kalimat.find("kamu"))            # 15, posisi awal kata "kamu"
print(kalimat.find("susu"))            # -1, tidak ditemukan
print(kalimat.replace("suka", "cinta"))
# aku cinta kopi, kamu cinta teh
print(kalimat.startswith("aku"))       # True
print(kalimat.endswith("teh"))         # True
```

## Memecah dan menggabungkan teks

Method `split()` memecah teks menjadi **list**. Tanpa argumen, teks dipecah berdasarkan spasi.

```python
kalimat = "belajar python itu seru"
kata = kalimat.split()
print(kata)  # ['belajar', 'python', 'itu', 'seru']
```

Kamu juga bisa menentukan pemisahnya sendiri.

```python
data = "Sari,19,Bandung"
print(data.split(","))  # ['Sari', '19', 'Bandung']
```

Kebalikan dari `split()` adalah `join()`. Method ini menggabungkan list berisi teks menjadi satu string, dengan pemisah yang kamu tentukan.

```python
kata = ["belajar", "python", "itu", "seru"]
print(" ".join(kata))  # belajar python itu seru
print("-".join(kata))  # belajar-python-itu-seru
```

Penulisan `join()` mungkin terlihat terbalik. Pemisahnya ditulis di depan, lalu list-nya dimasukkan ke dalam kurung.

## Menelusuri teks huruf demi huruf

Seperti list, string bisa ditelusuri dengan `for`. Setiap putaran memberikan satu karakter.

```python
jumlah_a = 0
for huruf in "nasi padang":
    if huruf == "a":
        jumlah_a += 1

print(jumlah_a)  # 4
```

Untuk memeriksa jenis karakter, ada beberapa method yang praktis:

- `"7".isdigit()` bernilai `True` jika semua karakternya angka.
- `"abc".isalpha()` bernilai `True` jika semua karakternya huruf.
- `"A".isupper()` dan `"a".islower()` memeriksa huruf kapital atau huruf kecil.

## Kesalahan yang sering terjadi

- **Lupa menyimpan hasil method.** `nama.upper()` tidak mengubah `nama`. Tulis `nama = nama.upper()`.
- **Mencoba mengubah satu karakter.** `teks[0] = "X"` menghasilkan error. Buat string baru, misalnya dengan slicing atau `replace()`.
- **Membandingkan teks tanpa menyamakan format.** `"Kopi" == "kopi"` bernilai `False`. Gunakan `.lower()` di kedua sisi jika huruf besar-kecil tidak penting.
- **Lupa spasi tersembunyi.** Teks dari input pengguna sering memiliki spasi di awal atau akhir. Gunakan `.strip()` terlebih dahulu.

## Rangkuman

- String adalah deretan karakter yang berurutan dan tidak bisa diubah.
- Akses karakter dengan index (`teks[0]`, `teks[-1]`) dan slicing (`teks[1:4]`, `teks[::-1]`).
- Method seperti `strip()`, `lower()`, `upper()`, `title()`, dan `replace()` menghasilkan string baru.
- Gunakan `in`, `count()`, dan `find()` untuk mencari bagian teks.
- `split()` memecah teks menjadi list, dan `join()` menggabungkannya kembali.
- Telusuri teks huruf demi huruf dengan `for huruf in teks:`.

Ini adalah topik terakhir di Level 1. Selesaikan latihannya, lalu kamu siap melanjutkan ke level berikutnya.
