let nilai = 88;
let predikat;

if (nilai >= 85 && nilai <= 100) {
    predikat = "A Sangat Baik";
} else if (nilai >= 75) {
    predikat = "B Baik";
} else if (nilai >= 65) {
    predikat = "C Cukup";
} else if (nilai >= 50) {
    predikat = "D Kurang";
} else {
    predikat = "E Gagal";
}

console.log(`Nilai ${nilai}`);
console.log(`Nilai ${predikat}`);

// nomer 2

let siswa = ["Alvin","Bagas","fahri","rasya","dani"];

for (let i = 0; i < siswa.length; i++) {
    console.log((i + 1) + ". " + siswa[i]);
}

// nomer 3

let menu = 2;   

switch (menu) {
    case 1:
        console.log("Menu 1: profil Data");
        break;

    case 2:
        console.log("Menu 2: history Data");
        break;

    case 3:
        console.log("Menu 3: Keluar");
        break;

    default:
        console.log("Menu tidak tersedia");
}