---
title: Harga Tiket Kolam Renang
difficulty: menantang
patterns: [if/elif/else, Operator logika]
function: harga_tiket
starter: |
  def harga_tiket(umur, hari):
      # umur: umur pengunjung (angka bulat)
      # hari: nama hari dalam huruf kecil, contoh "senin" atau "minggu"
      # Kembalikan harga tiket sesuai aturan di soal.
      pass


  print(harga_tiket(25, "senin"))
tests:
  - call: "harga_tiket(25, 'senin')"
    expected: 20000
  - call: "harga_tiket(25, 'minggu')"
    expected: 30000
    label: dewasa di akhir pekan
  - call: "harga_tiket(8, 'sabtu')"
    expected: 15000
    label: anak-anak di akhir pekan
  - call: "harga_tiket(8, 'rabu')"
    expected: 10000
    label: anak-anak di hari biasa
  - call: "harga_tiket(3, 'minggu')"
    expected: 0
    label: balita selalu gratis
  - call: "harga_tiket(12, 'jumat')"
    expected: 10000
    label: umur 12 masih anak-anak
  - call: "harga_tiket(13, 'jumat')"
    expected: 20000
    label: umur 13 sudah dewasa
hints:
  - "Pisahkan masalahnya menjadi dua bagian. Pertama, tentukan kelompok umur pengunjung. Kedua, tentukan apakah harinya termasuk akhir pekan."
  - "Hari termasuk akhir pekan jika `hari == \"sabtu\" or hari == \"minggu\"`. Simpan hasilnya ke variabel, misalnya `akhir_pekan`, agar kode lebih mudah dibaca."
  - "Periksa balita terlebih dahulu karena mereka selalu gratis, apa pun harinya. Setelah itu, periksa anak-anak (`umur <= 12`), lalu dewasa. Di setiap kelompok, gunakan `akhir_pekan` untuk memilih harganya."
solution: |
  def harga_tiket(umur, hari):
      akhir_pekan = hari == "sabtu" or hari == "minggu"

      if umur < 5:
          return 0
      elif umur <= 12:
          if akhir_pekan:
              return 15000
          return 10000
      else:
          if akhir_pekan:
              return 30000
          return 20000
explanation: |
  Soal ini menggabungkan beberapa hal yang sudah kamu pelajari:

  - **Operator logika** `or` untuk menentukan akhir pekan.
  - **Variabel bertipe `bool`** (`akhir_pekan`) untuk menyimpan hasil pemeriksaan agar tidak ditulis berulang.
  - **Kondisi bersarang**, yaitu `if` di dalam `if`.

  Urutan pemeriksaan juga berperan penting. Balita diperiksa paling awal karena aturannya tidak bergantung pada hari. Jika balita diperiksa setelah anak-anak, umur 3 tahun akan terhitung sebagai anak-anak dan dikenai biaya.

  Kesalahan yang sering terjadi adalah menulis `hari == "sabtu" or "minggu"`. Penulisan ini selalu bernilai `True` karena teks `"minggu"` dianggap benar oleh Python. Selalu tulis perbandingannya secara lengkap di kedua sisi `or`.
---

Sebuah kolam renang di pinggir kota memiliki aturan harga tiket yang berbeda berdasarkan umur pengunjung dan harinya.

| Pengunjung               | Hari biasa | Sabtu & Minggu |
| ------------------------ | ---------- | -------------- |
| Balita (di bawah 5 tahun) | gratis    | gratis         |
| Anak-anak (5–12 tahun)   | Rp10.000   | Rp15.000       |
| Dewasa (13 tahun ke atas) | Rp20.000  | Rp30.000       |

### Tugas kamu

Lengkapi fungsi `harga_tiket(umur, hari)` dengan ketentuan berikut:

- `umur` adalah umur pengunjung berupa angka bulat.
- `hari` adalah nama hari dalam huruf kecil, misalnya `"senin"` atau `"minggu"`.
- Kembalikan harga tiket dalam bentuk angka sesuai tabel di atas.

### Contoh

```python
harga_tiket(25, "senin")   # 20000
harga_tiket(8, "sabtu")    # 15000
harga_tiket(3, "minggu")   # 0
```
