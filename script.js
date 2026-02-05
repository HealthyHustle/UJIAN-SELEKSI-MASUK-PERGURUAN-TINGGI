// Data Mockup Mahasiswa
const database = [
    {
        no: "12345",
        nama: "Adriel Ramadhan",
        prodi: "Mengasuh Anak",
        lulus: true
    },
    {
        no: "67890",
        nama: "Artysha Ramadhani",
        prodi: "Pendidikan Multimedia",
        lulus: true
    },
    {
        no: "78201",
        nama: "Artysha Ramadhani",
        prodi: "Pendidikan Guru Pendidikan Anak Usia Dini",
        lulus: false
    }
];

// Elemen DOM
const searchView = document.getElementById('search-view');
const resultView = document.getElementById('result-view');
const searchForm = document.getElementById('search-form');
const inputNomor = document.getElementById('nomor-peserta');
const errorMessage = document.getElementById('error-message');
const backBtn = document.getElementById('back-btn');

// Elemen Hasil
const statusTitle = document.getElementById('status-title');
const statusText = document.getElementById('status-text');
const studentName = document.getElementById('student-name');
const studentId = document.getElementById('student-id');
const studentMajor = document.getElementById('student-major');
const messageBox = document.querySelector('.message-box p');

// Event Listener Submit
searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const nomor = inputNomor.value.trim();
    
    // Cari data
    const result = database.find(mhs => mhs.no === nomor);

    if (result) {
        tampilkanHasil(result);
    } else {
        showError();
    }
});

// Event Listener Kembali
backBtn.addEventListener('click', function() {
    resultView.classList.add('hidden');
    searchView.classList.remove('hidden');
    inputNomor.value = '';
    errorMessage.classList.add('hidden');
});

function tampilkanHasil(data) {
    // Sembunyikan pesan error jika ada
    errorMessage.classList.add('hidden');

    // Isi data
    studentName.textContent = data.nama;
    studentId.textContent = data.no;
    studentMajor.textContent = data.prodi;

    if (data.lulus) {
        statusTitle.textContent = "SELAMAT!";
        statusTitle.style.color = "#28a745";
        statusText.textContent = "LULUS";
        statusText.className = "status-lulus";
        messageBox.textContent = "Silakan melakukan daftar ulang pada tanggal yang telah ditentukan. Selamat bergabung!";
    } else {
        statusTitle.textContent = "MOHON MAAF";
        statusTitle.style.color = "#dc3545";
        statusText.textContent = "TIDAK LULUS";
        statusText.className = "status-gagal";
        messageBox.textContent = "Jangan patah semangat. Masih ada kesempatan lain di masa depan.";
    }

    // Animasi transisi "Buka"
    searchView.classList.add('hidden');
    resultView.classList.remove('hidden');
}

function showError() {
    errorMessage.classList.remove('hidden');
    // Efek getar sederhana (opsional, bisa ditambahkan di CSS)
}
