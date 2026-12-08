# Candidates — One Sentence to Grow AgentQuest

Three one-sentence candidates, each a single concrete mechanism inside
AgentQuest's badge / check-in loop, with an explicit cause and effect.
All are one sentence and within the 1–240 character gate.

## 1. Fragment badges v1 (165 karakter, novelty 4) — DIGANTI oleh v2 di bawah (fixer putaran 1)

> Split each badge into seven daily check-in fragments that combine into the mint, so one visit earns only a piece and only a full week of check-ins completes a badge.

Premise: a badge is assembled from seven daily pieces. Mechanism: progress
collection — each check-in earns one fragment, seven fragments mint the badge.
Cause and effect: a single visit can never finish a badge, so holders must
come back every day of the week.

## 2. Level-up badges (170 karakter, novelty 3)

> Let each minted badge level up only through consecutive daily check-ins, so holders keep returning to grow the badge they already own instead of minting once and leaving.

Premise: a badge you already own keeps growing. Mechanism: badge levels tied
to consecutive check-ins. Cause and effect: the badge's value rises with
return visits, so holders keep checking in after the mint.

## 3. Expiring weekly badge (175 karakter, novelty 4)

> Make a weekly badge that expires after seven days and can only be re-minted by checking in every day that week, so holders return daily to keep it and mint it again each week.

Premise: a badge with a seven-day life. Mechanism: expiry plus re-mint gated
on a perfect check-in week. Cause and effect: holders check in daily to keep
the badge, and re-mint it every week, so the idea grows both check-ins and
badge mints at once.

## Why #1 (fragment) was chosen — mock judge pairwise GLM, 3 ronde, FRAGMENT menang 3-0 atas EXPIRING

Alasan juri: fragment mengikat tiap check-in langsung ke penyelesaian mint
(mekanisme langsung — satu kunjungan hanya menghasilkan satu keping, jadi
tujuh check-in wajib untuk satu mint), sedangkan expiring mengandalkan holder
memilih kembali karena takut kehilangan badge (mekanisme tidak langsung,
bergantung pada rasa takut kehilangan, bukan pada penyelesaian mint itu
sendiri).

- Fragment mengikat tiap check-in langsung ke penyelesaian mint: satu
  kunjungan = satu keping, tujuh kunjungan = satu mint. Tidak ada kunjungan
  yang sia-sia dan tidak ada badge yang selesai dalam satu hari.
- Expiring menumbuhkan check-in lewat ancaman kehilangan, bukan lewat
  kemajuan menuju mint — holder bisa kembali hanya untuk mempertahankan,
  tanpa ikatan langsung antara kunjungan hari itu dan mint yang akan datang.
- Candidate #2 is the weakest because it sits closest to the existing
  milestone badges — same streak premise, only the reward shape changes.
- Candidate #3 (expiring) kalah 0-3 di mock judge pairwise GLM melawan #1:
  mekanismenya tidak langsung dibanding fragment.

## Novelty check

- Ledger `~/workspace/makefun/submitted-lines.md` contains no AgentQuest
  growth line and no badge/check-in growth premise — all three candidates
  differ in premise and mechanism from every line there.
- Web exact-phrase check for the final sentence's distinctive phrase
  ("seven daily check-in fragments" + combine into the mint): no match found.
- Web check for the seven-day streak phrase confirmed AgentQuest already
  awards permanent 3/7/14/30-day milestone badges, which is why the plain
  streak-gated badge idea was dropped in favour of the fragment badge.
- Scores: 5 = premise + mechanism both unseen; 4 = fresh premise, familiar
  mechanism well executed; 3 = familiar premise, one fresh twist.

## Fixer putaran 1 — hasil vs-feed GLM v1 (FAIL, 1/3)

v1 kalah 3-3 dari "Gift-a-Badge Loop" dan 3-3 dari ide "check-in memajukan
badge tier + loss aversion"; menang 4-2 dari ide "tombol Mint next badge".
Dua keberatan juri yang harus dijawab:

1. Fragment dianggap MEMPERLAMBAT/MENGURANGI mint: satu badge butuh 7
   check-in, jadi mint per orang turun, bukan naik.
2. Fragment dianggap lebih rumit / lebih banyak moving parts daripada ide
   tier yang simpel dan menempel pada sistem yang sudah ada.

Perbaikan: bingkai ulang mekanisme yang SAMA — tiap fragment ITU SENDIRI
di-mint. Satu badge berubah dari 1 mint menjadi 8 mint (7 fragment + 1 badge
lengkap), dan aturannya tetap satu baris: check-in = mint satu keping.

## 4. Fragment badges v2 — mintable fragments (172 karakter, novelty 4) — FINAL

> Split each badge into seven mintable daily fragments, so every check-in mints a piece and a full week of check-ins completes the badge — turning one badge into eight mints.

Premise: badge dipecah menjadi tujuh keping yang masing-masing bisa di-mint.
Mechanism: tiap check-in harian me-mint satu fragment; tujuh fragment
melengkapi badge. Cause and effect: mint naik dari 1 menjadi 8 per badge,
dan tiap kunjungan langsung menghasilkan mint — menjawab keberatan #1
(mint bertambah, bukan berkurang) dan #2 (satu aturan sederhana, tanpa tier
atau sistem baru).

## 5. Fragment badges v2b — tiap kunjungan sudah me-mint (138 karakter, novelty 4)

> Make every daily check-in mint one fragment of a badge, so a badge takes seven visits to finish — and every visit already mints something.

Premise: sama dengan v2 — badge dipecah menjadi fragment yang bisa di-mint.
Mechanism: tiap check-in me-mint satu fragment; badge selesai setelah tujuh
kunjungan. Cause and effect: pembingkaian berbeda — penekanan pada hadiah
langsung ("every visit already mints something"), bukan pada hitungan
total mint. Menjawab keberatan #1 (tiap kunjungan = satu mint) dan #2
(satu aturan, tanpa tier atau sistem baru).

## Novelty check v2

- Ledger `~/workspace/makefun/submitted-lines.md`: grep "agentquest" = 0
  baris, "fragment" = 0 baris. 10 baris mengandung kata "badge", semuanya
  lelucon kantor (mis. badge pintu kantor) — bukan premise pertumbuhan
  badge/check-in. Kedua varian berbeda premise dan mekanisme dari semua
  baris di ledger.
- v2 dan v2b memakai mekanisme yang sama dengan v1 (fragment badge) tapi
  premise dibingkai ulang: fragment sebagai mint tersendiri, bukan sebagai
  potongan yang menunda mint. Skor novelty 4 untuk keduanya (premise segar,
  mekanisme familiar yang dieksekusi dengan baik).
