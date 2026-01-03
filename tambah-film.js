
const fs = require("fs");

const filePath = "film.json";

let daftar = [];

// menambahkan data film baru
let daftarFilm1 = {
    nama : "Agak Laen",
    tahun : 2024,
    genre : ["Horor", "Komedi"],
}

let daftarFilm2 = {
    nama : "Habibie & Ainun",
    tahun : 2012,
    genre : ["Drama", "Romantis"],
}

let daftarFilm3 = {
    nama : "Dilan 1990",
    tahun : 2018,
    genre : ["Drama", "Romantis"],
}

// tambahkan ke array
daftar.push(daftarFilm1);
daftar.push(daftarFilm2);
daftar.push(daftarFilm3);

// menyimpan ulang ke file tsb.
// Simpan kembali ke file 
fs.writeFileSync(filePath, JSON.stringify(daftar, null, 2));
console.log("Data siswa berhasil ditambahkan ke siswa.json");