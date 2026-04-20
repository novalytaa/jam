function tampilkanJam() {

  let sekarang = new Date();

  // JAM tetap realtime
  let jam = sekarang.getHours();
  let menit = sekarang.getMinutes();
  let detik = sekarang.getSeconds();

  if (jam < 10) jam = "0" + jam;
  if (menit < 10) menit = "0" + menit;
  if (detik < 10) detik = "0" + detik;

  // TANGGAL FIX (baru)
  let hari = "Rabu";
  let pasaran = "Pahing";
  let tanggal = 15;
  let bulan = "April";
  let tahun = 2026;

  document.getElementById("tanggal").innerHTML =
    `${hari} ${pasaran}, ${tanggal} ${bulan} ${tahun}`;

  document.getElementById("jam").innerHTML =
    `${jam}<span class='kedip'>:</span>${menit}<span class='kedip'>:</span>${detik}`;
}

setInterval(tampilkanJam, 1000);
tampilkanJam();