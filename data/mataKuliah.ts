export type MataKuliah = {
  id: string;
  nama: string;
  kode: string;
  sks: number;
  dosen: string;
  warna: string;
};

export const dataMataKuliah: MataKuliah[] = [
  {
    id: "MK-01",
    nama: "Big Data",
    kode: "IF-501",
    sks: 3,
    dosen: "Mulyanto, S.T., M.Cs., Ph.D",
    warna: "#2F6FED",
  },
  {
    id: "MK-02",
    nama: "Pemrograman Mobile",
    kode: "IF-502",
    sks: 3,
    dosen: "M Rizki Fadhilah, S.T., M.Eng",
    warna: "#0EA5A4",
  },
  {
    id: "MK-03",
    nama: "Routing & Switching",
    kode: "IF-503",
    sks: 3,
    dosen: "Dr. Apri Siswanto, S.Kom., M.Kom",
    warna: "#9333EA",
  },
  {
    id: "MK-04",
    nama: "Implementasi dan Pengujian Perangkat Lunak",
    kode: "IF-504",
    sks: 3,
    dosen: "Panji Rachmat Setiawan, S.Kom., MMSI",
    warna: "#F59E0B",
  },
  {
    id: "MK-05",
    nama: "Machine Learning",
    kode: "IF-505",
    sks: 3,
    dosen: "Mutia Fadhilla, S.ST., M.Sc",
    warna: "#E05252",
  },
  {
    id: "MK-06",
    nama: "Natural Language Processing",
    kode: "IF-506",
    sks: 3,
    dosen: "Dr. Arbi Haza Nasution, B.IT.(Hons), M.IT",
    warna: "#14B8A6",
  },
];
