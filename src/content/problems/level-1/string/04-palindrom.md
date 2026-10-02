---
title: Kata Palindrom
difficulty: sedang
patterns: [Membalik string, Normalisasi teks]
function: palindrom
starter: |
  def palindrom(kata):
      # kata: teks yang akan diperiksa
      # Kembalikan True jika teks dibaca sama dari depan maupun belakang.
      # Abaikan huruf besar-kecil dan spasi.
      pass


  print(palindrom("Katak"))
tests:
  - call: "palindrom('Katak')"
    expected: true
  - call: "palindrom('kodok')"
    expected: true
  - call: "palindrom('python')"
    expected: false
  - call: "palindrom('Kasur ini rusak')"
    expected: true
    label: kalimat dengan spasi
  - call: "palindrom('Ira hamil lima hari')"
    expected: true
    label: posisi spasi tidak simetris
  - call: "palindrom('a')"
    expected: true
    label: satu huruf
  - call: "palindrom('ab')"
    expected: false
hints:
  - "Sebelum dibalik, samakan dulu formatnya. Ubah semua huruf menjadi huruf kecil dengan `.lower()`, lalu hapus semua spasi dengan `.replace(\" \", \"\")`."
  - "Teks bisa dibalik dengan slicing `[::-1]`. Bandingkan teks yang sudah dirapikan dengan versi terbaliknya menggunakan `==`."
solution: |
  def palindrom(kata):
      bersih = kata.lower().replace(" ", "")
      return bersih == bersih[::-1]
explanation: |
  **Palindrom** adalah kata atau kalimat yang dibaca sama dari depan maupun dari belakang, seperti "katak", "kodok", dan "kasur ini rusak".

  Langkah terpenting pada soal ini adalah **menyamakan format** sebelum membandingkan:

  - Tanpa `.lower()`, "Katak" dibalik menjadi "kataK", sehingga keduanya dianggap berbeda.
  - Tanpa menghapus spasi, "ira hamil lima hari" dibalik menjadi "irah amil limah ari". Hurufnya sama, tetapi posisi spasinya berbeda, sehingga hasilnya dianggap bukan palindrom.

  Hasil perbandingan `==` sudah bertipe `bool`, sehingga bisa langsung dikembalikan tanpa perlu menulis `if ... return True else return False`.
---

Guru Bahasa Indonesia sedang membahas kata-kata unik yang dibaca sama dari depan maupun belakang, seperti "katak" dan "kodok". Kata atau kalimat seperti ini disebut **palindrom**. Kamu diminta membuat fungsi untuk memeriksanya.

### Tugas kamu

Lengkapi fungsi `palindrom(kata)` dengan ketentuan berikut:

- `kata` adalah teks yang akan diperiksa, bisa berupa satu kata atau kalimat.
- Abaikan perbedaan huruf besar-kecil dan abaikan spasi.
- Kembalikan `True` jika teks tersebut palindrom, dan `False` jika bukan.

### Contoh

```python
palindrom("Katak")            # True
palindrom("Kasur ini rusak")  # True
palindrom("Ira hamil lima hari")  # True
palindrom("python")           # False
```
