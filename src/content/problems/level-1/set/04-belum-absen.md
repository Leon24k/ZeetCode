---
title: Siapa yang Belum Absen?
difficulty: sedang
patterns: [Selisih set]
function: belum_absen
starter: |
  def belum_absen(semua, hadir):
      # semua: list nama seluruh peserta
      # hadir: list nama yang sudah absen (bisa ada yang tercatat dobel)
      # Kembalikan list nama yang belum absen, diurutkan sesuai abjad.
      pass


  print(belum_absen(["Andi", "Budi", "Citra", "Dewi"], ["Budi", "Dewi", "Budi"]))
tests:
  - call: "belum_absen(['Andi', 'Budi', 'Citra', 'Dewi'], ['Budi', 'Dewi', 'Budi'])"
    expected: "['Andi', 'Citra']"
  - call: "belum_absen(['Eko', 'Fajar'], ['Fajar', 'Eko'])"
    expected: "[]"
    label: semua sudah absen
  - call: "belum_absen(['Gita', 'Hana'], [])"
    expected: "['Gita', 'Hana']"
    label: belum ada yang absen
  - call: "belum_absen(['Ika'], ['Joko'])"
    expected: "['Ika']"
    label: ada nama asing di daftar hadir
hints:
  - "Yang dicari adalah nama yang ada di `semua`, tetapi tidak ada di `hadir`. Ini adalah operasi **selisih** pada set."
  - "Hitung `set(semua) - set(hadir)`, lalu urutkan hasilnya dengan `sorted()` agar berbentuk list yang rapi."
solution: |
  def belum_absen(semua, hadir):
      sisa = set(semua) - set(hadir)
      return sorted(sisa)
explanation: |
  Operasi **selisih** (`-`) mengambil data yang ada di set pertama, tetapi tidak ada di set kedua. Urutannya penting. `set(semua) - set(hadir)` berbeda dengan `set(hadir) - set(semua)`.

  Perhatikan test terakhir. Nama "Joko" tercatat di daftar hadir, tetapi tidak ada di daftar peserta. Operasi selisih tidak terpengaruh oleh nama asing seperti itu, karena yang diambil hanya nama dari set pertama.

  Set juga membuat perhitungan ini cepat. Dengan list, setiap nama di `semua` harus dicocokkan dengan seluruh isi `hadir`. Dengan set, setiap pemeriksaan dilakukan secara langsung.
---

Panitia seminar membagikan formulir absensi online kepada peserta. Menjelang acara dimulai, panitia ingin mengingatkan peserta yang belum mengisi absensi.

### Tugas kamu

Lengkapi fungsi `belum_absen(semua, hadir)` dengan ketentuan berikut:

- `semua` adalah list berisi nama seluruh peserta.
- `hadir` adalah list berisi nama yang sudah mengisi absensi. Ada kemungkinan satu nama tercatat lebih dari sekali.
- Kembalikan **list** berisi nama peserta yang **belum** mengisi absensi, diurutkan sesuai abjad.

### Contoh

```python
belum_absen(["Andi", "Budi", "Citra", "Dewi"], ["Budi", "Dewi", "Budi"])
# ['Andi', 'Citra']
```
