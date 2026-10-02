---
title: Kelompokkan Driver per Kota
difficulty: menantang
patterns: [Grouping]
function: kelompokkan_driver
starter: |
  def kelompokkan_driver(data):
      # data: list berisi tuple (nama, kota)
      # Kembalikan dict berisi kota dan list nama driver di kota tersebut.
      pass


  print(kelompokkan_driver([("Asep", "Bandung"), ("Joko", "Solo"), ("Ujang", "Bandung")]))
tests:
  - call: "kelompokkan_driver([('Asep', 'Bandung'), ('Joko', 'Solo'), ('Ujang', 'Bandung')])"
    expected: "{'Bandung': ['Asep', 'Ujang'], 'Solo': ['Joko']}"
  - call: "kelompokkan_driver([('Made', 'Denpasar')])"
    expected: "{'Denpasar': ['Made']}"
  - call: "kelompokkan_driver([('Rina', 'Medan'), ('Tono', 'Medan'), ('Ana', 'Medan')])"
    expected: "{'Medan': ['Rina', 'Tono', 'Ana']}"
    label: semua dari kota yang sama, urutan nama harus tetap
  - call: "kelompokkan_driver([])"
    expected: "{}"
    label: belum ada driver
hints:
  - "Hasil yang diminta adalah dict yang **value-nya berupa list**. Siapkan `hasil = {}`, lalu telusuri data dengan `for nama, kota in data:`. Tuple bisa langsung dipecah menjadi dua variabel seperti ini."
  - "Setiap kali menemukan kota yang **belum ada** di `hasil`, buatkan list kosong terlebih dahulu dengan `hasil[kota] = []`. Setelah itu, tambahkan namanya dengan `hasil[kota].append(nama)`."
  - "Perhatikan urutannya: periksa apakah kota belum ada, buat list kosong jika perlu, lalu tambahkan nama. Langkah `append` dilakukan untuk **semua** driver, bukan hanya untuk driver dari kota baru."
solution: |
  def kelompokkan_driver(data):
      hasil = {}
      for nama, kota in data:
          if kota not in hasil:
              hasil[kota] = []       # kota baru: siapkan list kosong
          hasil[kota].append(nama)   # masukkan driver ke kelompok kotanya
      return hasil
explanation: |
  Soal ini menggunakan pola **grouping** (pengelompokan). Bedanya dengan soal sebelumnya, value di dalam dict bukan lagi angka, melainkan **list** yang terus diisi.

  Kesalahan yang paling sering terjadi adalah langsung menulis `hasil[kota].append(nama)` tanpa menyiapkan list-nya terlebih dahulu. Akibatnya, muncul `KeyError` karena kota tersebut belum ada di dict. Itulah fungsi pemeriksaan `if kota not in hasil`.

  Sebagai tambahan, ada cara yang lebih singkat: `hasil.setdefault(kota, []).append(nama)`. Hasilnya sama persis, tetapi versi yang lebih panjang di atas lebih mudah dipahami saat kamu baru belajar.
---

Kamu sedang magang di kantor sebuah aplikasi ojek online. Tim operasional memiliki daftar driver baru. Setiap driver dicatat sebagai pasangan `(nama, kota)`. Mereka meminta bantuanmu untuk mengelompokkan data tersebut per kota agar mudah dibagikan ke setiap kantor cabang.

### Tugas kamu

Lengkapi fungsi `kelompokkan_driver(data)` dengan ketentuan berikut:

- `data` adalah list berisi tuple `(nama, kota)`.
- Kembalikan dict berisi **kota → list nama driver** di kota tersebut.
- Urutan nama di dalam list harus **sesuai dengan urutan di data**.
- Jika `data` kosong, kembalikan `{}`.

### Contoh

```python
data = [("Asep", "Bandung"), ("Joko", "Solo"), ("Ujang", "Bandung")]

kelompokkan_driver(data)
# {'Bandung': ['Asep', 'Ujang'], 'Solo': ['Joko']}
```
