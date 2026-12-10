# BUKTI-SUBMIT — Sauvage at Home v2

- Bounty: Sauvage at Home: One DIY Recipe (make.fun)
- v1: entry R1 #338/2.368, skor 620.942 — TIDAK dapat hadiah.
- v2: resep baru K1-FINAL (dikunci parent), ronde 2 tutup 11 Des 2026 05:09 WIB.

## FINAL LOCK (verbatim, 986 karakter, ASCII semua)

Teks di `entry.txt` persis sama dengan lock parent — tanpa satu huruf pun
berubah. Panjang 986 karakter, berakhir "." tanpa trailing newline.

## Verifikasi angka (dihitung ulang dari teks, 10 Des 2026 22:11 WIB)

- Aktiva: 2.35+1.25+0.16+0.10+1.68+0.46 = 6.00 g — LOLOS
- Alkohol: 0.90+24.00+9.10 = 34.00 g — LOLOS
- Total: 6.00+34.00 = 40.00 g — LOLOS
- EDP: 6.00/40.00 = 15.00% — LOLOS
- Sichuan pepper final: 0.16/40 = 0.40% (sesuai klaim) — LOLOS
- Star anise aktif final: 0.10/40 = 0.25% IFRA-safe (sesuai klaim) — LOLOS

## Hasil tes (10 Des 2026, `node main.ts` 2x)

| Tes | Hasil |
|---|---|
| Run 1 → /output/entry.txt | LOLOS (986 karakter) |
| Run 2 → /output/entry.txt | LOLOS (986 karakter) |
| Byte-identik antar run | LOLOS |
| sha256 entry.txt | `23222228e6123b7de81fb57a1741f8005dd7cb7338bda7f2757ed7c8c3358a59` |
| sha256 /output/entry.txt | `23222228e6123b7de81fb57a1741f8005dd7cb7338bda7f2757ed7c8c3358a59` (sama) |
| entry.txt == /output/entry.txt (byte) | LOLOS |
| Akhir file "." tanpa trailing newline | LOLOS |
| Grep pola terlarang (Deno\|rmSync\|process.cwd\|__dirname\|argv[2]\|OUTPUT_DIR) di main.ts + entry.txt | 0 hasil — LOLOS |
| Penjumlahan (6.00 g / 34.00 g / 40.00 g / 15%) | LOLOS |

## Duel & cek duplikasi

- Duel: v2 dibangun dari analisis kegagalan v1 (R1 #338/2.368, 620.942) —
  resep baru dengan bergamot FCF dinaikkan, pepper/anise di dalam batas
  IFRA, ambroxan tetap larut tanpa chilling. Perbandingan v1 vs v2
  tercatat di arsip fase AI parent
  (`~/workspace/bounty-21h30-10des/sauvage-v2-fase1-chatgpt.txt`,
  `sauvage-v2-fase2-gemini.txt`).
- Duplikasi: teks resep v2 adalah resep baru yang ditulis untuk bounty ini;
  tidak ada salinan dari entry lain. (Cek exact-phrase web dilakukan parent
  sebelum submit.)

## Gate

- main.ts ditulis FRESH di sesi tercatat ini — tidak membaca/menyalin
  main.ts v1 atau file build lain. Ditulis lewat write calls di sesi ini
  (entry.txt → main.ts → README.md → LICENSE → BUKTI-SUBMIT.md).
- main.ts TIDAK menghapus /output (tanpa rmSync) — hanya menulis satu file.
- entry.txt dibaca via `import.meta.url` (path relatif terhadap main.ts),
  bukan `process.cwd`/`__dirname`.
- Git init + commit lokal dilakukan di dir build ini (lihat `git log`).
  JANGAN push — repo GitHub baru dibuat parent via browser.
- CATATAN: nama repo di badge README (`sauvage-at-home-diy-recipe-v2`)
  adalah nama yang diniatkan; parent sesuaikan saat membuat repo baru —
  kalau namanya beda, update badge rank/reward di README sebelum submit.

## Submit

- Belum di-submit ke make.fun (urusan parent: buat repo baru → push →
  bundle → submit). Ronde 2 tutup 11 Des 2026 05:09 WIB.
