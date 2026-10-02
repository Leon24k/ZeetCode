---
title: Tamu Kos yang Datang Lagi
difficulty: sedang
patterns: ["Pernah lihat? (seen)"]
function: tamu_pertama_balik
starter: |
  def tamu_pertama_balik(tamu):
      # tamu: list nama, urut sesuai waktu kedatangan
      # Kembalikan nama pertama yang tercatat untuk kedua kalinya.
      # Jika tidak ada yang datang dua kali, kembalikan None.
      pass


  print(tamu_pertama_balik(["Andi", "Budi", "Citra", "Budi", "Andi"]))
tests:
  - call: "tamu_pertama_balik(['Andi', 'Budi', 'Citra', 'Budi', 'Andi'])"
    expected: "'Budi'"
  - call: "tamu_pertama_balik(['Dewi', 'Dewi'])"
    expected: "'Dewi'"
  - call: "tamu_pertama_balik(['Eko', 'Fajar', 'Eko', 'Fajar'])"
    expected: "'Eko'"
  - call: "tamu_pertama_balik(['Andi', 'Budi', 'Citra'])"
    expected: "None"
    label: tidak ada yang datang lagi
  - call: "tamu_pertama_balik([])"
    expected: "None"
    label: buku tamu masih kosong
hints:
  - "Bayangkan kamu adalah satpam yang memegang buku catatan. Setiap ada tamu datang, kamu bertanya: *apakah orang ini sudah pernah datang?* Untuk menjawabnya, kamu butuh tempat untuk mengingat siapa saja yang sudah lewat."
  - "Siapkan dict kosong, misalnya `sudah_datang = {}`. Telusuri setiap nama. Jika nama tersebut sudah ada di `sudah_datang`, berarti ia datang lagi, jadi langsung kembalikan namanya. Jika belum, catat dengan `sudah_datang[nama] = True`."
  - "Jika perulangan selesai tanpa menemukan tamu yang datang lagi, kembalikan `None`. Letakkan `return None` setelah perulangan, bukan di dalamnya."
solution: |
  def tamu_pertama_balik(tamu):
      sudah_datang = {}
      for nama in tamu:
          if nama in sudah_datang:   # sudah pernah tercatat: inilah jawabannya
              return nama
          sudah_datang[nama] = True  # catat tamu ini
      return None                    # tidak ada yang datang dua kali
explanation: |
  Soal ini menggunakan pola **"pernah lihat?"**. Kita menelusuri data dari depan, menyimpan setiap data yang sudah dilewati, lalu di setiap langkah memeriksa apakah data saat ini sudah pernah muncul sebelumnya.

  Mengapa jawaban contoh pertama adalah **Budi**, bukan Andi? Karena yang dicari adalah tamu yang *pertama kali ketahuan* datang lagi. Budi datang lagi di urutan ke-4, sedangkan Andi baru datang lagi di urutan ke-5.

  Nanti, di topik **Set**, kamu akan melihat cara yang lebih ringkas, yaitu `sudah_datang = set()` dan `sudah_datang.add(nama)`. Idenya tetap sama. Pola ini juga menjadi dasar untuk soal-soal "periksa apakah ada duplikat" di Level 4.
---

Kamu sedang berjaga di pos satpam sebuah rumah kos. Setiap tamu yang datang dicatat namanya di buku tamu, urut sesuai jam kedatangan. Ibu kos penasaran, **siapa tamu pertama yang ketahuan datang lagi?**

### Tugas kamu

Lengkapi fungsi `tamu_pertama_balik(tamu)` dengan ketentuan berikut:

- `tamu` adalah list nama, urut dari yang datang paling awal.
- Kembalikan nama orang yang **pertama kali tercatat untuk kedua kalinya**.
- Jika tidak ada yang datang dua kali, kembalikan `None`.

### Contoh

```python
tamu_pertama_balik(["Andi", "Budi", "Citra", "Budi", "Andi"])
# 'Budi' (Budi datang lagi di urutan ke-4, Andi baru di urutan ke-5)

tamu_pertama_balik(["Andi", "Budi", "Citra"])
# None
```
