---
title: Baris Struk Belanja
difficulty: menantang
patterns: [Konversi tipe data, f-string]
function: baris_struk
starter: |
  def baris_struk(barang, harga_teks, jumlah):
      # barang: nama barang (teks)
      # harga_teks: harga satuan dalam bentuk TEKS, contoh "3500"
      # jumlah: banyaknya barang (angka)
      # Kembalikan teks dengan format "3 x Roti = Rp10500".
      pass


  print(baris_struk("Roti", "3500", 3))
tests:
  - call: "baris_struk('Roti', '3500', 3)"
    expected: "'3 x Roti = Rp10500'"
  - call: "baris_struk('Susu UHT', '6000', 2)"
    expected: "'2 x Susu UHT = Rp12000'"
  - call: "baris_struk('Permen', '500', 10)"
    expected: "'10 x Permen = Rp5000'"
  - call: "baris_struk('Kopi Sachet', '1500', 1)"
    expected: "'1 x Kopi Sachet = Rp1500'"
    label: hanya satu barang
hints:
  - "`harga_teks` masih berbentuk teks, sehingga belum bisa dikalikan. Ubah dulu menjadi angka dengan `int()`, lalu simpan ke variabel baru, misalnya `harga`."
  - "Hitung `total = harga * jumlah`. Setelah itu, susun hasilnya dengan f-string: `f\"{jumlah} x {barang} = Rp{total}\"`."
  - "Jika hasilmu berisi `35003500350035003500...`, artinya kamu mengalikan teks dengan angka. Di Python, `\"3500\" * 3` menghasilkan `\"350035003500\"`. Pastikan kamu sudah memakai `int()`."
solution: |
  def baris_struk(barang, harga_teks, jumlah):
      harga = int(harga_teks)   # ubah teks menjadi angka
      total = harga * jumlah
      return f"{jumlah} x {barang} = Rp{total}"
explanation: |
  Soal ini menggabungkan dua kemampuan dari materi ini: **mengubah tipe data** dan **menyusun teks dengan f-string**.

  Ada satu jebakan menarik di sini. Python sebenarnya mengizinkan teks dikalikan dengan angka, tetapi hasilnya adalah teks yang **diulang**, bukan hasil perkalian:

  ```python
  print("3500" * 3)       # 350035003500
  print(int("3500") * 3)  # 10500
  ```

  Karena itu, selalu periksa tipe datamu sebelum menghitung. Jika datanya berasal dari formulir, file, atau input pengguna, besar kemungkinan tipenya adalah teks.
---

Sebuah aplikasi kasir membaca daftar harga dari file. Masalahnya, semua harga di file tersebut tersimpan dalam bentuk **teks**, misalnya `"3500"`. Kamu diminta membuat satu baris struk untuk setiap barang yang dibeli.

### Tugas kamu

Lengkapi fungsi `baris_struk(barang, harga_teks, jumlah)` dengan ketentuan berikut:

- `barang` adalah nama barang.
- `harga_teks` adalah harga satuan dalam bentuk **teks**.
- `jumlah` adalah banyaknya barang yang dibeli, dalam bentuk angka.
- Kembalikan teks dengan format `"<jumlah> x <barang> = Rp<total>"`.

### Contoh

```python
baris_struk("Roti", "3500", 3)
# '3 x Roti = Rp10500'
```
