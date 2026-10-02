---
title: Set
summary: Menyimpan kumpulan data tanpa duplikat, lalu memeriksa keanggotaan dengan sangat cepat.
analogy: Daftar hadir kelas
---

Pada materi ini, kamu akan mempelajari:

- apa itu set dan apa bedanya dengan list,
- cara membuat set dan menghapus duplikat,
- cara menambah, menghapus, dan memeriksa isi set,
- operasi gabungan, irisan, dan selisih antar-set,
- kapan sebaiknya menggunakan set.

## Analogi: daftar hadir kelas

Bayangkan ketua kelas sedang mencatat kehadiran. Ada teman yang menyapanya dua kali, ada juga yang lewat di depannya berulang kali. Meski begitu, di daftar hadir, setiap nama hanya ditulis **satu kali**. Urutan penulisannya pun tidak penting. Yang penting adalah satu pertanyaan: *apakah orang ini hadir atau tidak?*

**Set** bekerja dengan cara yang sama. Set adalah kumpulan data yang:

- **tidak memiliki duplikat**, karena setiap data hanya disimpan satu kali,
- **tidak memiliki urutan**, sehingga tidak bisa diakses dengan index,
- **sangat cepat** untuk memeriksa apakah sebuah data ada di dalamnya.

## Membuat set

Set ditulis menggunakan kurung kurawal `{ }`, seperti dict, tetapi tanpa pasangan key dan value.

```python
hadir = {"Andi", "Budi", "Citra"}
print(hadir)  # {'Citra', 'Andi', 'Budi'}, urutannya bisa berbeda
```

Untuk membuat set kosong, gunakan `set()`. Jangan gunakan `{}`, karena penulisan itu justru membuat **dict** kosong.

```python
kosong = set()
print(type(kosong))  # <class 'set'>
print(type({}))      # <class 'dict'>
```

## Menghapus duplikat

Kegunaan set yang paling sering adalah menghapus data yang dobel. Cukup ubah list menjadi set dengan `set()`.

```python
pengunjung = ["Andi", "Budi", "Andi", "Citra", "Budi"]
unik = set(pengunjung)

print(unik)       # {'Andi', 'Budi', 'Citra'}
print(len(unik))  # 3
```

Karena set tidak memiliki urutan, gunakan `sorted()` jika kamu ingin menampilkan hasilnya secara rapi. Fungsi ini mengembalikan **list** yang sudah diurutkan.

```python
print(sorted(unik))  # ['Andi', 'Budi', 'Citra']
```

## Menambah, menghapus, dan memeriksa isi

```python
hadir = {"Andi", "Budi"}

hadir.add("Citra")    # tambah satu data
hadir.add("Andi")     # sudah ada, tidak terjadi apa-apa
hadir.discard("Budi") # hapus data, aman meskipun data tidak ada

print(hadir)            # {'Andi', 'Citra'}
print("Andi" in hadir)  # True
print("Budi" in hadir)  # False
```

Ada juga method `remove()` untuk menghapus data. Bedanya, `remove()` akan menghasilkan `KeyError` jika datanya tidak ditemukan, sedangkan `discard()` tidak.

## Mengapa pemeriksaan di set sangat cepat?

Saat kamu menulis `"Citra" in daftar` dan `daftar` adalah **list**, Python memeriksa elemen satu per satu dari awal. Semakin panjang list-nya, semakin lama prosesnya.

Set bekerja seperti dict. Python bisa langsung menuju lokasi data yang dicari, sehingga pemeriksaan tetap cepat meskipun isinya jutaan data. Karena itu, set sangat cocok untuk pola **"pernah lihat?"** yang sudah kamu temui di topik Dict.

```python
sudah_lihat = set()

for nama in ["Andi", "Budi", "Andi"]:
    if nama in sudah_lihat:
        print(nama, "muncul lagi")
    sudah_lihat.add(nama)
```

## Operasi antar-set

Set juga mendukung operasi seperti himpunan di pelajaran matematika. Misalnya, ada dua ekstrakurikuler di sekolah.

```python
pramuka = {"Andi", "Budi", "Citra"}
futsal = {"Budi", "Citra", "Dewi"}
```

| Operasi  | Penulisan            | Hasil                       | Artinya                         |
| -------- | -------------------- | --------------------------- | ------------------------------- |
| Gabungan | `pramuka \| futsal`  | `{'Andi', 'Budi', 'Citra', 'Dewi'}` | ikut minimal satu ekskul |
| Irisan   | `pramuka & futsal`   | `{'Budi', 'Citra'}`         | ikut kedua ekskul               |
| Selisih  | `pramuka - futsal`   | `{'Andi'}`                  | ikut pramuka, tetapi tidak futsal |

Operasi tersebut juga bisa ditulis dengan method: `pramuka.union(futsal)`, `pramuka.intersection(futsal)`, dan `pramuka.difference(futsal)`.

## Kapan memakai set, kapan memakai list?

- Gunakan **list** jika urutan penting, jika data boleh dobel, atau jika kamu perlu mengakses data berdasarkan posisi.
- Gunakan **set** jika kamu hanya peduli data apa saja yang ada, ingin menghapus duplikat, atau sering memeriksa keberadaan data.

## Kesalahan yang sering terjadi

- **Membuat set kosong dengan `{}`.** Penulisan itu menghasilkan dict. Gunakan `set()`.
- **Mengakses set dengan index.** `hadir[0]` menghasilkan `TypeError` karena set tidak memiliki urutan.
- **Mengandalkan urutan set.** Urutan saat set ditampilkan bisa berbeda-beda. Gunakan `sorted()` jika urutan penting.
- **Memasukkan list ke dalam set.** `{[1, 2]}` menghasilkan `TypeError`. Isi set harus berupa data yang tidak bisa diubah, seperti angka, teks, atau tuple.

## Rangkuman

- Set menyimpan data tanpa duplikat dan tanpa urutan.
- Buat set dengan `{a, b}` atau `set(list)`. Set kosong dibuat dengan `set()`.
- Gunakan `add()` untuk menambah dan `discard()` untuk menghapus.
- Pemeriksaan `x in s` pada set sangat cepat.
- Operasi antar-set: gabungan `|`, irisan `&`, dan selisih `-`.
- Gunakan `sorted(s)` jika kamu membutuhkan hasil yang berurutan.

Sekarang, mari terapkan set pada latihan berikut.
