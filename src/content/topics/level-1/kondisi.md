---
title: Kondisi (if/else)
summary: Membuat program mengambil keputusan, seperti memilih jalan berbeda tergantung keadaannya.
analogy: Lampu lalu lintas di perempatan
---

Pada materi ini, kamu akan mempelajari:

- cara membandingkan dua nilai,
- cara membuat keputusan dengan `if`, `elif`, dan `else`,
- cara menggabungkan beberapa syarat dengan `and`, `or`, dan `not`,
- pentingnya indentasi dan urutan pemeriksaan.

## Analogi: lampu lalu lintas di perempatan

Setiap kali sampai di perempatan, pengendara motor mengambil keputusan berdasarkan warna lampu:

- Jika lampu **hijau**, ia jalan terus.
- Jika lampu **kuning**, ia bersiap berhenti.
- Selain itu (lampu **merah**), ia berhenti.

Program juga sering perlu mengambil keputusan seperti ini. Misalnya, jika nilai ujian di atas 75, tampilkan "Lulus". Jika tidak, tampilkan "Remedial". Di Python, keputusan semacam ini ditulis dengan **kondisi**.

## Membandingkan dua nilai

Sebelum membuat keputusan, kamu perlu cara untuk membandingkan nilai. Hasil perbandingan selalu bertipe `bool`, yaitu `True` atau `False`.

```python
print(80 > 75)    # True   lebih besar dari
print(60 < 75)    # True   lebih kecil dari
print(75 >= 75)   # True   lebih besar dari atau sama dengan
print(70 <= 65)   # False  lebih kecil dari atau sama dengan
print(5 == 5)     # True   sama dengan
print(5 != 3)     # True   tidak sama dengan
```

Perhatikan perbedaan `=` dan `==`. Tanda `=` digunakan untuk **menyimpan** nilai ke variabel, sedangkan `==` digunakan untuk **membandingkan** dua nilai.

## Membuat keputusan dengan if

Struktur paling sederhana adalah `if`. Kode di dalamnya hanya dijalankan jika syaratnya bernilai `True`.

```python
nilai = 82

if nilai >= 75:
    print("Selamat, kamu lulus!")

print("Program selesai.")
```

Ada dua hal yang wajib diperhatikan:

1. Baris `if` diakhiri dengan **titik dua** `:`.
2. Kode yang termasuk di dalam `if` ditulis **menjorok ke dalam** (biasanya 4 spasi). Jorokan ini disebut **indentasi**.

Pada contoh di atas, `print("Program selesai.")` tidak menjorok, sehingga selalu dijalankan, apa pun nilainya.

## Dua pilihan: if dan else

Jika ada hal yang perlu dilakukan saat syarat **tidak** terpenuhi, tambahkan `else`.

```python
nilai = 60

if nilai >= 75:
    print("Lulus")
else:
    print("Remedial")  # baris ini yang dijalankan
```

`else` tidak memerlukan syarat. Ia otomatis dijalankan ketika syarat pada `if` bernilai `False`.

## Lebih dari dua pilihan: elif

Untuk pilihan yang lebih banyak, gunakan `elif` (kependekan dari *else if*). Kembali ke analogi lampu lalu lintas:

```python
lampu = "kuning"

if lampu == "hijau":
    print("Jalan")
elif lampu == "kuning":
    print("Bersiap berhenti")  # baris ini yang dijalankan
else:
    print("Berhenti")
```

Python memeriksa syarat **dari atas ke bawah**. Begitu menemukan syarat yang bernilai `True`, Python menjalankan blok tersebut, lalu **melewati sisanya**.

## Urutan pemeriksaan itu penting

Karena Python berhenti di syarat pertama yang terpenuhi, urutan penulisan sangat berpengaruh. Perhatikan contoh pemberian predikat nilai berikut.

```python
nilai = 92

# Urutan yang salah
if nilai >= 60:
    print("C")   # langsung berhenti di sini, padahal seharusnya A
elif nilai >= 75:
    print("B")
elif nilai >= 90:
    print("A")
```

Nilai 92 memang lebih besar dari 60, sehingga Python langsung mencetak "C". Solusinya, periksa syarat yang **paling ketat terlebih dahulu**.

```python
# Urutan yang benar
if nilai >= 90:
    print("A")
elif nilai >= 75:
    print("B")
elif nilai >= 60:
    print("C")
else:
    print("D")
```

## Menggabungkan beberapa syarat

Terkadang, satu keputusan bergantung pada lebih dari satu syarat. Untuk itu, gunakan operator logika berikut.

| Operator | Artinya | Bernilai `True` jika... |
| -------- | ------- | ----------------------- |
| `and`    | dan     | **semua** syarat terpenuhi |
| `or`     | atau    | **minimal satu** syarat terpenuhi |
| `not`    | bukan   | syaratnya **tidak** terpenuhi |

Contohnya, sebuah promo hanya berlaku untuk member dengan belanja minimal Rp100.000.

```python
member = True
belanja = 120000

if member and belanja >= 100000:
    print("Dapat diskon!")
```

Contoh lain, toko tutup pada hari Sabtu atau Minggu.

```python
hari = "minggu"

if hari == "sabtu" or hari == "minggu":
    print("Toko tutup")
```

Python juga mendukung perbandingan berantai yang mudah dibaca, seperti `17 <= umur <= 60`. Penulisan ini sama artinya dengan `umur >= 17 and umur <= 60`.

## Kesalahan yang sering terjadi

- **Lupa titik dua.** `if nilai > 75` tanpa `:` akan menghasilkan `SyntaxError`.
- **Indentasi tidak konsisten.** Semua baris di dalam satu blok harus menjorok dengan jumlah spasi yang sama.
- **Tertukar `=` dan `==`.** Untuk membandingkan, gunakan `==`.
- **Urutan `elif` keliru.** Periksa syarat yang paling ketat terlebih dahulu.
- **Menulis `if hari == "sabtu" or "minggu"`.** Penulisan ini selalu bernilai `True`. Tulis lengkap: `hari == "sabtu" or hari == "minggu"`.

## Rangkuman

- Operator perbandingan (`>`, `<`, `>=`, `<=`, `==`, `!=`) menghasilkan `True` atau `False`.
- `if` menjalankan kode hanya jika syaratnya terpenuhi.
- `else` dijalankan jika semua syarat sebelumnya tidak terpenuhi.
- `elif` digunakan untuk pilihan tambahan dan diperiksa dari atas ke bawah.
- Gabungkan syarat dengan `and`, `or`, dan `not`.
- Jangan lupa titik dua dan indentasi.

Sekarang, coba terapkan pemahamanmu pada latihan berikut.
