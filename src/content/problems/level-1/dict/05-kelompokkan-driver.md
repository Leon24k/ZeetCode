---
title: Kelompokkan Driver per Kota
difficulty: menantang
patterns: [Grouping]
function: kelompokkan_driver
starter: |
  def kelompokkan_driver(data):
      # data: list of tuple (nama, kota)
      # kembalikan dict: kota -> list nama driver (urut sesuai data)
      pass


  print(kelompokkan_driver([("Asep", "Bandung"), ("Joko", "Solo"), ("Ujang", "Bandung")]))
tests:
  - call: "kelompokkan_driver([('Asep', 'Bandung'), ('Joko', 'Solo'), ('Ujang', 'Bandung')])"
    expected: "{'Bandung': ['Asep', 'Ujang'], 'Solo': ['Joko']}"
  - call: "kelompokkan_driver([('Made', 'Denpasar')])"
    expected: "{'Denpasar': ['Made']}"
  - call: "kelompokkan_driver([('Rina', 'Medan'), ('Tono', 'Medan'), ('Ana', 'Medan')])"
    expected: "{'Medan': ['Rina', 'Tono', 'Ana']}"
    label: semua dari kota yang sama, urutan nama harus dijaga
  - call: "kelompokkan_driver([])"
    expected: "{}"
    label: belum ada driver
hints:
  - "Hasilnya dict yang **value-nya list**. Siapin `hasil = {}`, lalu loop pakai `for nama, kota in data:` (tuple bisa langsung dibongkar jadi dua variabel)."
  - "Tiap ketemu kota yang **belum ada** di `hasil`, bikinin list kosong dulu: `hasil[kota] = []`. Setelah itu baru `hasil[kota].append(nama)`."
  - "Urutannya: cek kota belum ada → bikin list kosong → append nama. Append-nya dilakukan untuk **semua** driver, bukan cuma yang kotanya baru."
solution: |
  def kelompokkan_driver(data):
      hasil = {}
      for nama, kota in data:
          if kota not in hasil:
              hasil[kota] = []       # kota baru: siapin "rombongan" kosong
          hasil[kota].append(nama)   # masukin driver ke rombongan kotanya
      return hasil
explanation: |
  Ini pola **grouping**: value di dict bukan angka, tapi **list** yang terus diisi.

  Kesalahan paling umum: langsung `hasil[kota].append(nama)` tanpa nyiapin list-nya dulu, hasilnya `KeyError` karena kotanya belum ada. Makanya ada cek `if kota not in hasil`.

  Versi singkat (buat yang penasaran): `hasil.setdefault(kota, []).append(nama)`. Hasilnya sama, tapi versi panjang di atas lebih gampang dibaca waktu baru belajar.
---

Kamu magang di kantor aplikasi ojol. Tim operasional punya daftar driver baru, tiap driver dicatat sebagai pasangan `(nama, kota)`. Mereka minta datanya dikelompokkan per kota supaya gampang dibagi ke tiap kantor cabang.

Bikin fungsi `kelompokkan_driver(data)`:

- `data` adalah list of tuple `(nama, kota)`.
- Kembalikan dict **kota → list nama driver** di kota itu.
- Urutan nama di dalam list harus **sesuai urutan di data**.
- Kalau `data` kosong, kembalikan `{}`.

### Contoh

```python
data = [("Asep", "Bandung"), ("Joko", "Solo"), ("Ujang", "Bandung")]

kelompokkan_driver(data)
# {'Bandung': ['Asep', 'Ujang'], 'Solo': ['Joko']}
```
