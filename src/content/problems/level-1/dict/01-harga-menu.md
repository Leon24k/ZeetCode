---
title: Cek Harga Menu
difficulty: gampang
patterns: [Lookup dict]
function: harga_menu
starter: |
  def harga_menu(menu, nama):
      # menu: dict berisi nama menu dan harganya, contoh {"es teh": 3000}
      # nama: nama menu yang ditanyakan pembeli
      # Tulis kode kamu di sini.
      pass


  # Kamu boleh mencoba fungsi dengan print. Hasilnya muncul di bagian Output.
  print(harga_menu({"es teh": 3000}, "es teh"))
tests:
  - call: "harga_menu({'es teh': 3000, 'gorengan': 1000}, 'es teh')"
    expected: 3000
  - call: "harga_menu({'es teh': 3000, 'gorengan': 1000}, 'gorengan')"
    expected: 1000
  - call: "harga_menu({'es teh': 3000, 'gorengan': 1000}, 'bakso')"
    expected: -1
    label: menu tidak tersedia
  - call: "harga_menu({}, 'es teh')"
    expected: -1
    label: daftar menu masih kosong
  - call: "harga_menu({'Es Teh': 3000}, 'es teh')"
    expected: -1
    label: huruf besar-kecil berbeda dianggap menu lain
hints:
  - "Harga bisa diambil dengan `menu[nama]`. Namun, cara ini akan menghasilkan error jika `nama` tidak ada di dalam dict."
  - "Periksa dulu dengan `if nama in menu:`. Jika ada, kembalikan harganya. Jika tidak, kembalikan `-1`. Cara yang lebih singkat adalah `menu.get(nama, -1)`."
solution: |
  def harga_menu(menu, nama):
      # .get() mengembalikan nilai default jika key tidak ditemukan
      return menu.get(nama, -1)
explanation: |
  `menu.get(nama, -1)` mencari `nama` di dalam dict. Jika ditemukan, harganya dikembalikan. Jika tidak, fungsi mengembalikan `-1` tanpa menimbulkan error.

  Kode di atas setara dengan versi yang lebih panjang berikut:

  ```python
  if nama in menu:
      return menu[nama]
  return -1
  ```

  Kedua versi sama-sama cepat karena pencarian di dict langsung menuju key yang dicari, berapa pun banyaknya menu.
---

Kamu sedang membantu Bu Tini menjaga kasir warung. Seorang pembeli menanyakan harga sebuah menu, dan kamu perlu menjawabnya berdasarkan daftar harga.

### Tugas kamu

Lengkapi fungsi `harga_menu(menu, nama)` dengan ketentuan berikut:

- `menu` adalah dict berisi **nama menu → harga**.
- `nama` adalah nama menu yang ditanyakan pembeli.
- Jika menu tersebut ada, kembalikan harganya.
- Jika menu tersebut **tidak ada**, kembalikan `-1`.

### Contoh

```python
menu = {"es teh": 3000, "gorengan": 1000}

harga_menu(menu, "es teh")  # 3000
harga_menu(menu, "bakso")   # -1
```

**Catatan:** nama menu peka terhadap huruf besar-kecil. Artinya, `"Es Teh"` dan `"es teh"` dianggap sebagai dua menu yang berbeda.
