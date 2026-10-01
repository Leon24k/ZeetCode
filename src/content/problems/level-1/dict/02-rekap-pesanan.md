---
title: Rekap Pesanan Warteg
difficulty: gampang
patterns: [Hitung frekuensi]
function: rekap_pesanan
starter: |
  def rekap_pesanan(pesanan):
      # pesanan: list nama menu, contoh ["es teh", "gorengan", "es teh"]
      # kembalikan dict: menu -> berapa kali dipesan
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
  - "Siapin dict kosong dulu, misalnya `jumlah = {}`. Terus loop tiap item di `pesanan`."
  - "Tiap ketemu item, tambahin hitungannya 1. Masalahnya, item yang baru pertama muncul belum punya hitungan. Coba `jumlah.get(item, 0)` buat dapet hitungan sekarang (0 kalau belum ada)."
  - "Gabungin: `jumlah[item] = jumlah.get(item, 0) + 1`. Habis loop selesai, `return jumlah`."
solution: |
  def rekap_pesanan(pesanan):
      jumlah = {}
      for item in pesanan:
          # hitungan sekarang (0 kalau belum pernah ada) + 1
          jumlah[item] = jumlah.get(item, 0) + 1
      return jumlah
explanation: |
  Ini pola **hitung frekuensi**, salah satu pola paling sering muncul di soal interview. Intinya: jalan sekali dari depan ke belakang, catat tiap item di dict.

  Kenapa nggak pakai `pesanan.count(item)` buat tiap item? Bisa, tapi `count` itu ngecek seluruh list dari awal tiap kali dipanggil. Kalau pesanannya ribuan, jadi lambat banget. Pakai dict, kita cukup lewat list **sekali**.
---

Jam makan siang, warteg lagi rame. Mas kasir nyatet tiap pesanan yang masuk ke dalam list, satu menu per pesanan. Di akhir, dia mau tahu tiap menu dipesan berapa kali.

Bikin fungsi `rekap_pesanan(pesanan)`:

- `pesanan` adalah list nama menu (string). Menu yang sama bisa muncul berkali-kali.
- Kembalikan dict **nama menu → berapa kali dipesan**.
- Kalau list-nya kosong, kembalikan dict kosong `{}`.

### Contoh

```python
rekap_pesanan(["es teh", "gorengan", "es teh"])
# {'es teh': 2, 'gorengan': 1}

rekap_pesanan([])
# {}
```
