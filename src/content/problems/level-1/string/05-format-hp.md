---
title: Format Nomor HP
difficulty: menantang
patterns: [Validasi teks, Menelusuri karakter]
function: format_hp
starter: |
  def format_hp(nomor):
      # nomor: nomor HP yang diketik pengguna, bisa mengandung spasi atau tanda "-"
      # Kembalikan nomor dalam format "+62...", atau "tidak valid" jika tidak memenuhi aturan.
      pass


  print(format_hp("0812-3456-7890"))
tests:
  - call: "format_hp('0812-3456-7890')"
    expected: "'+6281234567890'"
  - call: "format_hp('0857 1234 5678')"
    expected: "'+6285712345678'"
    label: dipisahkan spasi
  - call: "format_hp('6281234567890')"
    expected: "'+6281234567890'"
    label: sudah diawali 62
  - call: "format_hp('+62 812 3456 7890')"
    expected: "'+6281234567890'"
    label: sudah diawali +62
  - call: "format_hp('12345')"
    expected: "'tidak valid'"
    label: tidak diawali 0 atau 62
  - call: "format_hp('0812-abcd-7890')"
    expected: "'tidak valid'"
    label: mengandung huruf
  - call: "format_hp('0812')"
    expected: "'tidak valid'"
    label: terlalu pendek
hints:
  - "Rapikan nomornya terlebih dahulu. Hapus spasi, tanda `-`, dan tanda `+` dengan beberapa kali `.replace()`."
  - "Setelah rapi, periksa apakah semua karakternya angka dengan `.isdigit()`. Lalu, ubah awalan `0` menjadi `62`. Jika nomor sudah diawali `62`, biarkan saja. Jika tidak diawali keduanya, nomor tidak valid."
  - "Terakhir, periksa panjangnya. Setelah diawali `62`, panjang nomor harus antara 11 sampai 15 digit. Jika semua syarat terpenuhi, kembalikan `\"+\" + nomor`."
solution: |
  def format_hp(nomor):
      # 1. Rapikan: buang spasi, tanda strip, dan tanda plus
      bersih = nomor.replace(" ", "").replace("-", "").replace("+", "")

      # 2. Harus berisi angka saja
      if not bersih.isdigit():
          return "tidak valid"

      # 3. Seragamkan awalan menjadi 62
      if bersih.startswith("0"):
          bersih = "62" + bersih[1:]
      elif not bersih.startswith("62"):
          return "tidak valid"

      # 4. Periksa panjang nomor
      if len(bersih) < 11 or len(bersih) > 15:
          return "tidak valid"

      return "+" + bersih
explanation: |
  Soal ini menggambarkan pekerjaan yang sangat umum di aplikasi nyata, yaitu **merapikan dan memvalidasi data yang diketik pengguna**. Kuncinya adalah memecah prosesnya menjadi langkah-langkah yang jelas:

  1. **Rapikan** teks dengan membuang karakter yang tidak penting.
  2. **Periksa** apakah isinya valid (hanya angka).
  3. **Seragamkan** format awalan.
  4. **Periksa** panjangnya.

  Pola ini disebut *early return*: begitu ada syarat yang tidak terpenuhi, fungsi langsung mengembalikan `"tidak valid"`. Dengan cara ini, kode tidak perlu menggunakan `if` yang bersarang terlalu dalam, sehingga lebih mudah dibaca.

  Perhatikan juga `bersih[1:]`. Slicing ini mengambil semua karakter kecuali karakter pertama, sehingga `"0812..."` berubah menjadi `"812..."` sebelum ditambahkan awalan `"62"`.
---

Sebuah aplikasi pesan antar makanan ingin mengirim notifikasi melalui WhatsApp. Masalahnya, pengguna mengetik nomor HP dalam berbagai format: ada yang memakai spasi, ada yang memakai tanda strip, ada yang diawali `0`, dan ada yang diawali `+62`. Sistem membutuhkan satu format yang seragam.

### Tugas kamu

Lengkapi fungsi `format_hp(nomor)` dengan ketentuan berikut:

1. Abaikan spasi, tanda strip `-`, dan tanda plus `+`.
2. Setelah dirapikan, nomor hanya boleh berisi angka.
3. Nomor harus diawali `0` atau `62`. Awalan `0` diganti menjadi `62`.
4. Setelah diawali `62`, panjang nomor harus **11 sampai 15 digit**.
5. Jika semua syarat terpenuhi, kembalikan nomor dengan format `"+62..."`.
6. Jika ada syarat yang tidak terpenuhi, kembalikan teks `"tidak valid"`.

### Contoh

```python
format_hp("0812-3456-7890")  # '+6281234567890'
format_hp("+62 812 3456 7890")  # '+6281234567890'
format_hp("0812-abcd-7890")  # 'tidak valid'
```
