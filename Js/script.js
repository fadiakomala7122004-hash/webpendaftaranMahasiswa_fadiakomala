$(document).ready(function() {
    
    // Variabel global untuk menampung string gambar (Base64) agar foto tidak hilang saat proses Edit Data [cite: 73]
    let base64FotoData = "";

    // ===================================================================
    // 0. PROTECTIONS REAL-TIME INPUT (ANTI-ANGKA PADA NAMA, ANTI-HURUF PADA ANGKA)
    // ===================================================================
    
    // Validasi Real-Time NIM: Menghapus paksa semua karakter selain angka [cite: 28]
    $('#nim').on('input', function() {
        let value = $(this).val();
        let cleanValue = value.replace(/[^0-9]/g, ''); // Menyaring hanya angka 0-9 [cite: 28]
        
        if (value !== cleanValue) {
            $('#info').text('NIM hanya boleh berisi angka!').css('color', '#d9534f');
        } else {
            $('#info').text('');
        }
        $(this).val(cleanValue);
    });

    // Validasi Real-Time Nama Lengkap: Menghapus paksa angka atau kombinasi angka secara instan
    $('#nama').on('input', function() {
        let value = $(this).val();
        // Menyaring hanya huruf (a-z, A-Z) dan spasi (Angka langsung terhapus otomatis)
        let cleanValue = value.replace(/[^a-zA-Z\s]/g, ''); 
        
        if (value !== cleanValue) {
            $('#info').text('Nama Lengkap hanya boleh berisi huruf dan spasi!').css('color', '#d9534f');
        } else {
            $('#info').text('');
        }
        $(this).val(cleanValue);
    });

    // Validasi Real-Time Nomor HP: Menghapus paksa semua karakter selain angka [cite: 36]
    $('#nohp').on('input', function() {
        let value = $(this).val();
        let cleanValue = value.replace(/[^0-9]/g, ''); // Menyaring hanya angka 0-9 [cite: 36]
        
        if (value !== cleanValue) {
            $('#info').text('Nomor HP hanya boleh berisi angka!').css('color', '#d9534f');
        } else {
            $('#info').text('');
        }
        $(this).val(cleanValue);
    });


    // ===================================================================
    // 5 & 6. UPLOAD DAN PREVIEW PAS FOTO (BATASAN 2MB & FORMAT VALID) [cite: 51, 53]
    // ===================================================================
    $('#foto').on('change', function() {
        const file = this.files[0];
        $('.error-custom').remove(); // Bersihkan pesan error lama [cite: 52]

        if (file) {
            const fileType = file.type;
            const fileSize = file.size; 
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png']; // [cite: 47, 48, 49, 50]
            const maxSize = 2 * 1024 * 1024; // Batas maksimal ukuran 2 MB [cite: 51]

            // B. Jika file tidak sesuai format [cite: 58]
            if (!allowedTypes.includes(fileType)) {
                $('#errorFotoPlace').html('<span class="error-custom">Format file harus JPG, JPEG, atau PNG.</span>'); // [cite: 52, 59]
                this.value = ''; // Mengosongkan kembali input file
                base64FotoData = "";
                $('#imgPreview').hide().attr('src', '');
                $('#placeholderPreview').show(); // Kembalikan ikon kamera 📷
                return;
            }

            // C. Jika ukuran file melebihi 2 MB [cite: 61]
            if (fileSize > maxSize) {
                $('#errorFotoPlace').html('<span class="error-custom">Ukuran file maksimal adalah 2 MB.</span>'); // [cite: 51, 52, 63]
                this.value = ''; // Mengosongkan kembali input file
                base64FotoData = "";
                $('#imgPreview').hide().attr('src', '');
                $('#placeholderPreview').show(); // Kembalikan ikon kamera 📷
                return;
            }

            // A. Setelah pengguna memilih file foto valid -> Tampilkan Preview Otomatis 
            const reader = new FileReader();
            reader.onload = function(e) {
                base64FotoData = e.target.result; // Konversi gambar ke string base64
                
                // Sembunyikan ikon emoji kamera, isi gambar, lalu tampilkan halus dengan fadeIn [cite: 76]
                $('#placeholderPreview').hide();
                $('#imgPreview').attr('src', base64FotoData).fadeIn(400); // [cite: 56, 76]
            }
            reader.readAsDataURL(file);
        } else {
            if (!base64FotoData) {
                $('#imgPreview').hide().attr('src', '');
                $('#placeholderPreview').show();
            }
        }
    });


    // ===================================================================
    // 5. VALIDASI FORM UTAMA SAAT SUBMIT (FEEDBACK DI BAWAH FIELD) [cite: 52]
    // ===================================================================
    $('#formDaftar').on('submit', function(e) {
        e.preventDefault(); // Menghentikan reload halaman default [cite: 8]
        
        // Bersihkan sisa teks error lama sebelum pengecekan ulang
        $('.error-custom').remove();
        $('#info').text('');

        // Mengambil isi value dari seluruh input field sesuai ID HTML Anda 
        const nim = $('#nim').val().trim();
        const nama = $('#nama').val().trim();
        const email = $('#email').val().trim();
        const nohp = $('#nohp').val().trim();
        const gender = $('input[name="jk"]:checked').val(); // Menyesuaikan name="jk"
        const prodi = $('#prodi').val();
        const alamat = $('#alamat').val().trim();
        const fotoInput = $('#foto')[0].files[0];

        let isValid = true; 

        // A. Validasi NIM [cite: 26]
        const nimRegex = /^[0-9]+$/;
        if (nim === '') {
            $('#nim').after('<span class="error-custom">NIM tidak boleh kosong.</span>'); // [cite: 27, 52]
            isValid = false;
        } else if (!nimRegex.test(nim)) {
            $('#nim').after('<span class="error-custom">NIM harus berupa angka.</span>'); // [cite: 28, 52]
            isValid = false;
        } else if (nim.length < 8) {
            $('#nim').after('<span class="error-custom">NIM minimal harus 8 digit.</span>'); // [cite: 29, 52]
            isValid = false;
        }

        // B. Validasi Nama Lengkap (Kombinasi Huruf & Spasi Saja) 
        const namaRegex = /^[a-zA-Z\s]+$/;
        if (nama === '') {
            $('#nama').after('<span class="error-custom">Nama Lengkap tidak boleh kosong.</span>'); // [cite: 31, 52]
            isValid = false;
        } else if (!namaRegex.test(nama)) {
            $('#nama').after('<span class="error-custom">Nama Lengkap tidak boleh mengandung angka/simbol.</span>'); // [cite: 52]
            isValid = false;
        } else if (nama.length < 5) {
            $('#nama').after('<span class="error-custom">Nama Lengkap minimal 5 karakter.</span>'); // [cite: 32, 52]
            isValid = false;
        }

        // C. Validasi Email [cite: 33]
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            $('#email').after('<span class="error-custom">Email tidak boleh kosong.</span>'); // [cite: 52]
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#email').after('<span class="error-custom">Harus sesuai dengan format email standar.</span>'); // [cite: 34, 52]
            isValid = false;
        }

        // D. Validasi Nomor HP [cite: 35]
        const noHpRegex = /^[0-9]+$/;
        if (nohp === '') {
            $('#nohp').after('<span class="error-custom">Nomor HP tidak boleh kosong.</span>'); // [cite: 52]
            isValid = false;
        } else if (!noHpRegex.test(nohp)) {
            $('#nohp').after('<span class="error-custom">Hanya boleh diisi angka.</span>'); // [cite: 36, 52]
            isValid = false;
        } else if (nohp.length < 10) {
            $('#nohp').after('<span class="error-custom">Nomor HP minimal 10 digit.</span>'); // [cite: 37, 52]
            isValid = false;
        }

        // E. Validasi Jenis Kelamin [cite: 38]
        if (!gender) {
            $('#errorJkPlace').html('<span class="error-custom">Jenis kelamin wajib dipilih.</span>'); // [cite: 40, 52]
            isValid = false;
        }

        // F. Validasi Program Studi [cite: 41]
        if (prodi === '') {
            $('#prodi').after('<span class="error-custom">Program studi wajib dipilih.</span>'); // [cite: 42, 52]
            isValid = false;
        }

        // G. Validasi Alamat [cite: 43]
        if (alamat === '') {
            $('#alamat').after('<span class="error-custom">Alamat tidak boleh kosong.</span>'); // [cite: 52]
            isValid = false;
        } else if (alamat.length < 10) {
            $('#alamat').after('<span class="error-custom">Alamat minimal berisi 10 karakter.</span>'); // [cite: 44, 52]
            isValid = false;
        }

        // H. Validasi Unggah Pas Foto [cite: 45]
        if (!fotoInput && base64FotoData === "") {
            $('#errorFotoPlace').html('<span class="error-custom">Pas foto wajib diunggah.</span>'); // [cite: 46, 52]
            isValid = false;
        }

        // ===================================================================
        // 7 & 9. MANIPULASI DOM & TRANSISI MENUJU CARD RINGKASAN [cite: 65, 66, 74]
        // ===================================================================
        if (isValid) {
            // Memasukkan teks inputan form ke elemen penampung Kartu Bukti secara tepat [cite: 66]
            $('#resNim').text(nim);
            $('#resNama').text(nama);
            $('#resEmail').text(email);
            $('#resNohp').text(nohp);
            // Menampilkan string text jenis kelamin
            $('#resJk').text(gender);
            $('#resProdi').text(prodi);
            $('#resAlamat').text(alamat);
            $('#imgResult').attr('src', base64FotoData); // Tampilkan pas foto mahasiswa di kartu ringkasan

            // Efek Animasi transisi kombinasi slideUp() dan slideDown() [cite: 78, 79]
            $('#formDaftar').slideUp(500, function() { // Sembunyikan form [cite: 68, 79]
                $('#judul').hide(); // Menyembunyikan tajuk judul utama biar card rapi
                $('#cardRingkasan').slideDown(500); // Tampilkan kartu bukti ringkasan data [cite: 69, 78]
            });
        }
    });

    // ===================================================================
    // 8. TOMBOL EDIT DATA (MENGEMBALIKAN DATA UTUH KE FORM TANPA RESET) [cite: 70]
    // ===================================================================
    $('#btnEdit').on('click', function() {
        $('#cardRingkasan').slideUp(500, function() { // [cite: 79]
            $('#judul').show();
            $('#formDaftar').slideDown(500); // Form kembali dibuka dengan data utuh tersimpan [cite: 72, 73, 78]
        });
    });

    // ===================================================================
    // 10. TOMBOL RESET / CLEAR DATA (MEMBERSIHKAN FORM SEUTUHNYA) 
    // ===================================================================
    $('#btnReset').on('click', function() {
        // Mengosongkan isian form element bawaan HTML
        $('#formDaftar')[0].reset();
        
        // Bersihkan sisa-sisa visual peringatan error maupun penampung data foto
        $('.error-custom').remove();
        $('#info').text('');
        base64FotoData = "";
        
        // Kembalikan kotak preview ke tampilan semula (Sembunyikan imgPreview, Munculkan ikon 📷)
        $('#imgPreview').hide().attr('src', '');
        $('#placeholderPreview').show();
    });

    // Aksi tambahan: Tombol fungsi cetak kartu mahasiswa
    $('#btnCetak').on('click', function() {
        window.print();
    });
});