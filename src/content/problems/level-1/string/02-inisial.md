---
title: Inisial Nama
difficulty: gampang
patterns: [split, Index string]
function: inisial
starter: |
  def inisial(nama):
      # nama: nama lengkap, kata-kata dipisahkan spasi
      # Kembalikan huruf pertama setiap kata dalam huruf kapital.
      pass


  print(inisial("Rizky Pratama"))
tests:
  - call: "inisial('Rizky Pratama')"
    expected: "'RP'"
  - call: "inisial('dewi ayu lestari')"
    expected: "'DAL'"
    label: huruf kecil semua
  - call: "inisial('Budi')"
    expected: "'B'"
    label: hanya satu kata
  - call: "inisial('  andi   saputra ')"
    expected: "'AS'"
    label: spasi berlebih
hints:
  - "Pecah nama menjadi daftar kata dengan `nama.split()`. Tanpa argumen, `split()` otomatis mengabaikan spasi yang berlebih."
  - "Telusuri setiap kata, ambil huruf pertamanya dengan `kata[0]`, lalu kumpulkan ke dalam sebuah string. Jangan lupa ubah hasil akhirnya menjadi huruf kapital dengan `.upper()`."
solution: |
  def inisial(nama):
      hasil = ""
      for kata in nama.split():
          hasil += kata[0]
      return hasil.upper()
explanation: |
  Soal ini menggabungkan tiga kemampuan: memecah teks dengan `split()`, mengambil karakter dengan index, dan menyusun string baru di dalam perulangan.

  Ada satu sifat `split()` yang sangat membantu. Jika dipanggil tanpa argumen, `split()` mengabaikan spasi di awal, di akhir, dan spasi ganda di antara kata. Karena itu, test terakhir tetap menghasilkan `['andi', 'saputra']`. Jika kamu menulis `split(" ")`, hasilnya akan berisi string kosong dan `kata[0]` akan menghasilkan `IndexError`.

  Versi yang lebih ringkas bisa ditulis dengan `join()`:

  ```python
  return "".join(kata[0] for kata in nama.split()).upper()
  ```
---

Bagian administrasi kampus ingin membuat kode singkat dari nama mahasiswa untuk dicetak di kartu loker. Kode tersebut berupa inisial, yaitu huruf pertama dari setiap kata pada nama lengkap.

### Tugas kamu

Lengkapi fungsi `inisial(nama)` dengan ketentuan berikut:

- `nama` adalah nama lengkap, dengan setiap kata dipisahkan spasi. Nama selalu berisi minimal satu kata.
- Kembalikan gabungan huruf pertama setiap kata dalam **huruf kapital**.

### Contoh

```python
inisial("Rizky Pratama")     # 'RP'
inisial("dewi ayu lestari")  # 'DAL'
```
