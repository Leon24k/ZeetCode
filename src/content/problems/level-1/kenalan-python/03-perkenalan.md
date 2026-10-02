---
title: Perkenalan Diri
difficulty: gampang
patterns: [Menggabungkan teks]
function: perkenalan
starter: |
  def perkenalan(nama):
      # nama: nama orang yang memperkenalkan diri, contoh "Sari"
      # Kembalikan teks "Halo, nama saya Sari."
      pass


  print(perkenalan("Sari"))
tests:
  - call: "perkenalan('Sari')"
    expected: "'Halo, nama saya Sari.'"
  - call: "perkenalan('Budi')"
    expected: "'Halo, nama saya Budi.'"
  - call: "perkenalan('Made Wirawan')"
    expected: "'Halo, nama saya Made Wirawan.'"
    label: nama terdiri dari dua kata
hints:
  - "`nama` adalah teks yang dikirim ke fungsi. Kamu bisa menggabungkannya dengan teks lain menggunakan tanda `+`."
  - "Susun tiga bagian: `\"Halo, nama saya \"` + `nama` + `\".\"`. Perhatikan spasi setelah kata `saya`, dan jangan lupa titik di akhir kalimat."
solution: |
  def perkenalan(nama):
      return "Halo, nama saya " + nama + "."
explanation: |
  Pada soal ini, kamu menggabungkan tiga potong teks dengan tanda `+`: awal kalimat, nama, dan tanda titik.

  Bagian yang paling sering terlewat adalah **spasi**. Python tidak menambahkan spasi secara otomatis, jadi `"Halo, nama saya" + "Sari"` akan menghasilkan `"Halo, nama sayaSari"`.

  Perhatikan juga bahwa `nama` ditulis **tanpa** tanda kutip. Jika ditulis `"nama"`, yang muncul adalah tulisan "nama", bukan isi parameternya.
---

Di hari pertama kuliah, setiap mahasiswa baru diminta memperkenalkan diri. Panitia ingin membuat kalimat perkenalan secara otomatis berdasarkan nama mahasiswa.

### Tugas kamu

Lengkapi fungsi `perkenalan(nama)` dengan ketentuan berikut:

- `nama` adalah nama mahasiswa dalam bentuk teks.
- Kembalikan teks dengan format `"Halo, nama saya <nama>."`

### Contoh

```python
perkenalan("Sari")  # 'Halo, nama saya Sari.'
perkenalan("Budi")  # 'Halo, nama saya Budi.'
```
