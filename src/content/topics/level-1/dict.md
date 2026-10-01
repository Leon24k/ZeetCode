---
title: Dict
summary: Nyimpen data berpasangan "nama → nilai", terus nyarinya super cepat. Fondasi buat banyak soal interview.
analogy: Daftar harga di warung
---

## Bayangin dulu: daftar harga di warung

Di dinding warung Bu Tini ada kertas daftar harga:

| Menu      | Harga |
| --------- | ----- |
| Es teh    | 3000  |
| Nasi telur| 10000 |
| Gorengan  | 1000  |

Waktu kamu nanya "Bu, es teh berapa?", Bu Tini nggak ngitung dari nol. Dia langsung lihat baris **es teh**, dapet **3000**. Selesai.

Itulah **dict** (dictionary). Isinya pasangan **key → value**:

- **key** = yang kamu cari (nama menu)
- **value** = hasilnya (harganya)

Contoh lain di sekitar kita: kontak HP (nama → nomor), absen kelas (NIM → nama), data ojol (plat nomor → nama driver).

## Bikin dict

```python
# Pakai kurung kurawal { }, tiap pasangan ditulis key: value
harga = {
    "es teh": 3000,
    "nasi telur": 10000,
    "gorengan": 1000,
}

kosong = {}  # dict kosong, nanti diisi belakangan
```

## Ambil nilai

```python
print(harga["es teh"])  # 3000

# Kalau key-nya nggak ada, Python marah (KeyError):
# print(harga["bakso"])  -> KeyError: 'bakso'

# Versi aman: .get(key, default)
print(harga.get("bakso", 0))   # 0, nggak error
print(harga.get("gorengan", 0))  # 1000
```

Pakai `[ ]` kalau kamu **yakin** key-nya ada. Pakai `.get()` kalau **belum tentu** ada.

## Cek ada atau nggak

```python
if "bakso" in harga:
    print("Ada bakso!")
else:
    print("Bakso habis, Kak.")  # ini yang kecetak
```

`in` di dict ngecek **key**, bukan value.

## Tambah, ubah, hapus

```python
harga["bakso"] = 15000   # key baru -> ditambahkan
harga["es teh"] = 4000   # key lama -> nilainya diganti (harga naik 😅)
del harga["gorengan"]    # hapus pasangan

print(harga)
# {'es teh': 4000, 'nasi telur': 10000, 'bakso': 15000}
```

Penting: **key di dict nggak bisa dobel**. Kalau kamu nulis ke key yang udah ada, nilai lamanya ketimpa.

## Loop isi dict

```python
for menu, h in harga.items():   # .items() ngasih pasangan (key, value)
    print(menu, "harganya", h)

for menu in harga:              # loop biasa = loop key-nya aja
    print(menu)
```

## Jurus andalan: ngitung

Ini bakal sering banget kepakai. Misal kamu mau ngitung pesanan:

```python
pesanan = ["es teh", "gorengan", "es teh"]
jumlah = {}

for item in pesanan:
    # ambil hitungan sekarang (0 kalau belum ada), tambah 1
    jumlah[item] = jumlah.get(item, 0) + 1

print(jumlah)  # {'es teh': 2, 'gorengan': 1}
```

Pola "ambil pakai `.get(x, 0)` lalu `+ 1`" ini namanya **hitung frekuensi**. Simpen baik-baik, nanti muncul lagi di Level 4.

## Kenapa dict itu cepat?

Bayangin nyari "es teh" di **list** berisi 10.000 menu: kamu harus cek satu-satu dari atas. Di **dict**, Python langsung loncat ke tempatnya, mau isinya 10 atau 10 juta, kecepatannya kurang lebih sama.

Makanya banyak soal yang kelihatan susah tiba-tiba jadi gampang begitu kamu kepikiran: *"Gimana kalau aku simpen di dict dulu?"* Kita bahas lebih detail di topik Big-O (Level 2).

## Kesalahan yang sering kejadian

- **KeyError**: ngambil pakai `[ ]` padahal key-nya belum ada. Solusi: cek pakai `in` atau pakai `.get()`.
- **Kebalik key dan value**: `harga[3000]` nggak bakal ketemu, yang jadi key itu nama menunya.
- **Lupa key itu case-sensitive**: `"Es Teh"` dan `"es teh"` itu dua key yang beda.

## Ringkasan

- Dict = pasangan `key: value`, kayak daftar harga warung.
- Ambil: `d[key]` (yakin ada) atau `d.get(key, default)` (belum tentu ada).
- Cek: `key in d`. Ubah/tambah: `d[key] = nilai`. Hapus: `del d[key]`.
- Loop: `for k, v in d.items()`.
- Pola hitung: `d[x] = d.get(x, 0) + 1`.

Udah? Gas ke soal latihan di bawah. Mulai dari yang gampang dulu ya 👇
