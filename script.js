document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const bookingForm = document.getElementById("bookingForm");
  const yearEl = document.getElementById("year");

  // Tahun otomatis di footer
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Toggle menu mobile
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Tutup menu saat link diklik
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Efek bayangan navbar saat scroll & highlight link aktif
  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 12);
    }

    let currentSectionId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 110;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentSectionId}`);
    });
  });

  // Validasi form & kirim pesan ke WhatsApp
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const namaInput = document.getElementById("nama");
      const teleponInput = document.getElementById("telepon");
      const layananInput = document.getElementById("layananPilih");
      const catatanInput = document.getElementById("catatan");

      const namaError = document.getElementById("namaError");
      const teleponError = document.getElementById("teleponError");
      const layananError = document.getElementById("layananError");
      const catatanError = document.getElementById("catatanError");
      const feedbackEl = document.getElementById("formFeedback");

      // Reset pesan error
      namaError.textContent = "";
      teleponError.textContent = "";
      layananError.textContent = "";
      catatanError.textContent = "";
      feedbackEl.textContent = "";

      const nama = namaInput.value.trim();
      const telepon = teleponInput.value.trim();
      const layanan = layananInput.value.trim();
      const catatan = catatanInput.value.trim();

      let isValid = true;

      if (nama.length < 2) {
        namaError.textContent = "Mohon masukkan nama lengkap Anda.";
        isValid = false;
      }

      const cleanPhone = telepon.replace(/[^0-9]/g, "");
      if (cleanPhone.length < 9) {
        teleponError.textContent = "Mohon masukkan nomor WhatsApp yang valid.";
        isValid = false;
      }

      if (!layanan) {
        layananError.textContent = "Silakan pilih jenis layanan.";
        isValid = false;
      }

      if (catatan.length < 5) {
        catatanError.textContent = "Mohon tuliskan keluhan atau alamat singkat.";
        isValid = false;
      }

      if (!isValid) return;

      // Ganti nomor WhatsApp tujuan di bawah ini sesuai nomor resmi Fawaz Teknik
      const waNumber = "6281234567890";
      const message = [
        "Halo Fawaz Teknik, saya ingin mengajukan permintaan layanan:",
        `• Nama: ${nama}`,
        `• No. WA: ${telepon}`,
        `• Layanan: ${layanan}`,
        `• Detail/Alamat: ${catatan}`,
      ].join("\n");

      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
      feedbackEl.textContent = "Data valid! Mengarahkan ke WhatsApp...";

      window.open(waUrl, "_blank", "noopener,noreferrer");
      bookingForm.reset();
    });
  }
});
