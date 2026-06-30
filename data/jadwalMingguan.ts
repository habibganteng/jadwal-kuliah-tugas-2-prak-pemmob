export type JadwalItem = {
  id: string;
  matkul: string;
  jenis: "Teori" | "Praktikum";
  ruangan: string;
  jamMulai: string;
  jamSelesai: string;
};

export type SectionHari = {
  hari: string;
  data: JadwalItem[];
};

export const dataJadwalMingguan: SectionHari[] = [
  {
    hari: "Senin",
    data: [
      {
        id: "J-01",
        matkul: "Big Data",
        jenis: "Teori",
        ruangan: "3A.1.08 - Teknik A",
        jamMulai: "07.00",
        jamSelesai: "08.40",
      },
      {
        id: "J-02",
        matkul: "Pemrograman Mobile",
        jenis: "Praktikum",
        ruangan: "Mobile Lab - Teknik D",
        jamMulai: "08.45",
        jamSelesai: "10.25",
      },
      {
        id: "J-03",
        matkul: "Pemrograman Mobile",
        jenis: "Teori",
        ruangan: "3C.2.05 - Teknik C",
        jamMulai: "13.00",
        jamSelesai: "14.40",
      },
    ],
  },
  {
    hari: "Selasa",
    data: [
      {
        id: "J-04",
        matkul: "Routing & Switching",
        jenis: "Praktikum",
        ruangan: "Network Computer Lab - Teknik C",
        jamMulai: "08.45",
        jamSelesai: "10.25",
      },
      {
        id: "J-05",
        matkul: "Routing & Switching",
        jenis: "Teori",
        ruangan: "3C.2.08 - Teknik C",
        jamMulai: "14.45",
        jamSelesai: "16.25",
      },
    ],
  },
  {
    hari: "Rabu",
    data: [
      {
        id: "J-06",
        matkul: "Implementasi dan Pengujian Perangkat Lunak",
        jenis: "Teori",
        ruangan: "3C.2.07 - Teknik C",
        jamMulai: "08.45",
        jamSelesai: "11.15",
      },
      {
        id: "J-07",
        matkul: "Machine Learning",
        jenis: "Teori",
        ruangan: "3C.1.03 - Teknik C",
        jamMulai: "13.00",
        jamSelesai: "14.40",
      },
    ],
  },
  {
    hari: "Kamis",
    data: [
      {
        id: "J-08",
        matkul: "Machine Learning",
        jenis: "Praktikum",
        ruangan: "AI Lab - Teknik D",
        jamMulai: "07.00",
        jamSelesai: "09.00",
      },
      {
        id: "J-09",
        matkul: "Big Data",
        jenis: "Praktikum",
        ruangan: "AI Lab - Teknik D",
        jamMulai: "13.00",
        jamSelesai: "14.40",
      },
      {
        id: "J-10",
        matkul: "Natural Language Processing",
        jenis: "Praktikum",
        ruangan: "Computer System Lab - Teknik C",
        jamMulai: "14.45",
        jamSelesai: "16.25",
      },
    ],
  },
  {
    hari: "Jumat",
    data: [
      {
        id: "J-11",
        matkul: "Natural Language Processing",
        jenis: "Teori",
        ruangan: "3C.1.04 - Teknik C",
        jamMulai: "10.30",
        jamSelesai: "12.10",
      },
    ],
  },
];
