---
title: Kartu Ucapan
difficulty: sedang
patterns: [Menggabungkan teks]
function: ucapan
starter: |
  def ucapan(nama, acara):
      # nama: nama penerima kartu, contoh "Rina"
      # acara: nama acaranya, contoh "ulang tahun"
      # Kembalikan teks "Selamat ulang tahun, Rina!"
      pass


  print(ucapan("Rina", "ulang tahun"))
tests:
  - call: "ucapan('Rina', 'ulang tahun')"
    expected: "'Selamat ulang tahun, Rina!'"
  - call: "ucapan('Pak Darto', 'Hari Raya')"
    expected: "'Selamat Hari Raya, Pak Darto!'"
  - call: "ucapan('Kak Dewi', 'wisuda')"
    expected: "'Selamat wisuda, Kak Dewi!'"
hints:
  - "Perhatikan urutannya. Kalimatnya diawali kata `Selamat`, lalu nama acara, lalu nama penerima. Urutan parameternya tidak sama dengan urutan di kalimat."
  - "Susun bagian-bagiannya: `\"Selamat \"` + `acara` + `\", \"` + `nama` + `\"!\"`. Ada spasi setelah `Selamat` dan setelah koma."
solution: |
  def ucapan(nama, acara):
      return "Selamat " + acara + ", " + nama + "!"
explanation: |
  Soal ini sedikit lebih menantang karena ada lima potong teks yang harus digabungkan dengan urutan dan spasi yang tepat.

  Satu hal penting yang dilatih di sini: **urutan parameter tidak harus sama dengan urutan penggunaannya**. Parameter `nama` ditulis lebih dulu, tetapi di dalam kalimat, nama justru muncul di bagian akhir.

  Jika test gagal, bandingkan baris **Seharusnya** dan **Hasilmu** dengan teliti, karakter demi karakter. Biasanya yang kurang adalah spasi atau tanda baca.

  Di topik berikutnya, kamu akan mempelajari *f-string*, cara yang jauh lebih rapi untuk menyusun teks seperti ini.
---

Sebuah toko percetakan ingin membuat kartu ucapan secara otomatis. Pelanggan cukup mengisi nama penerima dan nama acaranya, lalu kalimat ucapan dibuat oleh program.

### Tugas kamu

Lengkapi fungsi `ucapan(nama, acara)` dengan ketentuan berikut:

- `nama` adalah nama penerima kartu.
- `acara` adalah nama acaranya, misalnya `"ulang tahun"` atau `"wisuda"`.
- Kembalikan teks dengan format `"Selamat <acara>, <nama>!"`

### Contoh

```python
ucapan("Rina", "ulang tahun")    # 'Selamat ulang tahun, Rina!'
ucapan("Pak Darto", "Hari Raya") # 'Selamat Hari Raya, Pak Darto!'
```
