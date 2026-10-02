---
title: Tiga Skor Teratas
difficulty: sedang
patterns: [Sorting, Slicing]
function: tiga_teratas
starter: |
  def tiga_teratas(skor):
      # skor: list berisi skor peserta lomba
      # Kembalikan list berisi maksimal 3 skor tertinggi, urut dari yang terbesar.
      pass


  print(tiga_teratas([70, 95, 80, 60, 88]))
tests:
  - call: "tiga_teratas([70, 95, 80, 60, 88])"
    expected: "[95, 88, 80]"
  - call: "tiga_teratas([50, 90])"
    expected: "[90, 50]"
    label: peserta kurang dari tiga
  - call: "tiga_teratas([80, 80, 75, 80])"
    expected: "[80, 80, 80]"
    label: ada skor yang sama
  - call: "tiga_teratas([])"
    expected: "[]"
    label: belum ada peserta
hints:
  - "Urutkan skor dari yang terbesar terlebih dahulu dengan `sorted(skor, reverse=True)`."
  - "Setelah diurutkan, ambil tiga elemen pertama dengan slicing `[:3]`. Slicing tidak akan error meskipun isi list kurang dari tiga."
solution: |
  def tiga_teratas(skor):
      urut = sorted(skor, reverse=True)
      return urut[:3]
explanation: |
  Soal ini menggabungkan dua kemampuan list: **mengurutkan** dan **slicing**.

  Ada satu sifat slicing yang sangat berguna di sini. Jika jumlah elemennya kurang dari yang diminta, slicing tidak menghasilkan error, melainkan mengembalikan elemen yang tersedia saja. Karena itu, `[50, 90][:3]` aman dan menghasilkan `[50, 90]`.

  Kita juga sengaja menggunakan `sorted()`, bukan `skor.sort()`. `sorted()` membuat list baru, sehingga data asli milik pemanggil fungsi tidak ikut berubah. Kebiasaan tidak mengubah data masukan akan membuat fungsimu lebih aman dipakai.
---

Panitia lomba cerdas cermat 17 Agustus ingin mengumumkan juara 1, 2, dan 3. Mereka sudah mengumpulkan skor semua peserta dalam sebuah list.

### Tugas kamu

Lengkapi fungsi `tiga_teratas(skor)` dengan ketentuan berikut:

- `skor` adalah list berisi skor setiap peserta.
- Kembalikan list berisi **tiga skor tertinggi**, diurutkan dari yang terbesar.
- Jika peserta kurang dari tiga, kembalikan semua skor yang ada, tetap diurutkan dari yang terbesar.

### Contoh

```python
tiga_teratas([70, 95, 80, 60, 88])  # [95, 88, 80]
tiga_teratas([50, 90])              # [90, 50]
```
