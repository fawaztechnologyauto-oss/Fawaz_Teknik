document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryCards = document.querySelectorAll(".gallery-card");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");
  const bookingForm = document.getElementById("bookingForm");
  const yearEl = document.getElementById("year");

  // Tahun otomatis di footer
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Toggle menu mobile
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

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
        currentSectionId = section.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentSectionId}`);
    });
  });

  // Filter kategori galeri
  if (filterButtons.length > 0 && galleryCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedFilter = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        galleryCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const shouldShow = selectedFilter === "all" || category === selectedFilter;
          card.classList.toggle("hidden", !shouldShow);
        });
      });
    });
  }

  // Lightbox pratinjau gambar galeri
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  if (lightbox && lightboxImg && lightboxTitle && lightboxDesc) {
    galleryCards.forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        const title = card.querySelector("h3");
        const desc = card.querySelector(".gallery-caption p");
        if (!img) return;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = title ? title.textContent : "";
        lightboxDesc.textContent = desc ? desc.textContent : "";

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  // Validasi form & kirim permintaan ke WhatsApp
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
        layananError.textContent = "Silakan pilih jenis produk atau layanan.";
        isValid = false;
      }

      if (catatan.length < 5) {
        catatanError.textContent = "Mohon tuliskan perkiraan ukuran, model, atau lokasi.";
        isValid = false;
      }

      if (!isValid) return;

      // Ganti nomor WhatsApp tujuan di bawah ini sesuai nomor resmi Fawaz Teknik
      const waNumber = "6289609065085";
      const message = [
        "Halo Fawaz Teknik, saya ingin menanyakan penawaran/pemasangan:",
        `• Nama: ${nama}`,
        `• No. WA: ${telepon}`,
        `• Produk/Layanan: ${layanan}`,
        `• Detail/Ukuran/Lokasi: ${catatan}`,
      ].join("\n");

      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
      feedbackEl.textContent = "Data valid! Mengarahkan ke WhatsApp...";

      window.open(waUrl, "_blank", "noopener,noreferrer");
      bookingForm.reset();
    });
  }
});
