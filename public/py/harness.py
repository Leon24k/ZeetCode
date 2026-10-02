"""
ZeetCode test harness.

Dipakai di dua tempat (file yang sama persis):
  1. Browser: dimuat Pyodide di Web Worker (public/py/worker.js).
  2. Build: dimuat Pyodide di Node (scripts/validate-content.mjs) buat
     memastikan solusi resmi tiap soal lulus semua test.

File ini di-import sebagai modul terpisah (zc_harness), BUKAN dijalankan di __main__,
jadi `import __main__` di kode user nggak nyentuh internal harness.

Entry point: run_tests(code: str, spec: dict) -> dict

spec = {
  "function": "nama_fungsi",
  "compare": "exact" | "unordered",
  "tests": [{"call": "nama_fungsi(1, 2)", "expected": "3" | 3 | True | None, "label": "..."}]
}

`expected` berupa string dibaca sebagai literal Python (ast.literal_eval),
jadi dict/list/tuple/set/None bisa ditulis apa adanya, contoh: "{'kopi': 2}".
Nilai non-string (angka, bool, null) dipakai langsung.

Catatan keamanan: ini bukan sandbox. Kode user jalan di interpreter yang sama, jadi
harness cuma berusaha (1) nggak gampang rusak gara-gara kode user, dan (2) mendeteksi
kalau kode user ngubah internal Python. Kalau terdeteksi, hasilnya `dirty=True` dan
worker wajib bikin interpreter baru sebelum run berikutnya.
"""

import ast as _ast
import builtins as _builtins_mod
import difflib as _difflib
import io as _io
import math as _math
import sys as _sys
import traceback as _traceback

# Simpan referensi sekarang, sebelum kode user sempat ngubah apa pun.
_repr = repr
_type = type
_isinstance = isinstance
_len = len
_str = str
_bool = bool
_callable = callable
_compile = compile
_exec = exec
_eval = eval
_dict = dict
_list = list
_range = range
_enumerate = enumerate
_BaseException = BaseException
_Exception = Exception
_MemoryError = MemoryError
_SyntaxError = SyntaxError
_RecursionError = RecursionError
_literal_eval = _ast.literal_eval
_isclose = _math.isclose
_StringIO = _io.StringIO
_extract_tb = _traceback.extract_tb
_close_matches = _difflib.get_close_matches
_id = id
_vars = vars
_tuple = tuple
_zip = zip
_getattr = getattr
_BUILTINS_SNAPSHOT = _dict(_builtins_mod.__dict__)
_HARNESS = globals()

USER_FILE = "<kode-kamu>"
MAX_REPR = 400
MAX_STDOUT = 10_000

# Penjelasan error dalam bahasa yang mudah dipahami. Kunci = nama exception.
FRIENDLY = {
    "SyntaxError": "Ada penulisan yang tidak dikenali Python. Periksa titik dua (:) setelah if, for, atau def, serta kurung dan tanda kutip yang belum ditutup.",
    "IndentationError": "Indentasi (spasi di awal baris) tidak sesuai. Isi blok if, for, atau def harus menjorok ke dalam dengan jumlah spasi yang sama, biasanya 4 spasi.",
    "TabError": "Indentasi menggunakan campuran Tab dan spasi. Gunakan salah satunya saja, disarankan 4 spasi.",
    "NameError": "Ada nama variabel atau fungsi yang dipakai sebelum dibuat, atau ada salah ketik. Periksa ejaan serta huruf besar-kecilnya.",
    "UnboundLocalError": "Ada variabel yang dipakai di dalam fungsi sebelum diberi nilai.",
    "TypeError": "Tipe data tidak sesuai dengan operasinya. Contohnya, menjumlahkan angka dengan teks, atau memanggil fungsi dengan jumlah argumen yang salah.",
    "KeyError": "Key yang kamu cari tidak ada di dalam dict. Periksa dulu dengan 'in', atau gunakan .get(key, default).",
    "IndexError": "Index melebihi isi data. List berisi n elemen hanya memiliki index 0 sampai n-1.",
    "ZeroDivisionError": "Ada pembagian dengan nol. Periksa nilai pembaginya sebelum melakukan pembagian.",
    "AttributeError": "Method atau atribut tersebut tidak dimiliki oleh tipe data ini. Periksa ejaannya, atau pastikan variabelnya bertipe sesuai dugaanmu (bukan None, misalnya).",
    "ValueError": "Tipe datanya sudah benar, tetapi nilainya tidak valid. Contohnya, int('abc').",
    "RecursionError": "Fungsi terus memanggil dirinya sendiri tanpa berhenti. Periksa kondisi berhentinya (base case).",
    "MemoryError": "Memori habis. Kemungkinan ada list atau teks yang terus diperbesar tanpa batas.",
    "OverflowError": "Angkanya terlalu besar untuk operasi ini.",
    "SystemExit": "exit() atau sys.exit() membuat program langsung berhenti. Di sini, cukup gunakan return di dalam fungsi.",
    "KeyboardInterrupt": "Program dihentikan secara paksa (KeyboardInterrupt). Hapus bagian kode yang memicunya.",
    "InputError": None,  # pesannya sudah cukup jelas
}
GENERIC_FRIENDLY = "Baca pesan error-nya dengan teliti, lalu periksa baris yang ditunjukkan di bawah."
CUSTOM_FRIENDLY = "Error ini dimunculkan sendiri oleh kodemu (raise). Jika memang disengaja, periksa mengapa kondisinya terpenuhi."

TYPE_NAMES = {
    "int": "angka bulat (int)",
    "float": "angka desimal (float)",
    "str": "teks (str)",
    "bool": "True/False (bool)",
    "list": "list",
    "dict": "dict",
    "tuple": "tuple",
    "set": "set",
    "NoneType": "None",
}


class _InputDisabled(_Exception):
    pass


def _no_input(*_args, **_kwargs):
    raise _InputDisabled(
        "input() tidak digunakan di sini. Data sudah dikirim melalui parameter fungsi, jadi gunakan parameter tersebut secara langsung."
    )


def _fingerprint():
    """Identitas objek-objek penting. Kalau berubah setelah kode user jalan, interpreter dianggap 'kotor'."""
    return (
        _tuple((k, _id(v)) for k, v in _builtins_mod.__dict__.items()),
        _tuple((k, _id(v)) for k, v in _HARNESS.items()),
        _tuple(_tuple((k, _id(v)) for k, v in _vars(m).items()) for m in (_ast, _io, _math, _traceback, _difflib)),
        _id(_sys.modules.get("builtins")),
    )


def _short_repr(value):
    try:
        text = _repr(value)
        if not _isinstance(text, _str):
            text = "<repr bukan teks>"
    except _BaseException as exc:  # repr() user bisa error
        text = f"<repr gagal: {_type(exc).__name__}>"
    if _len(text) > MAX_REPR:
        text = text[:MAX_REPR] + " …"
    return text


def _clip(text):
    if _len(text) > MAX_STDOUT:
        return text[:MAX_STDOUT] + "\n… (output dipotong karena terlalu panjang)"
    return text


def _type_label(value):
    name = _type(value).__name__
    return TYPE_NAMES.get(name, name)


def _describe_error(exc, source_lines):
    """Ubah exception jadi dict yang ramah: tipe, pesan, baris, penjelasan, trace."""
    cls = _type(exc)
    name = "InputError" if _isinstance(exc, _InputDisabled) else cls.__name__
    line = None
    trace = []

    try:
        message = _str(exc)
    except _BaseException:
        message = ""

    if _isinstance(exc, _SyntaxError) and exc.filename == USER_FILE:
        line = exc.lineno
        message = exc.msg
        if line and 0 < line <= _len(source_lines):
            trace.append(f"Baris {line}: {source_lines[line - 1].rstrip()}")
    else:
        try:
            frames = _extract_tb(exc.__traceback__)
        except _BaseException:
            frames = []
        for frame in frames:
            if frame.filename != USER_FILE:
                continue
            line = frame.lineno
            where = "" if frame.name == "<module>" else f", di fungsi {frame.name}"
            code_line = ""
            if frame.lineno and 0 < frame.lineno <= _len(source_lines):
                code_line = source_lines[frame.lineno - 1].strip()
            trace.append(f"Baris {frame.lineno}{where}: {code_line}")
        # RecursionError bisa ngasih ratusan frame yang sama; cukup tampilkan beberapa.
        if _len(trace) > 8:
            trace = trace[:3] + [f"… ({_len(trace) - 6} baris lagi dengan pola yang sama)"] + trace[-3:]

    if name in FRIENDLY:
        friendly = FRIENDLY[name]
    elif _getattr(cls, "__module__", "") == "__main__":
        friendly = CUSTOM_FRIENDLY
    else:
        friendly = GENERIC_FRIENDLY
        for base in cls.__mro__:
            if base.__name__ in FRIENDLY and FRIENDLY[base.__name__]:
                friendly = FRIENDLY[base.__name__]
                break

    return {"type": name, "message": message, "line": line, "friendly": friendly, "trace": trace}


def _equal(got, expected, mode):
    """Bandingin hasil ketat soal tipe (rekursif ke isi list/dict), float pakai toleransi."""
    tg, te = _type(got), _type(expected)
    if te is bool or tg is bool:
        return tg is te and got == expected
    if te in (int, float) and tg in (int, float):
        if te is float or tg is float:
            return _isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)
        return got == expected
    if tg is not te:
        return False
    if te in (list, tuple):
        if _len(got) != _len(expected):
            return False
        if mode == "unordered":
            # Cocokkan tiap elemen expected dengan elemen got yang belum terpakai (multiset).
            used = [False] * _len(got)
            for e in expected:
                for i, g in _enumerate(got):
                    if not used[i] and _equal(g, e, "exact"):
                        used[i] = True
                        break
                else:
                    return False
            return True
        for g, e in _zip(got, expected):
            if not _equal(g, e, mode):
                return False
        return True
    if te is dict:
        if _len(got) != _len(expected):
            return False
        for k, e in expected.items():
            if k not in got or not _equal(got[k], e, mode):
                return False
        return True
    return got == expected


def _mismatch_note(got, expected):
    """Penjelasan tambahan buat test yang gagal tanpa error."""
    if got is None and expected is not None:
        return "Fungsi kamu mengembalikan None, artinya belum ada return. Ingat, print() hanya menampilkan teks, sedangkan yang diperiksa adalah nilai dari return."
    if _type(got) is not _type(expected) and not (
        _type(got) in (int, float) and _type(expected) in (int, float)
    ):
        return f"Tipe datanya berbeda. Seharusnya {_type_label(expected)}, tetapi hasilmu {_type_label(got)}."
    return None


def _missing_function(namespace, fn_name):
    value = namespace.get(fn_name)
    if value is not None and not _callable(value):
        return {
            "type": "BukanFungsi",
            "message": f"{fn_name} ada, tetapi isinya {_type_label(value)}, bukan fungsi.",
            "line": None,
            "friendly": f"Buat dengan 'def {fn_name}(...):' dan jangan timpa dengan variabel lain yang bernama sama.",
            "trace": [],
        }
    candidates = [k for k, v in namespace.items() if _callable(v) and not k.startswith("__")]
    close = _close_matches(fn_name, candidates, n=1, cutoff=0.6)
    hint = f" Ada fungsi bernama '{close[0]}'. Apakah maksudmu '{fn_name}'?" if close else ""
    return {
        "type": "FungsiHilang",
        "message": f"Fungsi {fn_name} tidak ditemukan.",
        "line": None,
        "friendly": f"Pastikan ada 'def {fn_name}(...)' dan namanya tidak diubah.{hint}",
        "trace": [],
    }


def run_tests(code, spec, _fp=_fingerprint):
    fn_name = spec["function"]
    mode = spec.get("compare", "exact")
    source_lines = code.splitlines()
    result = {"ok": False, "phase": "tests", "stdout": "", "error": None, "tests": [], "dirty": False}

    # Parse semua expected SEBELUM kode user jalan.
    parsed = []
    for test in spec["tests"]:
        raw = test["expected"]
        try:
            parsed.append((True, _literal_eval(raw) if _isinstance(raw, _str) else raw))
        except _BaseException as exc:
            parsed.append((False, f"expected tidak valid: {exc}"))

    # 1. Compile
    try:
        compiled = _compile(code, USER_FILE, "exec")
    except _SyntaxError as exc:
        result["phase"] = "syntax"
        result["error"] = _describe_error(exc, source_lines)
        return result
    except _BaseException as exc:  # misal ValueError: null byte
        result["phase"] = "syntax"
        result["error"] = _describe_error(exc, source_lines)
        return result

    before = _fp()
    saved_sys = (_sys.stdout, _sys.stderr, _sys.getrecursionlimit(), _sys.excepthook, _sys.displayhook)
    user_builtins = _dict(_BUILTINS_SNAPSHOT)
    user_builtins["input"] = _no_input
    namespace = {"__name__": "__main__", "__builtins__": user_builtins}
    had_memory_error = False

    def capture(fn):
        """Jalanin fn dengan stdout/stderr ditangkap. Return (ok, value_or_exc, printed)."""
        buffer = _StringIO()
        _sys.stdout = buffer
        _sys.stderr = buffer
        try:
            return True, fn(), buffer.getvalue()
        except _BaseException as exc:  # noqa: BLE001 - termasuk SystemExit dari exit()
            return False, exc, buffer.getvalue()
        finally:
            _sys.stdout, _sys.stderr = saved_sys[0], saved_sys[1]

    try:
        # 2. Jalankan kode level atas (definisi fungsi, print, dll)
        ok, value, printed = capture(lambda: _exec(compiled, namespace))
        result["stdout"] = _clip(printed)
        if not ok:
            had_memory_error = _isinstance(value, _MemoryError)
            result["phase"] = "runtime"
            result["error"] = _describe_error(value, source_lines)
            return result

        # 3. Pastikan fungsinya ada
        if not _callable(namespace.get(fn_name)):
            result["phase"] = "missing"
            result["error"] = _missing_function(namespace, fn_name)
            return result

        # 4. Jalankan tiap test
        all_passed = _len(spec["tests"]) > 0
        for test, (parsed_ok, expected) in _zip(spec["tests"], parsed):
            entry = {
                "call": test["call"],
                "label": test.get("label"),
                "expected": None,
                "got": None,
                "passed": False,
                "stdout": "",
                "error": None,
                "note": None,
            }
            result["tests"].append(entry)
            if not parsed_ok:
                entry["error"] = {
                    "type": "TestRusak",
                    "message": expected,
                    "line": None,
                    "friendly": "Kesalahan ini ada di soal, bukan di kodemu.",
                    "trace": [],
                }
                all_passed = False
                continue
            entry["expected"] = _short_repr(expected)

            call = test["call"]
            ok, value, printed = capture(lambda: _eval(_compile(call, "<test>", "eval"), namespace))
            entry["stdout"] = _clip(printed)
            if ok:
                entry["got"] = _short_repr(value)
                try:
                    entry["passed"] = _bool(_equal(value, expected, mode))
                except _BaseException:
                    entry["passed"] = False
                if not entry["passed"]:
                    entry["note"] = _mismatch_note(value, expected)
            else:
                had_memory_error = had_memory_error or _isinstance(value, _MemoryError)
                entry["error"] = _describe_error(value, source_lines)
            all_passed = all_passed and entry["passed"]

        result["ok"] = all_passed
        return result
    finally:
        _sys.stdout, _sys.stderr = saved_sys[0], saved_sys[1]
        _sys.setrecursionlimit(saved_sys[2])
        _sys.excepthook, _sys.displayhook = saved_sys[3], saved_sys[4]
        tampered = _fp() != before
        if tampered:
            result["ok"] = False
            result["tampered"] = True
        # MemoryError juga bikin interpreter perlu diganti (memori WASM nggak bisa dikecilin lagi).
        result["dirty"] = tampered or had_memory_error
