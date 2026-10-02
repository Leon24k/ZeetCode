---
title: Variabel & Tipe Data
summary: Menyimpan data dengan nama yang jelas, lalu mengenal jenis-jenis data yang paling sering dipakai.
analogy: Toples berlabel di dapur
---

Pada materi ini, kamu akan mempelajari:

- apa itu variabel dan cara membuatnya,
- cara mengganti isi variabel,
- aturan memberi nama variabel,
- empat tipe data dasar: angka bulat, angka desimal, teks, dan nilai benar/salah,
- cara menyusun teks dengan f-string,
- cara mengubah satu tipe data menjadi tipe data lain.

## Analogi: toples berlabel di dapur

Coba bayangkan rak dapur di rumahmu. Di sana ada beberapa toples, dan setiap toples diberi label: "gula", "garam", "kopi". Saat butuh gula, kamu tidak perlu membuka semua toples satu per satu. Kamu cukup mencari toples berlabel "gula".

**Variabel** bekerja dengan cara yang sama. Variabel adalah wadah untuk menyimpan data, dan setiap wadah memiliki nama. Nama itulah yang kamu gunakan setiap kali ingin memakai datanya.

## Membuat variabel

Di Python, variabel dibuat dengan tanda `=`. Nama variabel ditulis di sebelah kiri, sedangkan nilainya ditulis di sebelah kanan.

```python
nama = "Sari"
umur = 19
tinggi = 158.5
```

Setelah dibuat, variabel bisa dipakai dengan menyebutkan namanya.

```python
print(nama)  # Sari
print(umur)  # 19
```

Perlu diingat, tanda `=` di sini **bukan** berarti "sama dengan" seperti di pelajaran matematika. Tanda `=` berarti "simpan nilai di sebelah kanan ke dalam variabel di sebelah kiri". Karena itu, cara membaca `umur = 19` adalah "simpan 19 ke dalam umur".

## Mengganti isi variabel

Isi variabel bisa diganti kapan saja. Nilai yang lama akan tertimpa oleh nilai yang baru, seperti toples yang dikosongkan lalu diisi ulang.

```python
minuman = "kopi"
print(minuman)  # kopi

minuman = "teh"
print(minuman)  # teh
```

Nilai baru juga bisa dihitung dari nilai lama.

```python
saldo = 50000
saldo = saldo - 15000
print(saldo)  # 35000
```

Python mengerjakan baris `saldo = saldo - 15000` dari sisi **kanan** terlebih dahulu. Ia mengambil nilai `saldo` saat ini (50000), menguranginya dengan 15000, lalu menyimpan hasilnya (35000) kembali ke `saldo`.

## Aturan memberi nama variabel

- Gunakan huruf kecil dan pisahkan kata dengan garis bawah, misalnya `harga_total`.
- Nama tidak boleh diawali angka. `1nama` tidak valid, sedangkan `nama1` valid.
- Nama tidak boleh mengandung spasi atau tanda hubung. `harga total` dan `harga-total` tidak valid.
- Huruf besar dan kecil dianggap berbeda. `Umur` dan `umur` adalah dua variabel yang berbeda.
- Hindari kata yang sudah dipakai Python, seperti `print`, `if`, `for`, atau `list`.
- Pilih nama yang menjelaskan isinya. `harga_kopi` jauh lebih mudah dipahami daripada `x`.

## Empat tipe data dasar

Setiap data di Python memiliki **tipe**. Tipe data menentukan operasi apa saja yang bisa dilakukan pada data tersebut. Berikut empat tipe yang paling sering kamu temui.

| Tipe    | Nama lengkap   | Contoh             | Kegunaan               |
| ------- | -------------- | ------------------ | ---------------------- |
| `int`   | integer        | `19`, `-5`, `3000` | angka bulat            |
| `float` | floating point | `158.5`, `0.25`    | angka desimal          |
| `str`   | string         | `"Sari"`, `'kopi'` | teks                   |
| `bool`  | boolean        | `True`, `False`    | nilai benar atau salah |

Kamu bisa memeriksa tipe sebuah data dengan fungsi `type()`.

```python
print(type(19))      # <class 'int'>
print(type(158.5))   # <class 'float'>
print(type("Sari"))  # <class 'str'>
print(type(True))    # <class 'bool'>
```

Beberapa hal yang perlu diperhatikan:

- Angka desimal menggunakan **titik**, bukan koma. Tulis `2.5`, bukan `2,5`.
- Angka besar tidak boleh ditulis dengan titik ribuan. Tulis `1500000`, bukan `1.500.000`. Jika ingin lebih mudah dibaca, kamu boleh menggunakan garis bawah: `1_500_000`.
- `True` dan `False` diawali huruf kapital dan ditulis tanpa tanda kutip.
- `"19"` (dengan tanda kutip) adalah teks, bukan angka.

Ada satu nilai khusus lagi yang perlu kamu kenal, yaitu `None`. Nilai ini berarti "tidak ada nilai". Kamu sudah pernah melihatnya: fungsi yang tidak memiliki `return` akan menghasilkan `None`.

## Menyusun teks dengan f-string

Di materi sebelumnya, kamu menggabungkan teks dengan `+`. Cara itu menjadi merepotkan jika potongannya banyak, dan tidak bisa langsung dipakai untuk angka.

Cara yang lebih rapi adalah menggunakan **f-string**. Tambahkan huruf `f` sebelum tanda kutip, lalu tulis nama variabel di dalam kurung kurawal `{ }`.

```python
nama = "Sari"
umur = 19
print(f"{nama} berumur {umur} tahun.")  # Sari berumur 19 tahun.
```

Di dalam kurung kurawal, kamu juga boleh menulis perhitungan.

```python
harga = 15000
jumlah = 3
print(f"Total: Rp{harga * jumlah}")  # Total: Rp45000
```

Mulai sekarang, gunakan f-string setiap kali kamu perlu menyusun teks dari beberapa nilai.

## Mengubah tipe data

Terkadang, kamu perlu mengubah satu tipe data menjadi tipe lain. Contoh yang paling sering terjadi adalah angka yang tersimpan dalam bentuk teks, misalnya data dari formulir.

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

| Penulisan       | Hasil     | Keterangan                                   |
| --------------- | --------- | -------------------------------------------- |
| `int("19")`     | `19`      | teks menjadi angka bulat                     |
| `float("2.5")`  | `2.5`     | teks menjadi angka desimal                   |
| `str(3000)`     | `"3000"`  | angka menjadi teks                           |
| `int(9.8)`      | `9`       | bagian desimal dibuang, **bukan** dibulatkan |
| `int("abc")`    | error     | teks yang bukan angka tidak bisa diubah      |

## Kesalahan yang sering terjadi

- **Memakai variabel sebelum dibuat.** Python membaca kode dari atas ke bawah, jadi variabel harus dibuat sebelum digunakan. Jika tidak, muncul `NameError`.
- **Salah ketik nama variabel.** `harga` dan `Harga` dianggap berbeda. Begitu juga `jumlah` dan `jumalh`.
- **Menjumlahkan teks dengan angka.** `"19" + 1` menghasilkan `TypeError`. Ubah dulu dengan `int()`, atau gunakan f-string jika tujuannya menyusun teks.
- **Menggunakan koma atau titik ribuan.** Tulis `2.5` untuk desimal dan `1500000` untuk angka besar.
- **Lupa huruf `f` pada f-string.** `"Halo {nama}"` akan menampilkan tulisan `{nama}` apa adanya.

## Rangkuman

- Variabel adalah wadah bernama untuk menyimpan data. Buat dengan `nama = nilai`.
- Isi variabel bisa diganti, dan nilai baru boleh dihitung dari nilai lama.
- Empat tipe dasar: `int` (bulat), `float` (desimal), `str` (teks), dan `bool` (benar/salah).
- `None` berarti "tidak ada nilai".
- Gunakan f-string seperti `f"Halo, {nama}"` untuk menyusun teks.
- Ubah tipe data dengan `int()`, `float()`, dan `str()`.

Kamu sudah siap untuk berlatih. Mulailah dari soal pertama di bawah ini.
