console.log("Daftar Film :");


// menampilkan semua daftar film ke terminal
const fs = require("fs");

let data = fs.readFileSync("film.json", "utf-8");
let filmArray = JSON.parse(data);

filmArray.forEach((film, i) => {
    console.log(`${i+1}. Nama : ${film.nama}`);
    console.log(`Tahun : (${film.tahun})`);
    console.log(`Genre : ${film.genre.join(", ")}`);
});