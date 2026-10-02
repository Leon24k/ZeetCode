---
title: Dua Barang Pas di Kantong
difficulty: menantang
patterns: ["Pernah lihat? (seen)", Pasangan dengan target]
function: ada_pasangan
starter: |
  def ada_pasangan(harga, uang):
      # harga: list harga barang di etalase
      # uang: uang yang kamu punya
      # Kembalikan True jika ada dua barang berbeda yang jumlah harganya tepat sama dengan uang.
      pass


  print(ada_pasangan([5000, 12000, 8000, 3000], 11000))
tests:
  - call: "ada_pasangan([5000, 12000, 8000, 3000], 11000)"
    expected: true
    label: 8000 + 3000
  - call: "ada_pasangan([5000, 12000, 8000], 10000)"
    expected: false
    label: satu barang tidak boleh dibeli dua kali
  - call: "ada_pasangan([5000, 7000, 5000], 10000)"
    expected: true
    label: dua barang berbeda dengan harga sama
  - call: "ada_pasangan([4000], 8000)"
    expected: false
    label: hanya ada satu barang
  - call: "ada_pasangan([], 5000)"
    expected: false
    label: etalase kosong
  - call: "ada_pasangan([1000, 2000, 3000, 4000, 9000], 13000)"
    expected: true
    label: pasangan di ujung list
hints:
  - "Cara paling sederhana adalah mencoba semua pasangan dengan dua perulangan bersarang. Cara itu benar, tetapi lambat untuk data yang banyak. Coba cari cara dengan satu perulangan saja."
  - "Untuk setiap harga `h`, barang pasangannya harus berharga `uang - h`. Jadi, pertanyaannya menjadi: *apakah aku sudah pernah melihat barang seharga `uang - h`?*"
  - "Siapkan `sudah_lihat = set()`. Telusuri setiap harga. Jika `uang - h` ada di `sudah_lihat`, kembalikan `True`. Jika tidak, tambahkan `h` ke `sudah_lihat`. Setelah perulangan selesai, kembalikan `False`."
solution: |
  def ada_pasangan(harga, uang):
      sudah_lihat = set()
      for h in harga:
          if uang - h in sudah_lihat:  # pasangannya sudah pernah dilihat
              return True
          sudah_lihat.add(h)
      return False
explanation: |
  Soal ini adalah jembatan pertamamu menuju soal-soal wawancara kerja di Level 4.

  Cara yang paling mudah terpikir adalah mencoba **semua pasangan**:

  ```python
  for i in range(len(harga)):
      for j in range(i + 1, len(harga)):
          if harga[i] + harga[j] == uang:
              return True
  return False
  ```

  Cara itu benar, tetapi untuk 10.000 barang, Python harus memeriksa sekitar 50 juta pasangan.

  Solusi dengan set mengubah pertanyaannya. Daripada mencari pasangan, kita bertanya: *"Untuk barang ini, apakah pasangannya sudah pernah kulihat?"* Karena pemeriksaan di set sangat cepat, data cukup ditelusuri **satu kali**.

  Perhatikan juga mengapa `h` ditambahkan ke set **setelah** pemeriksaan, bukan sebelumnya. Jika ditambahkan lebih dulu, barang seharga 5000 dengan uang 10000 akan berpasangan dengan dirinya sendiri. Test kedua memastikan kesalahan ini tidak terjadi.
---

Kamu sedang berada di koperasi sekolah dengan sejumlah uang. Kamu ingin membeli **tepat dua barang** yang berbeda, dan uangmu harus habis tanpa sisa.

### Tugas kamu

Lengkapi fungsi `ada_pasangan(harga, uang)` dengan ketentuan berikut:

- `harga` adalah list berisi harga setiap barang di etalase.
- `uang` adalah jumlah uang yang kamu punya.
- Kembalikan `True` jika ada **dua barang berbeda** yang jumlah harganya **tepat sama** dengan `uang`.
- Kembalikan `False` jika tidak ada pasangan seperti itu.
- Satu barang tidak boleh dihitung dua kali. Namun, dua barang berbeda boleh memiliki harga yang sama.

### Contoh

```python
ada_pasangan([5000, 12000, 8000, 3000], 11000)  # True, karena 8000 + 3000
ada_pasangan([5000, 12000, 8000], 10000)        # False
```
