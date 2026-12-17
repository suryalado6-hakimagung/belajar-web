console.log("app.js jalan");

const artikel = document.querySelector("article");

if (artikel) {
const teks = artikel.textContent;
const jumlahKata = teks.trim().split(/\s+/).length;
const menit = Math.ceil(jumlahKata / 200);


document.querySelector("#waktu-baca").textContent = menit + " menit baca . " + jumlahKata + " kata";}