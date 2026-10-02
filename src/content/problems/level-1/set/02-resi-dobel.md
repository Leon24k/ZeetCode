---
title: Cek Nomor Resi Dobel
difficulty: gampang
patterns: ["Pernah lihat? (seen)"]
function: ada_duplikat
starter: |
  def ada_duplikat(resi):
      # resi: list berisi nomor resi paket
      # Kembalikan True jika ada nomor resi yang muncul lebih dari sekali.
      pass


  print(ada_duplikat(["JNE01", "JNE02", "JNE01"]))
tests:
  - call: "ada_duplikat(['JNE01', 'JNE02', 'JNE01'])"
    expected: true
  - call: "ada_duplikat(['JNE01', 'JNE02', 'JNE03'])"
    expected: false
  - call: "ada_duplikat(['SPX9'])"
    expected: false
    label: hanya satu paket
  - call: "ada_duplikat([])"
    expected: false
    label: belum ada paket
  - call: "ada_duplikat(['A1', 'B2', 'C3', 'D4', 'B2'])"
    expected: true
    label: duplikat di posisi berjauhan
hints:
  - "Jika list tidak memiliki duplikat, banyaknya elemen list akan sama dengan banyaknya elemen setelah diubah menjadi set."
  - "Bandingkan `len(set(resi))` dengan `len(resi)`. Jika hasilnya berbeda, berarti ada nomor yang dobel. Ingat, yang dikembalikan harus berupa `True` atau `False`."
solution: |
  def ada_duplikat(resi):
      return len(set(resi)) != len(resi)
explanation: |
  Soal ini bisa diselesaikan dengan dua cara.

  **Cara pertama** adalah membandingkan panjang list dengan panjang set-nya, seperti pada solusi di atas. Jika ada duplikat, set akan menjadi lebih pendek.

  **Cara kedua** menggunakan pola **"pernah lihat?"**:

  ```python
  def ada_duplikat(resi):
      sudah_lihat = set()
      for r in resi:
          if r in sudah_lihat:
              return True
          sudah_lihat.add(r)
      return False
  ```

  Cara kedua sedikit lebih panjang, tetapi bisa berhenti lebih awal begitu duplikat pertama ditemukan. Pola ini juga menjadi dasar banyak soal di Level 4, jadi pahami keduanya dengan baik.

  Perhatikan juga bahwa hasil yang diminta adalah `True` atau `False`, bukan teks `"True"` atau angka `1`. Ekspresi perbandingan seperti `!=` sudah otomatis menghasilkan nilai bertipe `bool`.
---

Gudang sebuah jasa ekspedisi menerima ratusan paket setiap hari. Sistemnya sempat bermasalah, sehingga ada kemungkinan satu nomor resi tercatat dua kali. Petugas ingin memeriksa apakah ada nomor resi yang dobel.

### Tugas kamu

Lengkapi fungsi `ada_duplikat(resi)` dengan ketentuan berikut:

- `resi` adalah list berisi nomor resi dalam bentuk teks.
- Kembalikan `True` jika ada nomor resi yang muncul **lebih dari sekali**.
- Kembalikan `False` jika semua nomor resi berbeda.

### Contoh

```python
ada_duplikat(["JNE01", "JNE02", "JNE01"])  # True
ada_duplikat(["JNE01", "JNE02", "JNE03"])  # False
```
