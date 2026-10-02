---
title: Variabel & Tipe Data
summary: Menyimpan data dengan nama yang jelas, lalu mengenal jenis-jenis data yang paling sering dipakai.
analogy: Toples berlabel di dapur
---

Pada materi ini, kamu akan mempelajari:

- apa itu variabel dan cara membuatnya,
- empat tipe data dasar: angka bulat, angka desimal, teks, dan nilai benar/salah,
- operasi hitung yang sering dipakai,
- cara mengubah satu tipe data ke tipe data lain,
- cara mengerjakan soal latihan di ZeetCode.

## Analogi: toples berlabel di dapur

Coba bayangkan rak dapur di rumahmu. Di sana ada beberapa toples, dan setiap toples diberi label: "gula", "garam", "kopi". Saat butuh gula, kamu tidak perlu membuka semua toples satu per satu. Kamu cukup mencari toples dengan label "gula".

**Variabel** bekerja dengan cara yang sama. Variabel adalah wadah untuk menyimpan data, dan setiap wadah memiliki nama. Nama itulah yang kamu gunakan setiap kali ingin memakai datanya.

## Membuat variabel

Di Python, variabel dibuat dengan tanda `=`. Nama variabel ditulis di sebelah kiri, sedangkan nilainya ditulis di sebelah kanan.

```python
nama = "Sari"
umur = 19
tinggi = 158.5
```

Perlu diingat, tanda `=` di sini **bukan** berarti "sama dengan" seperti di pelajaran matematika. Tanda `=` berarti "simpan nilai di sebelah kanan ke dalam variabel di sebelah kiri".

Nilai sebuah variabel juga bisa diganti kapan saja.

```python
saldo = 50000
saldo = saldo - 15000  # ambil nilai saldo, kurangi 15000, simpan lagi
print(saldo)           # 35000
```

### Aturan memberi nama variabel

- Gunakan huruf kecil dan pisahkan kata dengan garis bawah, misalnya `harga_total`.
- Nama tidak boleh diawali angka. `1nama` tidak valid, sedangkan `nama1` valid.
- Nama tidak boleh mengandung spasi.
- Huruf besar dan kecil dianggap berbeda. `Umur` dan `umur` adalah dua variabel yang berbeda.
- Pilih nama yang menjelaskan isinya. `harga_kopi` jauh lebih mudah dipahami daripada `x`.

## Empat tipe data dasar

Setiap data di Python memiliki **tipe**. Tipe data menentukan operasi apa saja yang bisa dilakukan pada data tersebut. Berikut empat tipe yang paling sering kamu temui.

| Tipe    | Nama lengkap | Contoh             | Kegunaan                    |
| ------- | ------------ | ------------------ | --------------------------- |
| `int`   | integer      | `19`, `-5`, `3000` | angka bulat                 |
| `float` | floating point | `158.5`, `0.25`  | angka desimal               |
| `str`   | string       | `"Sari"`, `'kopi'` | teks                        |
| `bool`  | boolean      | `True`, `False`    | nilai benar atau salah      |

Kamu bisa memeriksa tipe sebuah data dengan fungsi `type()`.

```python
print(type(19))       # <class 'int'>
print(type(158.5))    # <class 'float'>
print(type("Sari"))   # <class 'str'>
print(type(True))     # <class 'bool'>
```

Beberapa hal yang perlu diperhatikan:

- Teks selalu diapit tanda kutip, baik kutip ganda `"..."` maupun kutip tunggal `'...'`.
- Angka desimal menggunakan **titik**, bukan koma. Tulis `2.5`, bukan `2,5`.
- `True` dan `False` diawali huruf kapital.

## Operasi hitung

Python bisa digunakan seperti kalkulator. Berikut operator yang paling sering dipakai.

```python
print(7 + 3)   # 10   penjumlahan
print(7 - 3)   # 4    pengurangan
print(7 * 3)   # 21   perkalian
print(7 / 2)   # 3.5  pembagian (hasilnya selalu float)
print(7 // 2)  # 3    pembagian bulat (dibulatkan ke bawah)
print(7 % 2)   # 1    sisa bagi
print(2 ** 3)  # 8    pangkat
```

Dua operator terakhir di bagian pembagian, yaitu `//` dan `%`, sangat berguna. Misalnya, kamu ingin tahu 135 menit itu berapa jam dan berapa menit.

```python
menit = 135
jam = menit // 60   # 2  (berapa kali 60 masuk ke 135)
sisa = menit % 60   # 15 (sisanya)
```

## Menggabungkan teks dengan f-string

Untuk menyusun teks yang berisi nilai variabel, cara paling mudah adalah menggunakan **f-string**. Tambahkan huruf `f` sebelum tanda kutip, lalu tulis nama variabel di dalam kurung kurawal `{ }`.

```python
nama = "Sari"
umur = 19
print(f"{nama} berumur {umur} tahun.")  # Sari berumur 19 tahun.
```

## Mengubah tipe data

Terkadang, kamu perlu mengubah satu tipe data menjadi tipe lain. Contoh yang paling sering terjadi adalah angka yang tersimpan dalam bentuk teks.

```python
umur_teks = "19"
print(umur_teks + 1)  # TypeError: teks tidak bisa dijumlahkan dengan angka
```

Agar bisa dihitung, ubah dulu teks tersebut menjadi angka dengan `int()`.

```python
umur = int(umur_teks)
print(umur + 1)  # 20
```

Berikut fungsi konversi yang paling sering digunakan:

- `int("19")` menghasilkan `19`.
- `float("2.5")` menghasilkan `2.5`.
- `str(3000)` menghasilkan `"3000"`.
- `int(9.8)` menghasilkan `9`. Bagian desimalnya dibuang, bukan dibulatkan.

## Cara mengerjakan soal di ZeetCode

Setiap soal latihan di ZeetCode sudah menyiapkan sebuah **fungsi** untukmu. Bentuknya kurang lebih seperti ini:

```python
def hitung_kembalian(bayar, total):
    # tulis kode kamu di sini
    pass
```

Kamu akan mempelajari fungsi secara lengkap di topik Fungsi. Untuk sekarang, cukup pahami tiga hal berikut:

1. **Parameter** seperti `bayar` dan `total` adalah variabel yang nilainya sudah diisi oleh sistem. Kamu tinggal menggunakannya.
2. Ganti baris `pass` dengan kode kamu.
3. Kirim hasil akhirnya menggunakan `return`. Sistem akan memeriksa nilai yang kamu kembalikan, bukan teks yang kamu tampilkan dengan `print()`.

Contohnya seperti ini:

```python
def hitung_kembalian(bayar, total):
    kembalian = bayar - total
    return kembalian
```

Setelah itu, klik tombol **Jalankan**. Sistem akan menguji fungsimu dengan beberapa data, lalu menampilkan test mana yang lulus dan mana yang gagal. Kamu boleh menjalankan kode sebanyak apa pun, jadi jangan takut salah.

## Kesalahan yang sering terjadi

- **Lupa tanda kutip pada teks.** `nama = Sari` akan menghasilkan `NameError` karena Python mengira `Sari` adalah nama variabel.
- **Menjumlahkan teks dengan angka.** `"19" + 1` menghasilkan `TypeError`. Ubah dulu dengan `int()`.
- **Menggunakan koma untuk desimal.** `2,5` tidak dibaca sebagai angka dua koma lima. Gunakan `2.5`.
- **Menggunakan `print` alih-alih `return`.** Di soal latihan, hasil harus dikembalikan dengan `return`.

## Rangkuman

- Variabel adalah wadah bernama untuk menyimpan data. Buat dengan `nama = nilai`.
- Empat tipe dasar: `int` (bulat), `float` (desimal), `str` (teks), dan `bool` (benar/salah).
- Operator `//` menghasilkan pembagian bulat, sedangkan `%` menghasilkan sisa bagi.
- Gunakan f-string seperti `f"Halo, {nama}"` untuk menyusun teks.
- Ubah tipe data dengan `int()`, `float()`, dan `str()`.
- Di soal latihan, tulis kode di dalam fungsi dan kirim hasilnya dengan `return`.

Kamu sudah siap untuk berlatih. Mulailah dari soal pertama di bawah ini.
