// Efek klik pada tombol
const tombolList = document.querySelectorAll('.btn');

tombolList.forEach(tombol => {
    tombol.addEventListener('click', function () {
        // Memberi efek sementara
        this.style.opacity = "0.7";
        setTimeout(() => {
            this.style.opacity = "1";
        }, 200);
    });
});

// (Opsional) Efek scroll untuk debugging - tidak mengganggu fungsionalitas
const tahunBaru = document.getElementById("tahunbaru");
const hariRaya = document.getElementById("hariraya");

window.addEventListener("scroll", function () {
    if (tahunBaru && hariRaya) {
        let posY = window.scrollY;
        
        // Contoh log sederhana (bisa dihapus jika tidak ingin)
        if (posY > tahunBaru.offsetTop - 100) {
            // console.log("Sedang membaca cerita Tahun Baru");
        }
        if (posY > hariRaya.offsetTop - 100) {
            // console.log("Sedang membaca cerita Hari Raya");
        }
    }
});