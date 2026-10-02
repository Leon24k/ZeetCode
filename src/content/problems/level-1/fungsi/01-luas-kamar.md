---
title: Luas Kamar Kos
difficulty: gampang
patterns: [Fungsi dengan return]
function: luas_kamar
starter: |
  def luas_kamar(panjang, lebar):
      # panjang dan lebar kamar dalam meter
      # Kembalikan luas kamar dalam meter persegi.
      pass


  print(luas_kamar(3, 4))
tests:
  - call: "luas_kamar(3, 4)"
    expected: 12
  - call: "luas_kamar(2.5, 4)"
    expected: 10.0
    label: ukuran desimal
  - call: "luas_kamar(3, 3)"
    expected: 9
    label: kamar berbentuk persegi
hints:
  - "Luas persegi panjang adalah panjang dikali lebar."
  - "Tulis `return panjang * lebar`. Pastikan kamu menggunakan `return`, bukan `print()`."
solution: |
  def luas_kamar(panjang, lebar):
      return panjang * lebar
explanation: |
  Soal ini sengaja dibuat sederhana agar kamu fokus pada cara kerja fungsi: menerima data melalui **parameter**, mengolahnya, lalu mengirim hasilnya dengan **`return`**.

  Coba ganti `return` dengan `print()`, lalu jalankan lagi. Semua test akan gagal dengan keterangan "Fungsi kamu mengembalikan None". Itu karena `print()` hanya menampilkan teks, sedangkan sistem test membutuhkan nilai yang dikembalikan.
---

Pemilik kos sedang mendata ukuran setiap kamar untuk menentukan harga sewa. Ia membutuhkan fungsi sederhana untuk menghitung luas kamar.

### Tugas kamu

Lengkapi fungsi `luas_kamar(panjang, lebar)` dengan ketentuan berikut:

- `panjang` dan `lebar` adalah ukuran kamar dalam meter. Nilainya bisa berupa angka bulat atau desimal.
- Kembalikan luas kamar dalam meter persegi.

### Contoh

```python
luas_kamar(3, 4)    # 12
luas_kamar(2.5, 4)  # 10.0
```
