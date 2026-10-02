---
title: Rapikan Nama Pendaftar
difficulty: gampang
patterns: [Method string]
function: rapikan_nama
starter: |
  def rapikan_nama(nama):
      # nama: nama yang diketik pendaftar, bisa berantakan
      # Kembalikan nama tanpa spasi di awal/akhir, dengan huruf pertama setiap kata kapital.
      pass


  print(rapikan_nama("  sari WULANDARI "))
tests:
  - call: "rapikan_nama('  sari WULANDARI ')"
    expected: "'Sari Wulandari'"
  - call: "rapikan_nama('budi')"
    expected: "'Budi'"
  - call: "rapikan_nama('DEWI ayu lestari')"
    expected: "'Dewi Ayu Lestari'"
    label: tiga kata
  - call: "rapikan_nama('   ')"
    expected: "''"
    label: hanya berisi spasi
hints:
  - "Ada dua masalah yang perlu dibereskan: spasi di awal dan akhir, serta huruf besar-kecil yang tidak beraturan. Masing-masing bisa diselesaikan dengan satu method."
  - "Gunakan `.strip()` untuk menghapus spasi, lalu `.title()` untuk membuat huruf pertama setiap kata menjadi kapital. Keduanya bisa dirangkai: `nama.strip().title()`."
solution: |
  def rapikan_nama(nama):
      return nama.strip().title()
explanation: |
  Soal ini menunjukkan cara **merangkai method**. `nama.strip()` menghasilkan string baru tanpa spasi di ujungnya, lalu string baru tersebut langsung diproses oleh `.title()`.

  Urutan pemanggilan pada soal ini tidak terlalu berpengaruh, tetapi biasakan membersihkan spasi terlebih dahulu. Langkah ini hampir selalu dibutuhkan saat mengolah data yang diketik oleh pengguna.

  Sebagai catatan, `.title()` memiliki keterbatasan untuk nama tertentu. Misalnya, `"o'neil".title()` menghasilkan `"O'Neil"`. Untuk kebutuhan latihan ini, `.title()` sudah cukup.
---

Formulir pendaftaran lomba menerima nama peserta dalam berbagai format. Ada yang mengetik dengan huruf kapital semua, ada yang huruf kecil semua, ada juga yang tidak sengaja menambahkan spasi. Panitia ingin semua nama tampil rapi di sertifikat.

### Tugas kamu

Lengkapi fungsi `rapikan_nama(nama)` dengan ketentuan berikut:

- `nama` adalah teks yang diketik oleh pendaftar.
- Hapus spasi di awal dan akhir nama.
- Ubah huruf pertama setiap kata menjadi kapital, dan sisanya menjadi huruf kecil.
- Kembalikan nama yang sudah rapi.

### Contoh

```python
rapikan_nama("  sari WULANDARI ")  # 'Sari Wulandari'
rapikan_nama("budi")               # 'Budi'
```
