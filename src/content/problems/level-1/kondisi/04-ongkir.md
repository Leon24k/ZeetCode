---
title: Ongkos Kirim
difficulty: sedang
patterns: [if/elif/else, Rentang nilai]
function: ongkir
starter: |
  def ongkir(jarak_km):
      # jarak_km: jarak pengiriman dalam kilometer
      # Kembalikan ongkos kirim sesuai tabel tarif di soal.
      pass


  print(ongkir(3))
tests:
  - call: "ongkir(3)"
    expected: 10000
  - call: "ongkir(7)"
    expected: 15000
  - call: "ongkir(15)"
    expected: 25000
  - call: "ongkir(5)"
    expected: 10000
    label: tepat 5 km masih tarif pertama
  - call: "ongkir(10)"
    expected: 15000
    label: tepat 10 km masih tarif kedua
  - call: "ongkir(0)"
    expected: 10000
    label: jarak nol
hints:
  - "Perhatikan kata \"sampai\" pada tabel. Jarak tepat 5 km masih termasuk tarif pertama, sehingga syaratnya adalah `jarak_km <= 5`."
  - "Setelah memeriksa `jarak_km <= 5`, periksa `jarak_km <= 10` dengan `elif`. Kamu tidak perlu menulis `jarak_km > 5` karena kasus itu sudah tersaring oleh syarat sebelumnya."
  - "Jarak di atas 10 km cukup ditangani dengan `else`."
solution: |
  def ongkir(jarak_km):
      if jarak_km <= 5:
          return 10000
      elif jarak_km <= 10:
          return 15000
      else:
          return 25000
explanation: |
  Soal ini mirip dengan soal predikat nilai, tetapi arah pemeriksaannya dibalik. Kali ini, kita mulai dari jarak yang **paling kecil**.

  Polanya tetap sama: setiap `elif` hanya akan diperiksa jika semua syarat di atasnya tidak terpenuhi. Karena itu, `elif jarak_km <= 10` otomatis berarti "lebih dari 5 sampai 10 km".

  Perhatikan juga test untuk jarak tepat 5 km dan 10 km. Kasus batas seperti ini adalah tempat bug paling sering bersembunyi, jadi biasakan mengujinya.
---

Sebuah toko kue rumahan menyediakan layanan antar sendiri. Ongkos kirimnya ditentukan oleh jarak pengiriman.

| Jarak               | Ongkos kirim |
| ------------------- | ------------ |
| sampai 5 km         | Rp10.000     |
| lebih dari 5 sampai 10 km | Rp15.000 |
| lebih dari 10 km    | Rp25.000     |

### Tugas kamu

Lengkapi fungsi `ongkir(jarak_km)` dengan ketentuan berikut:

- `jarak_km` adalah jarak pengiriman dalam kilometer (tidak negatif).
- Kembalikan ongkos kirim dalam bentuk angka sesuai tabel di atas.

### Contoh

```python
ongkir(3)   # 10000
ongkir(7)   # 15000
ongkir(15)  # 25000
```
