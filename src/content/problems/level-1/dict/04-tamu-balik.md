---
title: Tamu Kos yang Balik Lagi
difficulty: sedang
patterns: ["Pernah lihat? (seen)"]
function: tamu_pertama_balik
starter: |
  def tamu_pertama_balik(tamu):
      # tamu: list nama sesuai urutan datang
      # kembalikan nama pertama yang datang untuk kedua kalinya
      # kalau nggak ada yang balik, kembalikan None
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
    label: nggak ada yang balik
  - call: "tamu_pertama_balik([])"
    expected: "None"
    label: buku tamu kosong
hints:
  - "Bayangin kamu satpam kos yang megang buku catatan. Tiap ada tamu datang, kamu cek: *orang ini udah pernah dateng belum?* Kamu butuh tempat buat \"inget\" siapa aja yang udah lewat."
  - "Siapin dict kosong, misalnya `sudah_datang = {}`. Loop tiap nama: kalau nama itu udah ada di `sudah_datang`, berarti dia balik lagi, langsung `return` namanya. Kalau belum, catat: `sudah_datang[nama] = True`."
  - "Kalau loop-nya selesai tanpa ada yang balik, `return None` di paling bawah fungsi (setelah loop, bukan di dalam loop)."
solution: |
  def tamu_pertama_balik(tamu):
      sudah_datang = {}
      for nama in tamu:
          if nama in sudah_datang:   # udah pernah lihat -> ini dia yang balik duluan
              return nama
          sudah_datang[nama] = True  # catat dulu
      return None                    # loop habis, nggak ada yang balik
explanation: |
  Ini pola **"pernah lihat?"**: jalan dari depan, simpan yang udah dilewati, dan tiap langkah cek apakah yang sekarang udah pernah muncul.

  Kenapa jawabannya **Budi**, bukan Andi, di contoh pertama? Karena yang kita cari adalah *yang pertama kali ketahuan balik*. Budi balik di urutan ke-4, Andi baru balik di urutan ke-5.

  Nanti di topik **Set** kamu bakal lihat versi yang lebih rapi: `sudah_datang = set()` dan `sudah_datang.add(nama)`. Idenya sama persis. Pola ini juga jadi jembatan ke soal-soal "cek ada duplikat atau nggak" di Level 4.
---

Kamu jaga pos satpam di kos-kosan. Setiap tamu yang datang dicatat namanya di buku tamu, urut sesuai jam datang. Ibu kos penasaran: **siapa tamu pertama yang ketahuan datang lagi?**

Bikin fungsi `tamu_pertama_balik(tamu)`:

- `tamu` adalah list nama, urut dari yang datang paling awal.
- Kembalikan nama orang yang **pertama kali tercatat untuk kedua kalinya**.
- Kalau nggak ada yang datang dua kali, kembalikan `None`.

### Contoh

```python
tamu_pertama_balik(["Andi", "Budi", "Citra", "Budi", "Andi"])
# 'Budi'  -> Budi balik di urutan ke-4, Andi baru di urutan ke-5

tamu_pertama_balik(["Andi", "Budi", "Citra"])
# None
```
