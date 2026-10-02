---
title: Antrean Pertama dan Terakhir
difficulty: gampang
patterns: [Index list]
function: ujung_antrean
starter: |
  def ujung_antrean(antrean):
      # antrean: list nama, urut dari yang paling depan (tidak kosong)
      # Kembalikan list berisi [nama paling depan, nama paling belakang].
      pass


  print(ujung_antrean(["Andi", "Budi", "Citra"]))
tests:
  - call: "ujung_antrean(['Andi', 'Budi', 'Citra'])"
    expected: "['Andi', 'Citra']"
  - call: "ujung_antrean(['Dewi', 'Eko'])"
    expected: "['Dewi', 'Eko']"
  - call: "ujung_antrean(['Fajar'])"
    expected: "['Fajar', 'Fajar']"
    label: hanya satu orang dalam antrean
hints:
  - "Orang paling depan berada di index `0`."
  - "Orang paling belakang bisa diambil dengan index negatif `-1`, tanpa perlu menghitung panjang list. Kembalikan keduanya dalam bentuk list: `[antrean[0], antrean[-1]]`."
solution: |
  def ujung_antrean(antrean):
      return [antrean[0], antrean[-1]]
explanation: |
  Soal ini melatih dua cara mengakses list: index positif untuk menghitung dari depan, dan index negatif untuk menghitung dari belakang.

  Tanpa index negatif, kamu perlu menulis `antrean[len(antrean) - 1]` untuk mengambil elemen terakhir. Cara tersebut benar, tetapi `antrean[-1]` jauh lebih ringkas dan mudah dibaca.

  Perhatikan test terakhir. Jika antrean hanya berisi satu orang, index `0` dan `-1` menunjuk ke orang yang sama. Hasilnya tetap benar tanpa perlu pemeriksaan tambahan.
---

Petugas puskesmas ingin menampilkan dua informasi di papan antrean, yaitu siapa yang sedang dilayani (paling depan) dan siapa yang baru saja mendaftar (paling belakang).

### Tugas kamu

Lengkapi fungsi `ujung_antrean(antrean)` dengan ketentuan berikut:

- `antrean` adalah list berisi nama pasien, urut dari yang paling depan. List ini selalu berisi minimal satu nama.
- Kembalikan **list** berisi dua elemen: nama paling depan dan nama paling belakang.

### Contoh

```python
ujung_antrean(["Andi", "Budi", "Citra"])  # ['Andi', 'Citra']
ujung_antrean(["Fajar"])                  # ['Fajar', 'Fajar']
```
