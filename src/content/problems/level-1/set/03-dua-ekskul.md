---
title: Ikut Dua Ekskul
difficulty: sedang
patterns: [Irisan set]
function: ikut_keduanya
starter: |
  def ikut_keduanya(pramuka, futsal):
      # pramuka: list nama anggota pramuka
      # futsal: list nama anggota futsal
      # Kembalikan list nama yang ikut keduanya, diurutkan sesuai abjad.
      pass


  print(ikut_keduanya(["Andi", "Budi", "Citra"], ["Citra", "Dewi", "Andi"]))
tests:
  - call: "ikut_keduanya(['Andi', 'Budi', 'Citra'], ['Citra', 'Dewi', 'Andi'])"
    expected: "['Andi', 'Citra']"
  - call: "ikut_keduanya(['Eko'], ['Fajar'])"
    expected: "[]"
    label: tidak ada yang ikut keduanya
  - call: "ikut_keduanya(['Gita', 'Hana'], ['Hana', 'Gita'])"
    expected: "['Gita', 'Hana']"
    label: semua anggota sama
  - call: "ikut_keduanya(['Budi', 'Budi', 'Ani'], ['Budi'])"
    expected: "['Budi']"
    label: nama tercatat dobel di daftar
hints:
  - "Ubah kedua list menjadi set terlebih dahulu dengan `set(pramuka)` dan `set(futsal)`."
  - "Nama yang ada di kedua set bisa didapatkan dengan operasi irisan `&`. Setelah itu, urutkan hasilnya dengan `sorted()`, yang otomatis mengembalikan list."
solution: |
  def ikut_keduanya(pramuka, futsal):
      sama = set(pramuka) & set(futsal)
      return sorted(sama)
explanation: |
  Operasi **irisan** (`&`) mengambil data yang ada di kedua set sekaligus. Tanpa set, kamu perlu menelusuri satu list dan memeriksa setiap nama di list lainnya. Cara itu lebih panjang dan lebih lambat.

  Set juga otomatis menangani nama yang tercatat dobel, seperti pada test terakhir. Nama "Budi" yang muncul dua kali di daftar pramuka hanya muncul satu kali di hasil.

  Mengapa hasilnya perlu diurutkan dengan `sorted()`? Karena set tidak memiliki urutan yang pasti. Dengan mengurutkannya, hasil fungsi menjadi konsisten dan mudah dibaca. Selain itu, `sorted()` mengembalikan list, sesuai dengan yang diminta soal.
---

Pembina OSIS ingin menyusun jadwal kegiatan agar tidak bentrok. Langkah pertamanya adalah mencari tahu siapa saja siswa yang mengikuti dua ekstrakurikuler sekaligus, yaitu pramuka dan futsal.

### Tugas kamu

Lengkapi fungsi `ikut_keduanya(pramuka, futsal)` dengan ketentuan berikut:

- `pramuka` dan `futsal` adalah list berisi nama anggota setiap ekskul.
- Kembalikan **list** berisi nama siswa yang ikut **kedua** ekskul.
- Setiap nama hanya muncul satu kali, dan list diurutkan sesuai abjad.

### Contoh

```python
ikut_keduanya(["Andi", "Budi", "Citra"], ["Citra", "Dewi", "Andi"])
# ['Andi', 'Citra']
```
