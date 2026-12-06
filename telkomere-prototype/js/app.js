(function () {
  const STORAGE_KEY = 'telkomere_state_v3';

  const DEFAULT_DATA = {
    currentUserId: null,
    users: [
      {
        id: 'USR-01',
        nama: 'Rafi Pratama',
        email: 'rafi.pratama@student.telkomuniversity.ac.id',
        kataSandi: 'mahasiswa123',
        role: 'mahasiswa'
      },
      {
        id: 'USR-02',
        nama: 'Siti Nurhaliza',
        email: 'siti.nurhaliza@student.telkomuniversity.ac.id',
        kataSandi: 'mahasiswa123',
        role: 'mahasiswa'
      },
      {
        id: 'USR-03',
        nama: 'Dimas Wijaya',
        email: 'dimas.wijaya@student.telkomuniversity.ac.id',
        kataSandi: 'mahasiswa123',
        role: 'mahasiswa'
      },
      {
        id: 'USR-04',
        nama: 'Nadia Kusuma',
        email: 'nadia.kusuma@student.telkomuniversity.ac.id',
        kataSandi: 'mahasiswa123',
        role: 'mahasiswa'
      },
      {
        id: 'ADM-01',
        nama: 'Admin Kemahasiswaan',
        email: 'admin@telkomuniversity.ac.id',
        kataSandi: 'admin123',
        role: 'admin'
      }
    ],
    pengajuan: [
      {
        id: 'PGJ-01',
        userId: 'USR-01',
        namaPemohon: 'Rafi Pratama',
        judul: 'Bantuan Biaya UKT Semester Genap',
        deskripsi: 'Saya mahasiswa S1 Informatika angkatan 2024 yang sedang mengalami kendala ekonomi keluarga akibat orang tua terdampak PHK. Dana dibutuhkan untuk melunasi kekurangan UKT semester genap agar dapat mengikuti perkuliahan dan KRS tepat waktu.',
        nominalDibutuhkan: 4500000,
        gambar: 'assets/kampanye-ukt.svg',
        tanggalPengajuan: '2026-11-16',
        statusPengajuan: 'Disetujui',
        publishedCampaignId: 'KMP-01'
      },
      {
        id: 'PGJ-02',
        userId: 'USR-04',
        namaPemohon: 'Nadia Kusuma',
        judul: 'Bantuan Biaya Kost & Pemulihan Pasca Musibah',
        deskripsi: 'Bantuan darurat untuk mengganti perlengkapan kuliah dan biaya sewa kost sementara bagi mahasiswa yang terdampak banjir di area Bojongsoang.',
        nominalDibutuhkan: 3000000,
        gambar: 'assets/kampanye-darurat.svg',
        tanggalPengajuan: '2026-11-08',
        statusPengajuan: 'Disetujui',
        publishedCampaignId: 'KMP-02'
      },
      {
        id: 'PGJ-03',
        userId: 'USR-01',
        namaPemohon: 'Rafi Pratama',
        judul: 'Bantuan Biaya Modul Praktikum & Komponen IoT',
        deskripsi: 'Membutuhkan dana untuk pembelian sensor mikrokontroler dan modul praktikum mata kuliah Sistem Tertanam semester ini karena keterbatasan biaya hidup bulanan.',
        nominalDibutuhkan: 1200000,
        gambar: 'assets/kampanye-default.svg',
        tanggalPengajuan: '2026-12-03',
        statusPengajuan: 'Menunggu Verifikasi',
        publishedCampaignId: null
      }
    ],
    kampanye: [
      {
        id: 'KMP-01',
        pengajuanId: 'PGJ-01',
        judul: 'Bantuan Biaya UKT Semester Genap',
        ringkasan: 'Membantu pelunasan UKT mahasiswa S1 Informatika agar tetap dapat melanjutkan perkuliahan semester genap.',
        deskripsi: 'Saya mahasiswa S1 Informatika angkatan 2024 yang sedang mengalami kendala ekonomi keluarga akibat orang tua terdampak PHK. Dana dibutuhkan untuk melunasi kekurangan UKT semester genap agar dapat mengikuti perkuliahan dan KRS tepat waktu.',
        namaPemohon: 'Rafi Pratama',
        tanggalPublikasi: '2026-11-18',
        statusKampanye: 'Aktif',
        totalDonasi: 3150000,
        targetDonasi: 4500000,
        gambar: 'assets/kampanye-ukt.svg'
      },
      {
        id: 'KMP-02',
        pengajuanId: 'PGJ-02',
        judul: 'Bantuan Biaya Kost & Pemulihan Pasca Musibah',
        ringkasan: 'Bantuan darurat perlengkapan kuliah dan biaya kost bagi mahasiswa terdampak banjir di Bojongsoang.',
        deskripsi: 'Bantuan darurat untuk mengganti perlengkapan kuliah dan biaya sewa kost sementara bagi mahasiswa yang terdampak banjir di area Bojongsoang.',
        namaPemohon: 'Nadia Kusuma',
        tanggalPublikasi: '2026-11-10',
        statusKampanye: 'Selesai',
        totalDonasi: 3000000,
        targetDonasi: 3000000,
        gambar: 'assets/kampanye-darurat.svg'
      }
    ],
    donasi: [
      {
        id: 'DNS-01',
        kampanyeId: 'KMP-01',
        donaturId: 'USR-02',
        namaDonatur: 'Siti Nurhaliza',
        nominal: 250000,
        tanggalDonasi: '2026-12-05',
        namaBerkas: 'bukti-transfer-mandiri-250rb.png',
        tipeBerkas: 'image/svg+xml',
        buktiDataUrl: 'assets/bukti-contoh.svg',
        statusVerifikasi: 'Menunggu Verifikasi'
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = clone(DEFAULT_DATA);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      return JSON.parse(raw);
    } catch (e) {
      return clone(DEFAULT_DATA);
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('telkomere_state_v2');
      localStorage.removeItem('telkomere_state_v1');
    } catch (e) {
      // ignore
    }
    const seeded = clone(DEFAULT_DATA);
    saveState(seeded);
    return seeded;
  }

  function getCurrentUser() {
    const state = loadState();
    if (!state.currentUserId) return null;
    return state.users.find((u) => u.id === state.currentUserId) || null;
  }

  function loginUser(email, kataSandi) {
    const state = loadState();
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const user = state.users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.kataSandi === kataSandi
    );
    if (!user) return null;
    state.currentUserId = user.id;
    saveState(state);
    return user;
  }

  function loginDemo(role) {
    const state = loadState();
    const user =
      role === 'admin'
        ? state.users.find((u) => u.role === 'admin')
        : state.users.find((u) => u.role === 'mahasiswa');
    if (!user) return null;
    state.currentUserId = user.id;
    saveState(state);
    return user;
  }

  function logoutUser() {
    const state = loadState();
    state.currentUserId = null;
    saveState(state);
  }

  function registerUser({ nama, email, kataSandi }) {
    const state = loadState();
    const cleanEmail = email.trim().toLowerCase();
    const exists = state.users.some((u) => u.email.toLowerCase() === cleanEmail);
    if (exists) {
      return { ok: false, field: 'email', message: 'Email kampus ini sudah terdaftar.' };
    }
    const newUser = {
      id: 'USR-' + String(Date.now()).slice(-6),
      nama: nama.trim(),
      email: cleanEmail,
      kataSandi: kataSandi,
      role: 'mahasiswa'
    };
    state.users.push(newUser);
    saveState(state);
    return { ok: true, user: newUser };
  }

  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function formatTanggal(dateStr) {
    if (!dateStr) return '-';
    const d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function calcProgress(total, target) {
    if (!target || target <= 0) return 0;
    return Math.min(100, Math.round((total / target) * 100));
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getStatusBadgeClass(status) {
    switch (status) {
      case 'Aktif':
      case 'Disetujui':
      case 'Valid':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Menunggu Verifikasi':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Selesai':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Ditolak':
      case 'Tidak Valid':
      case 'Ditutup':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  }

  function getQueryParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
  }

  function setFieldError(inputId, errorId, message) {
    const inputEl = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      if (message) {
        inputEl.classList.add('border-red-500', 'focus:ring-red-500', 'focus:border-red-500');
        inputEl.classList.remove('border-gray-300');
      } else {
        inputEl.classList.remove('border-red-500', 'focus:ring-red-500', 'focus:border-red-500');
        inputEl.classList.add('border-gray-300');
      }
    }
    if (errorEl) {
      if (message) {
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
      } else {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    }
  }

  function showNotification(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'fixed bottom-14 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0';
      document.body.appendChild(container);
    }

    const styles =
      type === 'error'
        ? 'bg-red-50 border-red-200 text-red-800'
        : 'bg-emerald-50 border-emerald-200 text-emerald-800';

    const icon =
      type === 'error'
        ? '<svg class="w-5 h-5 text-red-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
        : '<svg class="w-5 h-5 text-emerald-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';

    const toast = document.createElement('div');
    toast.className = `flex items-start gap-3 p-4 rounded-xl border shadow-lg text-sm font-medium ${styles}`;
    toast.innerHTML = `${icon}<span class="flex-1 leading-snug">${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 4500);
  }

  function renderNavbar(activePage) {
    const header = document.getElementById('app-navbar');
    if (!header) return;

    const user = getCurrentUser();

    const navLinkClass = (page) =>
      activePage === page
        ? 'text-red-700 font-semibold'
        : 'text-gray-600 hover:text-gray-900 font-medium';

    let navLinksHtml = `
      <a href="index.html" class="text-sm transition-colors ${navLinkClass('index')}">Kampanye</a>
    `;

    if (!user) {
      navLinksHtml += `
        <a href="ajukan-bantuan.html" class="text-sm transition-colors ${navLinkClass('ajukan')}">Ajukan Bantuan</a>
      `;
    } else if (user.role === 'mahasiswa') {
      navLinksHtml += `
        <a href="ajukan-bantuan.html" class="text-sm transition-colors ${navLinkClass('ajukan')}">Ajukan Bantuan</a>
        <a href="status-pengajuan.html" class="text-sm transition-colors ${navLinkClass('status')}">Status Pengajuan</a>
      `;
    } else if (user.role === 'admin') {
      navLinksHtml += `
        <a href="admin.html" class="text-sm transition-colors ${navLinkClass('admin')}">Dashboard Admin</a>
      `;
    }

    let authHtml = '';
    if (!user) {
      authHtml = `
        <a href="login.html" class="text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg">Masuk</a>
        <a href="register.html" class="text-sm font-semibold text-white bg-red-700 hover:bg-red-800 px-4 py-2 rounded-lg transition-colors">Daftar</a>
      `;
    } else {
      const roleLabel = user.role === 'admin' ? 'Admin/Verifikator' : 'Mahasiswa';
      authHtml = `
        <div class="flex items-center gap-3">
          <div class="hidden sm:flex flex-col items-end">
            <span class="text-sm font-semibold text-gray-900 leading-tight">${escapeHtml(user.nama)}</span>
            <span class="text-xs text-gray-500">${roleLabel}</span>
          </div>
          <button id="btn-logout" type="button" class="text-sm font-medium text-gray-700 hover:text-red-700 border border-gray-200 hover:border-red-200 px-3 py-1.5 rounded-lg transition-colors">
            Keluar
          </button>
        </div>
      `;
    }

    let mobileLinksHtml = `
      <a href="index.html" class="block py-2 text-sm ${navLinkClass('index')}">Kampanye</a>
    `;
    if (!user) {
      mobileLinksHtml += `
        <a href="ajukan-bantuan.html" class="block py-2 text-sm ${navLinkClass('ajukan')}">Ajukan Bantuan</a>
        <div class="pt-3 mt-2 border-t border-gray-100 flex items-center gap-3">
          <a href="login.html" class="flex-1 text-center text-sm font-medium text-gray-700 border border-gray-300 px-4 py-2 rounded-lg">Masuk</a>
          <a href="register.html" class="flex-1 text-center text-sm font-semibold text-white bg-red-700 px-4 py-2 rounded-lg">Daftar</a>
        </div>
      `;
    } else if (user.role === 'mahasiswa') {
      mobileLinksHtml += `
        <a href="ajukan-bantuan.html" class="block py-2 text-sm ${navLinkClass('ajukan')}">Ajukan Bantuan</a>
        <a href="status-pengajuan.html" class="block py-2 text-sm ${navLinkClass('status')}">Status Pengajuan</a>
        <div class="pt-3 mt-2 border-t border-gray-100 flex items-center justify-between">
          <div>
            <p class="text-sm font-semibold text-gray-900">${escapeHtml(user.nama)}</p>
            <p class="text-xs text-gray-500">Mahasiswa</p>
          </div>
          <button id="btn-logout-mobile" type="button" class="text-sm font-medium text-red-700 border border-red-200 px-3 py-1.5 rounded-lg">Keluar</button>
        </div>
      `;
    } else {
      mobileLinksHtml += `
        <a href="admin.html" class="block py-2 text-sm ${navLinkClass('admin')}">Dashboard Admin</a>
        <div class="pt-3 mt-2 border-t border-gray-100 flex items-center justify-between">
          <div>
            <p class="text-sm font-semibold text-gray-900">${escapeHtml(user.nama)}</p>
            <p class="text-xs text-gray-500">Admin/Verifikator</p>
          </div>
          <button id="btn-logout-mobile" type="button" class="text-sm font-medium text-red-700 border border-red-200 px-3 py-1.5 rounded-lg">Keluar</button>
        </div>
      `;
    }

    header.innerHTML = `
      <nav class="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div class="max-w-5xl mx-auto px-4 sm:px-6">
          <div class="flex items-center justify-between h-16">
            <div class="flex items-center gap-8">
              <a href="index.html" class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm tracking-tight">TM</span>
                <span class="text-lg font-bold text-gray-900 tracking-tight">Telko<span class="text-red-700">Méré</span></span>
              </a>
              <div class="hidden md:flex items-center gap-6">
                ${navLinksHtml}
              </div>
            </div>

            <div class="hidden md:flex items-center gap-2">
              ${authHtml}
            </div>

            <button id="btn-mobile-menu" type="button" aria-label="Buka menu navigasi" class="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>

          <div id="mobile-menu" class="hidden md:hidden pb-4 pt-1 border-t border-gray-100">
            ${mobileLinksHtml}
          </div>
        </div>
      </nav>
    `;

    const mobileBtn = document.getElementById('btn-mobile-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }

    const handleLogout = () => {
      logoutUser();
      window.location.href = 'index.html';
    };

    const btnLogout = document.getElementById('btn-logout');
    const btnLogoutMobile = document.getElementById('btn-logout-mobile');
    if (btnLogout) btnLogout.addEventListener('click', handleLogout);
    if (btnLogoutMobile) btnLogoutMobile.addEventListener('click', handleLogout);

    renderFloatingResetButton();
  }

  function renderFloatingResetButton() {
    if (document.getElementById('btn-floating-reset')) return;

    const btn = document.createElement('button');
    btn.id = 'btn-floating-reset';
    btn.type = 'button';
    btn.textContent = 'Reset Data Simulasi';
    btn.className =
      'fixed bottom-4 right-4 z-30 text-xs font-medium text-gray-500 hover:text-gray-800 bg-white/85 hover:bg-white backdrop-blur-sm border border-gray-200 px-3 py-1.5 rounded-full shadow-sm transition-colors';
    document.body.appendChild(btn);

    btn.addEventListener('click', () => {
      if (window.confirm('Reset seluruh data simulasi ke kondisi awal?')) {
        resetState();
        window.location.reload();
      }
    });
  }

  window.TelkoMere = {
    loadState,
    saveState,
    resetState,
    getCurrentUser,
    loginUser,
    loginDemo,
    logoutUser,
    registerUser,
    formatRupiah,
    formatTanggal,
    getTodayISO,
    calcProgress,
    escapeHtml,
    getStatusBadgeClass,
    getQueryParam,
    setFieldError,
    showNotification,
    renderNavbar
  };
})();
