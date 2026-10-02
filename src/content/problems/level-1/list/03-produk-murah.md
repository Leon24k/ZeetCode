---
title: Saring Produk Murah
difficulty: sedang
patterns: [Filter]
function: produk_murah
starter: |
  def produk_murah(harga, batas):
      # harga: list berisi harga produk
      # batas: harga maksimal yang diinginkan
      # Kembalikan list harga yang tidak lebih dari batas, urutan tetap.
      pass


  print(produk_murah([15000, 8000, 22000, 5000], 10000))
tests:
  - call: "produk_murah([15000, 8000, 22000, 5000], 10000)"
    expected: "[8000, 5000]"
  - call: "produk_murah([10000, 12000], 10000)"
    expected: "[10000]"
    label: harga tepat di batas ikut diambil
  - call: "produk_murah([50000, 60000], 10000)"
    expected: "[]"
    label: tidak ada yang cukup murah
  - call: "produk_murah([], 10000)"
    expected: "[]"
    label: belum ada produk
hints:
  - "Siapkan list kosong untuk menampung hasilnya, misalnya `hasil = []`."
  - "Telusuri setiap harga. Jika harga tersebut `<= batas`, tambahkan ke hasil dengan `hasil.append(h)`. Setelah perulangan selesai, kembalikan `hasil`."
solution: |
  def produk_murah(harga, batas):
      hasil = []
      for h in harga:
          if h <= batas:
              hasil.append(h)
      return hasil
explanation: |
  Soal ini menggunakan pola **filter**, yaitu membuat list baru yang hanya berisi elemen yang memenuhi syarat tertentu. List aslinya tidak diubah sama sekali.

  Jika sudah terbiasa, kamu bisa menuliskannya dalam satu baris dengan *list comprehension*:

  ```python
  return [h for h in harga if h <= batas]
  ```

  Kedua versi menghasilkan list yang sama. Versi dengan perulangan biasa lebih mudah dipahami saat baru belajar, sedangkan versi *list comprehension* lebih ringkas.
---

Seorang mahasiswa sedang mencari barang di marketplace dengan anggaran terbatas. Ia ingin melihat hanya produk dengan harga yang sesuai anggarannya.

### Tugas kamu

Lengkapi fungsi `produk_murah(harga, batas)` dengan ketentuan berikut:

- `harga` adalah list berisi harga setiap produk.
- `batas` adalah harga maksimal yang diinginkan.
- Kembalikan **list baru** berisi harga yang **tidak lebih dari** `batas`.
- Urutan harga di hasil harus sama dengan urutan aslinya.

### Contoh

```python
produk_murah([15000, 8000, 22000, 5000], 10000)
# [8000, 5000]
```
