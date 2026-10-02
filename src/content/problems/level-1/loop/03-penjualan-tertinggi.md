---
title: Penjualan Tertinggi
difficulty: sedang
patterns: [Mencari nilai terbesar]
function: penjualan_tertinggi
starter: |
  def penjualan_tertinggi(penjualan):
      # penjualan: list jumlah gelas yang terjual setiap hari (tidak kosong)
      # Kembalikan penjualan paling banyak.
      pass


  print(penjualan_tertinggi([42, 58, 37, 61, 50]))
tests:
  - call: "penjualan_tertinggi([42, 58, 37, 61, 50])"
    expected: 61
  - call: "penjualan_tertinggi([15])"
    expected: 15
    label: hanya satu hari
  - call: "penjualan_tertinggi([90, 20, 30])"
    expected: 90
    label: nilai terbesar di awal
  - call: "penjualan_tertinggi([0, 0, 0])"
    expected: 0
    label: tidak ada yang terjual
hints:
  - "Bayangkan kamu membaca catatan penjualan dari hari pertama. Kamu cukup mengingat satu angka saja, yaitu penjualan terbesar yang sudah kamu lihat sejauh ini."
  - "Gunakan elemen pertama sebagai nilai awal: `tertinggi = penjualan[0]`. Setelah itu, telusuri setiap angka. Jika angka tersebut lebih besar dari `tertinggi`, perbarui `tertinggi`."
  - "Jangan memulai dengan `tertinggi = 0`. Untuk soal ini memang tidak masalah, tetapi kebiasaan itu akan menghasilkan jawaban salah jika semua datanya bernilai negatif."
solution: |
  def penjualan_tertinggi(penjualan):
      tertinggi = penjualan[0]
      for jumlah in penjualan:
          if jumlah > tertinggi:
              tertinggi = jumlah
      return tertinggi
explanation: |
  Soal ini menggunakan pola **mencari nilai terbesar**. Idenya adalah menyimpan "juara sementara", lalu menggantinya setiap kali ditemukan nilai yang lebih besar.

  Mengapa nilai awalnya diambil dari elemen pertama, bukan `0`? Karena `0` belum tentu ada di dalam data. Misalnya, untuk data suhu `[-5, -2, -8]`, nilai awal `0` akan menghasilkan jawaban `0`, padahal jawaban yang benar adalah `-2`. Dengan memulai dari elemen pertama, jawabanmu selalu berasal dari data yang sebenarnya.

  Python memiliki fungsi bawaan `max(penjualan)` dengan hasil yang sama. Namun, pola ini perlu kamu pahami karena sering dimodifikasi, misalnya untuk mencari **hari** dengan penjualan tertinggi, bukan sekadar angkanya.
---

Pak Darto berjualan es dawet di depan sekolah. Setiap hari, ia mencatat berapa gelas yang terjual. Di akhir minggu, ia ingin tahu rekor penjualan terbanyaknya.

### Tugas kamu

Lengkapi fungsi `penjualan_tertinggi(penjualan)` dengan ketentuan berikut:

- `penjualan` adalah list berisi jumlah gelas yang terjual setiap hari. List ini selalu berisi minimal satu data.
- Kembalikan jumlah penjualan **paling banyak**.

Untuk latihan ini, coba gunakan perulangan, bukan fungsi bawaan `max()`.

### Contoh

```python
penjualan_tertinggi([42, 58, 37, 61, 50])  # 61
penjualan_tertinggi([15])                  # 15
```
