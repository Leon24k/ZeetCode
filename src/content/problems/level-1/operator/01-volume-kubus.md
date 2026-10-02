---
title: Volume Bak Mandi
difficulty: gampang
patterns: [Pangkat]
function: volume_kubus
starter: |
  def volume_kubus(sisi):
      # sisi: panjang sisi bak mandi berbentuk kubus, dalam sentimeter
      # Kembalikan volume bak mandi dalam sentimeter kubik.
      pass


  print(volume_kubus(50))
tests:
  - call: "volume_kubus(50)"
    expected: 125000
  - call: "volume_kubus(3)"
    expected: 27
  - call: "volume_kubus(1)"
    expected: 1
  - call: "volume_kubus(0)"
    expected: 0
    label: sisi nol
hints:
  - "Volume kubus adalah sisi dikali sisi dikali sisi, atau sisi pangkat tiga."
  - "Di Python, pangkat ditulis dengan `**`. Kembalikan `sisi ** 3`."
solution: |
  def volume_kubus(sisi):
      return sisi ** 3
explanation: |
  Operator `**` digunakan untuk perpangkatan. `sisi ** 3` menghasilkan nilai yang sama dengan `sisi * sisi * sisi`, tetapi lebih ringkas, terutama untuk pangkat yang besar.

  Hati-hati, beberapa bahasa pemrograman dan kalkulator menggunakan `^` untuk pangkat. Di Python, `^` memiliki arti yang berbeda, sehingga `50 ^ 3` tidak menghasilkan 125000.
---

Pak Budi sedang membangun bak mandi berbentuk kubus di rumahnya. Sebelum mengecor, ia ingin tahu berapa banyak air yang bisa ditampung oleh bak mandi tersebut.

### Tugas kamu

Lengkapi fungsi `volume_kubus(sisi)` dengan ketentuan berikut:

- `sisi` adalah panjang sisi bak mandi dalam sentimeter.
- Kembalikan volumenya dalam sentimeter kubik.

### Contoh

```python
volume_kubus(50)  # 125000
volume_kubus(3)   # 27
```

**Catatan:** 1.000 sentimeter kubik sama dengan 1 liter, jadi bak mandi bersisi 50 cm bisa menampung 125 liter air.
