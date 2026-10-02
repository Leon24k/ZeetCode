---
title: Sapa Pelanggan
difficulty: sedang
patterns: [Parameter bawaan, f-string]
function: sapa_pelanggan
starter: |
  def sapa_pelanggan(nama, member=False):
      # nama: nama pelanggan
      # member: True jika pelanggan terdaftar sebagai member (bawaannya False)
      # Kembalikan kalimat sapaan sesuai ketentuan di soal.
      pass


  print(sapa_pelanggan("Sari"))
  print(sapa_pelanggan("Budi", True))
tests:
  - call: "sapa_pelanggan('Sari')"
    expected: "'Halo, Sari!'"
    label: tanpa argumen member
  - call: "sapa_pelanggan('Budi', True)"
    expected: "'Halo, Budi! Kamu mendapat diskon member.'"
  - call: "sapa_pelanggan('Dewi', False)"
    expected: "'Halo, Dewi!'"
  - call: "sapa_pelanggan('Eko', member=True)"
    expected: "'Halo, Eko! Kamu mendapat diskon member.'"
    label: argumen ditulis dengan nama parameternya
hints:
  - "Parameter `member` sudah memiliki nilai bawaan `False`. Artinya, jika fungsi dipanggil hanya dengan nama, nilai `member` otomatis bernilai `False`."
  - "Buat sapaan dasarnya terlebih dahulu dengan f-string: `f\"Halo, {nama}!\"`. Setelah itu, gunakan `if member:` untuk menentukan apakah kalimat diskon perlu ditambahkan."
  - "Perhatikan spasi dan tanda bacanya. Kalimat untuk member adalah `\"Halo, Budi! Kamu mendapat diskon member.\"`, dengan satu spasi setelah tanda seru."
solution: |
  def sapa_pelanggan(nama, member=False):
      sapaan = f"Halo, {nama}!"
      if member:
          sapaan += " Kamu mendapat diskon member."
      return sapaan
explanation: |
  Soal ini melatihmu menggunakan **parameter dengan nilai bawaan**. Dengan `member=False`, fungsi tetap bisa dipanggil hanya dengan satu argumen, seperti `sapa_pelanggan("Sari")`.

  Test terakhir juga menunjukkan cara lain memanggil fungsi, yaitu dengan menyebutkan nama parameternya: `sapa_pelanggan("Eko", member=True)`. Cara ini membuat kode lebih mudah dibaca, terutama jika fungsinya memiliki banyak parameter.

  Perhatikan juga teknik `sapaan += "..."`. Daripada menulis dua kalimat lengkap di dua cabang `if` yang berbeda, kita membuat bagian yang sama sekali saja, lalu menambahkan bagian yang berbeda jika diperlukan.
---

Sebuah kedai kopi ingin menampilkan pesan sapaan di layar kasir. Pelanggan yang terdaftar sebagai member juga diberi tahu bahwa mereka mendapatkan diskon.

### Tugas kamu

Lengkapi fungsi `sapa_pelanggan(nama, member=False)` dengan ketentuan berikut:

- `nama` adalah nama pelanggan.
- `member` bernilai `True` jika pelanggan adalah member. Jika tidak dikirim, nilainya `False`.
- Untuk pelanggan biasa, kembalikan `"Halo, <nama>!"`.
- Untuk member, kembalikan `"Halo, <nama>! Kamu mendapat diskon member."`.

### Contoh

```python
sapa_pelanggan("Sari")        # 'Halo, Sari!'
sapa_pelanggan("Budi", True)  # 'Halo, Budi! Kamu mendapat diskon member.'
```
