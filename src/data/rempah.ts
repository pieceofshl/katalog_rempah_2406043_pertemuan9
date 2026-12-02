export type Rempah = {
  slug: string;
  foto: string;
  lokasi: string;
  warna: string;
  nama: string;
  namaLokal: string;
  asal: string;
  bagianDipakai: string;
  kegunaan: string[];
  sejarah: string;
  tahunPenting?: { tahun: number; peristiwa: string };
};

export const rempah: Rempah[] = [
  {
    slug: "cengkeh",
    foto: "/rempah/cengkeh.jpg",
    lokasi: "Maluku Utara",
    warna: "#e07a5f",
    nama: "Cengkeh",
    namaLokal: "Cengkih",
    asal: "Maluku Utara (Ternate, Tidore)",
    bagianDipakai: "Kuncup bunga yang dikeringkan",
    kegunaan: ["Campuran kretek", "Bumbu gulai dan rendang", "Rempah pengharum"],
    sejarah:
      "Ternate dan Tidore menjadi pusat perdagangan cengkeh dunia. Pedagang Arab, India, lalu Eropa datang mencarinya.",
    tahunPenting: { tahun: 1512, peristiwa: "Portugis tiba di Maluku untuk mencari rempah" },
  },
  {
    slug: "pala",
    foto: "/rempah/pala.jpg",
    lokasi: "Kepulauan Banda",
    warna: "#d4a72c",
    nama: "Pala",
    namaLokal: "Pala",
    asal: "Kepulauan Banda, Maluku",
    bagianDipakai: "Biji dan fuli (selaput merah di sekitar biji)",
    kegunaan: ["Bumbu kue dan minuman hangat", "Bahan kari dan sop", "Bahan obat tradisional"],
    sejarah:
      "Pala hanya tumbuh alami di Banda. Pada abad ke-17 VOC memonopoli perdagangannya dengan kekerasan.",
    tahunPenting: { tahun: 1621, peristiwa: "VOC menaklukkan Banda dan menguasai perdagangan pala" },
  },
  {
    slug: "lada",
    foto: "/rempah/lada.jpg",
    lokasi: "Lampung & Banten",
    warna: "#a3b18a",
    nama: "Lada Hitam",
    namaLokal: "Sahang",
    asal: "Lampung dan Banten, Sumatra-Jawa",
    bagianDipakai: "Buah lada yang dikeringkan sebelum matang",
    kegunaan: ["Bumbu masakan gurih", "Bahan rempah instan", "Ekspor utama abad ke-16"],
    sejarah:
      "Lada menjadi komoditas utama Kesultanan Banten. Pedagang Eropa dan Asia bersaing membelinya di pelabuhan Banten.",
  },
  {
    slug: "kayu-manis",
    foto: "/rempah/kayu-manis.jpg",
    lokasi: "Kerinci, Jambi",
    warna: "#d08c60",
    nama: "Kayu Manis",
    namaLokal: "Kulit manis",
    asal: "Kerinci, Jambi",
    bagianDipakai: "Kulit batang yang digulung dan dikeringkan",
    kegunaan: ["Bumbu kue dan roti", "Teh dan minuman hangat", "Bahan kopi susu"],
    sejarah:
      "Kerinci di kaki Gunung Kerinci dikenal sebagai salah satu penghasil kayu manis terbaik di Indonesia.",
  },
  {
    slug: "jahe",
    foto: "/rempah/jahe.jpg",
    lokasi: "Seluruh Nusantara",
    warna: "#e9c46a",
    nama: "Jahe",
    namaLokal: "Jahe",
    asal: "Tersebar di seluruh Nusantara",
    bagianDipakai: "Rimpang (akar batang)",
    kegunaan: ["Wedang jahe", "Bumbu masakan berkuah", "Bahan jamu"],
    sejarah:
      "Jahe ditanam di kebun rumah. Masyarakat memakainya untuk menghangatkan tubuh sejak lama.",
  },
  {
    slug: "kunyit",
    foto: "/rempah/kunyit.jpg",
    lokasi: "Jawa",
    warna: "#f4b400",
    nama: "Kunyit",
    namaLokal: "Kunir",
    asal: "Tersebar di Jawa dan seluruh Nusantara",
    bagianDipakai: "Rimpang berwarna kuning jingga",
    kegunaan: ["Pewarna alami nasi kuning", "Bumbu ikan dan ayam", "Bahan jamu"],
    sejarah:
      "Di Jawa, kunyit dipakai sebagai bahan jamu dan pewarna makanan tradisional.",
  },
  {
    slug: "kapulaga",
    foto: "/rempah/kapulaga.jpg",
    lokasi: "Jawa Barat & Sumatra",
    warna: "#8ab17d",
    nama: "Kapulaga",
    namaLokal: "Kapulaga",
    asal: "Pegunungan Jawa Barat dan Sumatra",
    bagianDipakai: "Buah dan biji yang aromatik",
    kegunaan: ["Bumbu gulai dan soto", "Campuran kopi dan teh", "Bahan minuman hangat"],
    sejarah:
      "Kapulaga tumbuh di hutan pegunungan dan dipanen dari kebun masyarakat sekitar.",
  },
  {
    slug: "andaliman",
    foto: "/rempah/andaliman.jpg",
    lokasi: "Tanah Batak",
    warna: "#6fbf73",
    nama: "Andaliman",
    namaLokal: "Andaliman",
    asal: "Tanah Batak, sekitar Danau Toba",
    bagianDipakai: "Buah kecil yang dikeringkan",
    kegunaan: ["Sambal khas Batak", "Bumbu arsik ikan mas", "Rasa getir dan kesemutan di lidah"],
    sejarah:
      "Andaliman tumbuh liar di dataran tinggi Sumatra Utara. Orang Batak memakainya sebagai pengganti merica.",
  },
];
