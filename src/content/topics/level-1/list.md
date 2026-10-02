---
title: List
summary: Menyimpan banyak data secara berurutan dalam satu wadah, lalu mengaksesnya berdasarkan posisi.
analogy: Rak sepatu bernomor
---

Pada materi ini, kamu akan mempelajari:

- cara membuat list dan mengakses isinya berdasarkan posisi,
- cara mengambil sebagian isi list dengan *slicing*,
- cara menambah, mengubah, dan menghapus isi list,
- fungsi-fungsi bawaan yang sering dipakai bersama list,
- cara membuat list baru dari list lain.

## Analogi: rak sepatu bernomor

Bayangkan rak sepatu di depan musala. Setiap slot di rak itu diberi nomor urut. Jika temanmu bilang, "Sepatuku ada di slot nomor 3," kamu bisa langsung mengambilnya tanpa memeriksa slot lain.

**List** bekerja dengan cara yang sama. List menyimpan banyak data secara **berurutan**, dan setiap data memiliki nomor posisi yang disebut **index**.

Ada satu hal yang perlu kamu ingat sejak awal: di Python, **index dimulai dari 0**, bukan dari 1.

## Membuat list

List ditulis menggunakan kurung siku `[ ]`, dengan setiap elemen dipisahkan koma.

```python
buah = ["apel", "jeruk", "mangga"]
nilai = [80, 75, 90]
campur = ["Sari", 19, True]  # boleh berisi tipe data yang berbeda
kosong = []
```

Untuk mengetahui banyaknya elemen di dalam list, gunakan fungsi `len()`.

```python
print(len(buah))  # 3
```

## Mengakses elemen dengan index

Gunakan kurung siku berisi nomor index untuk mengambil sebuah elemen.

```python
buah = ["apel", "jeruk", "mangga"]
#         0        1        2

print(buah[0])  # apel
print(buah[2])  # mangga
```

Python juga mendukung **index negatif** untuk menghitung dari belakang. Index `-1` adalah elemen terakhir, `-2` adalah elemen kedua dari belakang, dan seterusnya.

```python
print(buah[-1])  # mangga
print(buah[-2])  # jeruk
```

Jika index yang kamu minta melebihi isi list, Python akan menampilkan `IndexError`.

```python
print(buah[3])  # IndexError: list index out of range
```

List berisi 3 elemen hanya memiliki index 0, 1, dan 2. Secara umum, list berisi `n` elemen memiliki index dari `0` sampai `n - 1`.

## Mengambil sebagian isi list (slicing)

Untuk mengambil beberapa elemen sekaligus, gunakan format `list[awal:batas]`. Seperti `range()`, index `batas` tidak ikut diambil.

```python
angka = [10, 20, 30, 40, 50]

print(angka[1:3])  # [20, 30]
print(angka[:2])   # [10, 20]      dari awal sampai sebelum index 2
print(angka[2:])   # [30, 40, 50]  dari index 2 sampai akhir
print(angka[-2:])  # [40, 50]      dua elemen terakhir
```

Slicing selalu menghasilkan **list baru**. List aslinya tidak berubah.

## Mengubah isi list

Berbeda dengan teks, isi list bisa diubah setelah dibuat.

```python
belanja = ["gula", "kopi"]

belanja.append("teh")      # tambah di akhir:      ['gula', 'kopi', 'teh']
belanja.insert(0, "susu")  # sisipkan di index 0:   ['susu', 'gula', 'kopi', 'teh']
belanja[1] = "garam"       # ganti index 1:         ['susu', 'garam', 'kopi', 'teh']
belanja.remove("kopi")     # hapus berdasarkan isi: ['susu', 'garam', 'teh']
terakhir = belanja.pop()   # ambil dan hapus elemen terakhir
print(terakhir)            # teh
print(belanja)             # ['susu', 'garam']
```

Berikut ringkasan method yang paling sering dipakai:

| Method               | Kegunaan                                   |
| -------------------- | ------------------------------------------ |
| `append(x)`          | menambahkan `x` di akhir list              |
| `insert(i, x)`       | menyisipkan `x` di index `i`               |
| `remove(x)`          | menghapus `x` yang pertama ditemukan       |
| `pop()`              | mengambil dan menghapus elemen terakhir    |
| `index(x)`           | mencari index pertama dari `x`             |
| `count(x)`           | menghitung berapa kali `x` muncul          |

## Fungsi bawaan yang sering dipakai

Python menyediakan beberapa fungsi bawaan yang sangat praktis untuk list berisi angka.

```python
nilai = [80, 75, 90, 65]

print(len(nilai))     # 4
print(sum(nilai))     # 310
print(max(nilai))     # 90
print(min(nilai))     # 65
print(sorted(nilai))  # [65, 75, 80, 90]
print(75 in nilai)    # True
```

Perhatikan bahwa `sorted()` menghasilkan list **baru** yang sudah diurutkan. Sementara itu, method `nilai.sort()` mengurutkan list aslinya secara langsung. Untuk mengurutkan dari yang terbesar, tambahkan `reverse=True`, misalnya `sorted(nilai, reverse=True)`.

## Menelusuri list beserta index-nya

Kamu sudah tahu cara menelusuri list dengan `for`. Jika kamu juga membutuhkan nomor index-nya, gunakan `enumerate()`.

```python
antrean = ["Andi", "Budi", "Citra"]

for i, nama in enumerate(antrean):
    print(i, nama)
# 0 Andi
# 1 Budi
# 2 Citra
```

## Membuat list baru dari list lain

Salah satu pola yang paling sering digunakan adalah membuat list baru berdasarkan list yang sudah ada. Misalnya, kamu ingin mengambil nilai yang lulus saja.

```python
nilai = [80, 65, 90, 70]
lulus = []

for n in nilai:
    if n >= 75:
        lulus.append(n)

print(lulus)  # [80, 90]
```

Pola ini disebut **filter**. Python juga memiliki cara penulisan yang lebih ringkas, yaitu *list comprehension*:

```python
lulus = [n for n in nilai if n >= 75]
```

Kedua cara di atas menghasilkan list yang sama. Gunakan cara yang menurutmu paling mudah dibaca.

## Kesalahan yang sering terjadi

- **Lupa bahwa index dimulai dari 0.** Elemen pertama adalah `data[0]`, bukan `data[1]`.
- **IndexError.** Index terakhir adalah `len(data) - 1`. Gunakan `data[-1]` untuk mengambil elemen terakhir dengan aman.
- **Menyimpan hasil `.sort()` ke variabel.** `hasil = data.sort()` membuat `hasil` bernilai `None`. Gunakan `hasil = sorted(data)` jika butuh list baru.
- **Mengakses list kosong.** `data[0]` pada list kosong akan menghasilkan error. Periksa dulu dengan `if data:` atau `if len(data) > 0:`.

## Rangkuman

- List menyimpan banyak data secara berurutan. Buat dengan `[a, b, c]`.
- Index dimulai dari 0. Index negatif seperti `-1` menghitung dari belakang.
- Slicing `data[awal:batas]` mengambil sebagian isi list. Batasnya tidak ikut diambil.
- Ubah isi list dengan `append()`, `insert()`, `remove()`, `pop()`, atau `data[i] = nilai`.
- Fungsi praktis: `len()`, `sum()`, `max()`, `min()`, `sorted()`, dan operator `in`.
- Gunakan `enumerate()` jika kamu butuh index saat menelusuri list.

Mari berlatih mengolah list.
