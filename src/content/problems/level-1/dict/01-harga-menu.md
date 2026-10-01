---
title: Cek Harga Menu
difficulty: gampang
patterns: [Lookup dict]
function: harga_menu
starter: |
  def harga_menu(menu, nama):
      # menu: dict, contoh {"es teh": 3000}
      # nama: nama menu yang ditanya pembeli
      # tulis kode kamu di sini
      pass


  # Boleh coba-coba pakai print, hasilnya muncul di bagian Output
  print(harga_menu({"es teh": 3000}, "es teh"))
tests:
  - call: "harga_menu({'es teh': 3000, 'gorengan': 1000}, 'es teh')"
    expected: 3000
  - call: "harga_menu({'es teh': 3000, 'gorengan': 1000}, 'gorengan')"
    expected: 1000
  - call: "harga_menu({'es teh': 3000, 'gorengan': 1000}, 'bakso')"
    expected: -1
    label: menu nggak ada
  - call: "harga_menu({}, 'es teh')"
    expected: -1
    label: daftar menu masih kosong
  - call: "harga_menu({'Es Teh': 3000}, 'es teh')"
    expected: -1
    label: huruf besar-kecil beda dianggap menu lain
hints:
  - "Dict itu kayak daftar harga. Cara ngambil harganya: `menu[nama]`. Tapi hati-hati kalau `nama` nggak ada di dict, ini bakal error."
  - "Cek dulu pakai `if nama in menu:`. Kalau ada, kembalikan harganya. Kalau nggak, kembalikan `-1`. Atau lebih singkat: `menu.get(nama, -1)`."
solution: |
  def harga_menu(menu, nama):
      # .get(key, default) -> kalau key nggak ada, yang dikembalikan default-nya
      return menu.get(nama, -1)
explanation: |
  `.get(nama, -1)` nyari `nama` di dict. Kalau ketemu, kasih harganya. Kalau nggak, kasih `-1`, tanpa error.

  Versi panjangnya sama aja:

  ```python
  if nama in menu:
      return menu[nama]
  return -1
  ```

  Seberapa cepat? Nyari di dict itu langsung loncat ke tempatnya, jadi tetap cepat walaupun menunya ada ribuan.
---

Kamu lagi bantu Bu Tini jaga kasir warung. Pembeli nanya harga satu menu, dan kamu harus jawab dari daftar harga.

Bikin fungsi `harga_menu(menu, nama)`:

- `menu` adalah dict berisi **nama menu → harga** (angka).
- `nama` adalah nama menu yang ditanya.
- Kembalikan harganya kalau menunya ada.
- Kalau menunya **nggak ada**, kembalikan `-1`, biar kasir tahu menunya nggak dijual.

### Contoh

```python
menu = {"es teh": 3000, "gorengan": 1000}

harga_menu(menu, "es teh")  # 3000
harga_menu(menu, "bakso")   # -1
```

Catatan: nama menu itu case-sensitive, jadi `"Es Teh"` dan `"es teh"` dianggap beda.
