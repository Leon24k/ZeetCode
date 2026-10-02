---
title: Sensor Kata Kasar
difficulty: sedang
patterns: [split dan join, Pemeriksaan tanpa huruf besar-kecil]
function: sensor
starter: |
  def sensor(kalimat, terlarang):
      # kalimat: kalimat yang ditulis pengguna (kata dipisahkan satu spasi)
      # terlarang: list kata terlarang dalam huruf kecil
      # Kembalikan kalimat dengan setiap kata terlarang diganti "***".
      pass


  print(sensor("Dasar Bodoh kamu", ["bodoh"]))
tests:
  - call: "sensor('Dasar Bodoh kamu', ['bodoh'])"
    expected: "'Dasar *** kamu'"
  - call: "sensor('kamu payah dan bodoh', ['bodoh', 'payah'])"
    expected: "'kamu *** dan ***'"
    label: lebih dari satu kata terlarang
  - call: "sensor('halo semuanya', ['bodoh'])"
    expected: "'halo semuanya'"
    label: tidak ada kata terlarang
  - call: "sensor('BODOH', ['bodoh'])"
    expected: "'***'"
    label: huruf kapital semua
  - call: "sensor('kebodohan itu wajar', ['bodoh'])"
    expected: "'kebodohan itu wajar'"
    label: bagian dari kata lain tidak disensor
hints:
  - "Pecah kalimat menjadi list kata dengan `split()`, periksa setiap kata, lalu gabungkan kembali dengan `\" \".join(...)`."
  - "Agar huruf besar-kecil tidak berpengaruh, bandingkan versi huruf kecil dari setiap kata: `if kata.lower() in terlarang:`."
  - "Siapkan list kosong `hasil = []`. Untuk setiap kata, tambahkan `\"***\"` jika kata tersebut terlarang, atau tambahkan kata aslinya jika tidak. Terakhir, kembalikan `\" \".join(hasil)`."
solution: |
  def sensor(kalimat, terlarang):
      hasil = []
      for kata in kalimat.split():
          if kata.lower() in terlarang:
              hasil.append("***")
          else:
              hasil.append(kata)
      return " ".join(hasil)
explanation: |
  Pasangan `split()` dan `join()` adalah cara yang sangat umum untuk mengolah teks **kata demi kata**: pecah teks menjadi list, olah setiap elemennya, lalu gabungkan kembali.

  Mengapa tidak menggunakan `kalimat.replace("bodoh", "***")` saja? Ada dua masalah:

  1. `replace()` peka terhadap huruf besar-kecil, sehingga `"Bodoh"` dan `"BODOH"` tidak akan tersensor.
  2. `replace()` juga mengganti bagian dari kata lain. Kata `"kebodohan"` akan berubah menjadi `"ke***an"`. Test terakhir memastikan hal ini tidak terjadi.

  Perhatikan juga bahwa yang dibandingkan adalah `kata.lower()`, tetapi yang dimasukkan ke hasil adalah `kata` aslinya. Dengan begitu, kata yang tidak disensor tetap tampil dengan huruf besar-kecil sesuai tulisan pengguna.
---

Sebuah forum diskusi pelajar ingin menjaga obrolan tetap sopan. Setiap kata kasar yang ditulis pengguna akan diganti dengan tanda bintang sebelum pesannya ditampilkan.

### Tugas kamu

Lengkapi fungsi `sensor(kalimat, terlarang)` dengan ketentuan berikut:

- `kalimat` adalah teks yang ditulis pengguna. Setiap kata dipisahkan satu spasi, tanpa tanda baca.
- `terlarang` adalah list berisi kata-kata terlarang dalam huruf kecil.
- Ganti setiap kata yang termasuk kata terlarang dengan `"***"`, **tanpa memedulikan huruf besar-kecil**.
- Kata yang hanya **mengandung** kata terlarang (misalnya `"kebodohan"`) tidak perlu disensor.
- Kembalikan kalimat hasil sensor.

### Contoh

```python
sensor("Dasar Bodoh kamu", ["bodoh"])  # 'Dasar *** kamu'
```
