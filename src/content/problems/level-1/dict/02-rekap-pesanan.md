---
title: Rekap Pesanan Warteg
difficulty: gampang
patterns: [Hitung frekuensi]
function: rekap_pesanan
starter: |
  def rekap_pesanan(pesanan):
      # pesanan: list nama menu, contoh ["es teh", "gorengan", "es teh"]
      # Kembalikan dict berisi nama menu dan berapa kali menu itu dipesan.
      pass


  print(rekap_pesanan(["es teh", "gorengan", "es teh"]))
tests:
  - call: "rekap_pesanan(['es teh', 'gorengan', 'es teh'])"
    expected: "{'es teh': 2, 'gorengan': 1}"
  - call: "rekap_pesanan(['nasi telur', 'nasi telur', 'nasi telur', 'es jeruk'])"
    expected: "{'nasi telur': 3, 'es jeruk': 1}"
  - call: "rekap_pesanan(['kopi'])"
    expected: "{'kopi': 1}"
  - call: "rekap_pesanan([])"
    expected: "{}"
    label: belum ada pesanan
hints:
  - "Siapkan dict kosong terlebih dahulu, misalnya `jumlah = {}`. Setelah itu, telusuri setiap item di dalam `pesanan`."
  - "Setiap kali menemukan sebuah item, tambahkan hitungannya sebanyak 1. Masalahnya, item yang baru pertama kali muncul belum memiliki hitungan. Gunakan `jumlah.get(item, 0)` untuk mendapatkan hitungan saat ini (bernilai 0 jika belum ada)."
  - "Gabungkan keduanya menjadi `jumlah[item] = jumlah.get(item, 0) + 1`. Setelah perulangan selesai, kembalikan `jumlah`."
solution: |
  def rekap_pesanan(pesanan):
      jumlah = {}
      for item in pesanan:
          # hitungan saat ini (0 jika belum ada), lalu ditambah 1
          jumlah[item] = jumlah.get(item, 0) + 1
      return jumlah
explanation: |
  Soal ini menggunakan pola **hitung frekuensi**, salah satu pola yang paling sering muncul di soal wawancara kerja. Idenya sederhana: telusuri data satu kali dari awal sampai akhir, lalu catat setiap item ke dalam dict.

  Kamu mungkin bertanya, mengapa tidak menggunakan `pesanan.count(item)` untuk setiap item? Cara itu memang bisa, tetapi `count()` memeriksa seluruh list dari awal setiap kali dipanggil. Jika jumlah pesanannya ribuan, prosesnya akan menjadi sangat lambat. Dengan dict, kita cukup menelusuri list **satu kali** saja.
---

Saat jam makan siang, warteg sedang ramai. Mas kasir mencatat setiap pesanan yang masuk ke dalam sebuah list, satu menu untuk setiap pesanan. Di akhir hari, ia ingin tahu berapa kali setiap menu dipesan.

### Tugas kamu

Lengkapi fungsi `rekap_pesanan(pesanan)` dengan ketentuan berikut:

- `pesanan` adalah list berisi nama menu. Menu yang sama bisa muncul lebih dari sekali.
- Kembalikan dict berisi **nama menu → berapa kali dipesan**.
- Jika list kosong, kembalikan dict kosong `{}`.

### Contoh

```python
rekap_pesanan(["es teh", "gorengan", "es teh"])
# {'es teh': 2, 'gorengan': 1}

rekap_pesanan([])
# {}
```
