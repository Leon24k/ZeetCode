---
title: Kartu Nama Peserta
difficulty: gampang
patterns: [f-string]
function: kartu_nama
starter: |
  def kartu_nama(nama, umur, kota):
      # nama: nama peserta (teks)
      # umur: umur peserta (angka)
      # kota: kota asal peserta (teks)
      # Kembalikan teks dengan format "Sari (19) dari Bandung".
      pass


  print(kartu_nama("Sari", 19, "Bandung"))
tests:
  - call: "kartu_nama('Sari', 19, 'Bandung')"
    expected: "'Sari (19) dari Bandung'"
  - call: "kartu_nama('Made', 22, 'Denpasar')"
    expected: "'Made (22) dari Denpasar'"
  - call: "kartu_nama('Ucok', 17, 'Medan')"
    expected: "'Ucok (17) dari Medan'"
hints:
  - "`umur` bertipe angka, sehingga tidak bisa langsung digabungkan dengan teks menggunakan `+`. Cara paling mudah adalah menggunakan f-string."
  - "Tulis `f\"{nama} ({umur}) dari {kota}\"`. Perhatikan spasi dan tanda kurungnya."
solution: |
  def kartu_nama(nama, umur, kota):
      return f"{nama} ({umur}) dari {kota}"
explanation: |
  Soal ini menunjukkan kelebihan f-string dibandingkan menggabungkan teks dengan `+`.

  Jika menggunakan `+`, kamu perlu mengubah `umur` menjadi teks terlebih dahulu:

  ```python
  return nama + " (" + str(umur) + ") dari " + kota
  ```

  Cara tersebut benar, tetapi lebih panjang dan rawan salah spasi. Dengan f-string, setiap nilai di dalam kurung kurawal otomatis diubah menjadi teks, sehingga kodenya lebih ringkas dan mudah dibaca.
---

Panitia lomba debat tingkat nasional sedang mencetak kartu nama untuk setiap peserta. Di kartu tersebut, tercantum nama, umur, dan kota asal peserta.

### Tugas kamu

Lengkapi fungsi `kartu_nama(nama, umur, kota)` dengan ketentuan berikut:

- `nama` dan `kota` bertipe teks, sedangkan `umur` bertipe angka.
- Kembalikan teks dengan format `"<nama> (<umur>) dari <kota>"`.

### Contoh

```python
kartu_nama("Sari", 19, "Bandung")  # 'Sari (19) dari Bandung'
```
