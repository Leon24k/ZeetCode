---
title: Dict
summary: Menyimpan data berpasangan seperti "nama menu → harga", lalu mencarinya dengan sangat cepat.
analogy: Daftar harga di warung
---

Pada materi ini, kamu akan mempelajari:

- apa itu dict dan kapan sebaiknya digunakan,
- cara membuat, membaca, mengubah, dan menghapus isi dict,
- cara menelusuri dict dengan perulangan,
- pola menghitung kemunculan data, yang akan sering kamu temui di soal-soal berikutnya.

## Analogi: daftar harga di warung

Coba bayangkan kertas daftar harga yang ditempel di dinding warung Bu Tini.

| Menu       | Harga  |
| ---------- | ------ |
| Es teh     | 3.000  |
| Nasi telur | 10.000 |
| Gorengan   | 1.000  |

Saat kamu bertanya, "Bu, es teh berapa?", Bu Tini tidak perlu menghitung apa pun. Ia cukup melihat baris **es teh**, lalu menyebutkan harganya: **3.000**.

Cara kerja **dict** (kependekan dari *dictionary*) persis seperti itu. Dict menyimpan data dalam bentuk pasangan **key** dan **value**:

- **key** adalah sesuatu yang kamu cari, misalnya nama menu.
- **value** adalah hasil yang kamu dapatkan, misalnya harga menu tersebut.

Contoh lain di sekitar kita: daftar kontak di HP (nama → nomor telepon), data mahasiswa (NIM → nama), atau data driver ojek online (plat nomor → nama driver).

## Membuat dict

Dict ditulis menggunakan kurung kurawal `{ }`. Setiap pasangan ditulis dengan format `key: value`, lalu dipisahkan dengan koma.

```python
harga = {
    "es teh": 3000,
    "nasi telur": 10000,
    "gorengan": 1000,
}

kosong = {}  # dict kosong, bisa diisi nanti
```

## Membaca nilai

Untuk mengambil sebuah value, tuliskan key-nya di dalam kurung siku.

```python
print(harga["es teh"])  # 3000
```

Namun, hati-hati. Jika key yang kamu cari tidak ada, Python akan menampilkan error `KeyError`.

```python
print(harga["bakso"])  # KeyError: 'bakso'
```

Jika kamu belum yakin key tersebut ada, gunakan method `.get()`. Method ini menerima dua argumen: key yang dicari dan nilai cadangan (*default*) jika key tidak ditemukan.

```python
print(harga.get("bakso", 0))     # 0, tanpa error
print(harga.get("gorengan", 0))  # 1000
```

Sebagai patokan sederhana:

- Gunakan `harga[key]` jika kamu **yakin** key tersebut ada.
- Gunakan `harga.get(key, default)` jika key tersebut **belum tentu** ada.

## Memeriksa keberadaan key

Untuk memeriksa apakah sebuah key ada di dalam dict, gunakan kata kunci `in`.

```python
if "bakso" in harga:
    print("Bakso tersedia.")
else:
    print("Maaf, bakso sedang habis.")  # baris ini yang dijalankan
```

Perlu diingat, `in` pada dict hanya memeriksa **key**, bukan value. Artinya, `3000 in harga` akan bernilai `False`, meskipun ada menu yang harganya 3000.

## Menambah, mengubah, dan menghapus

Cara menambah dan mengubah isi dict ternyata sama. Jika key belum ada, pasangan baru akan ditambahkan. Jika key sudah ada, value lamanya akan diganti.

```python
harga["bakso"] = 15000   # key baru: ditambahkan
harga["es teh"] = 4000   # key lama: nilainya diganti
del harga["gorengan"]    # menghapus pasangan

print(harga)
# {'es teh': 4000, 'nasi telur': 10000, 'bakso': 15000}
```

Dari contoh di atas, kamu bisa melihat satu sifat penting: **setiap key di dalam dict selalu unik**. Satu dict tidak mungkin memiliki dua key "es teh".

## Menelusuri isi dict

Jika kamu ingin melihat semua isi dict, gunakan perulangan `for` dengan method `.items()`. Method ini memberikan key dan value sekaligus.

```python
for menu, h in harga.items():
    print(menu, "harganya", h)
```

Jika hanya membutuhkan key-nya saja, kamu bisa menelusuri dict secara langsung.

```python
for menu in harga:
    print(menu)
```

## Pola penting: menghitung kemunculan

Ada satu pola yang akan sangat sering kamu gunakan, yaitu menghitung berapa kali sebuah data muncul. Misalnya, kamu ingin tahu berapa kali setiap menu dipesan.

```python
pesanan = ["es teh", "gorengan", "es teh"]
jumlah = {}

for item in pesanan:
    jumlah[item] = jumlah.get(item, 0) + 1

print(jumlah)  # {'es teh': 2, 'gorengan': 1}
```

Mari kita uraikan baris di dalam perulangan tersebut:

1. `jumlah.get(item, 0)` mengambil hitungan saat ini. Jika item belum pernah dicatat, hasilnya `0`.
2. Hasil tersebut ditambah `1`.
3. Nilai barunya disimpan kembali ke `jumlah[item]`.

Pola ini disebut **hitung frekuensi**. Ingat baik-baik, ya. Pola yang sama akan muncul lagi di Level 4.

## Mengapa dict sangat cepat?

Bayangkan kamu mencari "es teh" di dalam sebuah **list** berisi 10.000 menu. Python harus memeriksa elemen satu per satu dari awal sampai ketemu.

Dict bekerja dengan cara yang berbeda. Python bisa langsung menuju lokasi key yang kamu cari. Jadi, baik dict tersebut berisi 10 data maupun 10 juta data, waktu pencariannya kurang lebih sama.

Karena itulah, banyak soal yang terlihat sulit menjadi jauh lebih mudah setelah kamu bertanya pada diri sendiri: *"Bagaimana jika datanya aku simpan di dict terlebih dahulu?"* Topik kecepatan ini akan dibahas lebih dalam pada materi Big-O di Level 2.

## Kesalahan yang sering terjadi

- **KeyError.** Mengambil value dengan `[ ]` padahal key-nya belum ada. Solusinya, periksa dulu dengan `in` atau gunakan `.get()`.
- **Key dan value tertukar.** `harga[3000]` tidak akan menemukan apa pun karena key-nya adalah nama menu, bukan harga.
- **Lupa bahwa key peka huruf besar-kecil.** `"Es Teh"` dan `"es teh"` dianggap sebagai dua key yang berbeda.

## Rangkuman

- Dict menyimpan data dalam pasangan `key: value`, seperti daftar harga di warung.
- Gunakan `d[key]` jika key pasti ada, dan `d.get(key, default)` jika belum tentu ada.
- Periksa keberadaan key dengan `key in d`.
- Tambah atau ubah value dengan `d[key] = nilai`, dan hapus dengan `del d[key]`.
- Telusuri isi dict dengan `for k, v in d.items()`.
- Pola hitung frekuensi: `d[x] = d.get(x, 0) + 1`.

Sekarang, saatnya mencoba. Kerjakan latihan di bawah ini secara berurutan, mulai dari yang paling mudah.
