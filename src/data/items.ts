export type Item = {
  id: number;
  nama: string;
  kuantiti: number;
  penjual: string;
  fakulti: string;
  pS: string;
};

export const items: Item[] = [
  {
    id: 1,
    nama: "Projektor",
    kuantiti: 3,
    penjual: "Ahmad bin Ismail",
    fakulti: "Fakulti Kejuruteraan",
    pS: "Sila pulangkan dengan wayar HDMI yang lengkap.",
  },
  {
    id: 2,
    nama: "Laptop",
    kuantiti: 5,
    penjual: "Siti Nurhaliza binti Omar",
    fakulti: "Fakulti Sains Komputer",
    pS: "Dicas penuh sebelum dipinjam. Had penggunaan 3 hari.",
  },
  {
    id: 3,
    nama: "Kamera DSLR",
    kuantiti: 2,
    penjual: "Lim Wei Jie",
    fakulti: "Fakulti Seni Reka",
    pS: "Termasuk beg dan kad memori 32GB.",
  },
  {
    id: 4,
    nama: "Buku Statistik",
    kuantiti: 10,
    penjual: "Nur Aisyah binti Hassan",
    fakulti: "Fakulti Sains Matematik",
    pS: "Edisi terbaru 2025. Jangan lipat muka surat.",
  },
  {
    id: 5,
    nama: "Mic BerWayar",
    kuantiti: 4,
    penjual: "Muhammad Danial",
    fakulti: "Fakulti Komunikasi",
    pS: "Perlukan bateri AAA sendiri.",
  },
  {
    id: 6,
    nama: "Set Alat Ukur",
    kuantiti: 6,
    penjual: "Priya Ananthan",
    fakulti: "Fakulti Kejuruteraan Awam",
    pS: "Kendalikan dengan berhati-hati, alat sensitif.",
  },
];
