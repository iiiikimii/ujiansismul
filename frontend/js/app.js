// Otomatis mengarah ke http://localhost:3000 walaupun dibuka lewat Live Server
const API_ORIGIN = window.location.port === '3000' ? '' : 'http://localhost:3000';

let allMedia = [];
let activeKategori = 'semua';
let previewObjectUrl = null;

const INFO_FORMAT = {
    animasi: {
        accept: '.gif,.webp,.mp4,.webm',
        hint: 'Format Animasi: .gif, .webp, .mp4, .webm (maks. 200 MB)'
    },
    video: {
        accept: '.mp4,.webm,.ogg,.mov,.mkv',
        hint: 'Format Video: .mp4, .webm, .ogg, .mov, .mkv (maks. 200 MB)'
    },
    audio: {
        accept: '.mp3,.wav,.ogg,.m4a,.aac,.flac',
        hint: 'Format Audio: .mp3, .wav, .ogg, .m4a, .aac, .flac (maks. 200 MB)'
    },
    foto: {
        accept: '.jpg,.jpeg,.png,.webp,.svg',
        hint: 'Format Foto: .jpg, .jpeg, .png, .webp, .svg (maks. 200 MB)'
    }
};

// Mengambil elemen-elemen HTML berdasarkan ID
const mediaGrid = document.getElementById('mediaGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const filterTabs = document.getElementById('filterTabs');

const formModal = document.getElementById('formModal');
const formModalTitle = document.getElementById('formModalTitle');
const mediaForm = document.getElementById('mediaForm');
const mediaIdInput = document.getElementById('mediaId');
const judulInput = document.getElementById('judul');
const kategoriInput = document.getElementById('kategori');
const pembuatInput = document.getElementById('pembuat');
const deskripsiInput = document.getElementById('deskripsi');
const fileInput = document.getElementById('file_media');
const fileLabel = document.getElementById('fileLabel');
const formatHint = document.getElementById('formatHint');
const uploadPreviewBox = document.getElementById('uploadPreviewBox');
const btnSimpan = document.getElementById('btnSimpan');

const playerModal = document.getElementById('playerModal');
const playerTitle = document.getElementById('playerTitle');
const playerStage = document.getElementById('playerStage');
const playerMeta = document.getElementById('playerMeta');

// Mengamankan teks judul/deskripsi agar tidak merusak tag HTML
function escapeHtml(teks) {
    return String(teks || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Mengubah angka byte menjadi KB atau MB yang mudah dibaca
function formatUkuran(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

// Mengecek apakah file merupakan format video (.mp4/.webm/dll)
function apakahFileVideo(filePath, tipeMime) {
    if (tipeMime && tipeMime.startsWith('video/')) return true;
    return /\.(mp4|webm|ogg|mov|mkv)$/i.test(filePath || '');
}

// Membuat tampilan gambar/video/audio kecil pada kartu galeri
function buatThumbnailKartu(item) {
    const src = `${API_ORIGIN}${encodeURI(item.file_path)}`;

    if (item.kategori === 'animasi') {
        if (apakahFileVideo(item.file_path, item.tipe_mime)) {
            return `
        <video src="${src}" autoplay loop muted playsinline></video>
        <span class="play-hint">Animasi Loop</span>
      `;
        }
        return `
      <img src="${src}" alt="${escapeHtml(item.judul)}" loading="lazy" />
      <span class="play-hint">Animasi</span>
    `;
    }

    if (item.kategori === 'video') {
        return `
      <video src="${src}#t=0.5" preload="metadata" muted></video>
      <span class="play-hint">&#9654; Putar Video</span>
    `;
    }

    if (item.kategori === 'audio') {
        return `
      <div class="audio-thumb">
        <div class="audio-icon">&#127925;</div>
        <audio controls preload="none" src="${src}" onclick="event.stopPropagation()"></audio>
      </div>
    `;
    }

    return `
    <img src="${src}" alt="${escapeHtml(item.judul)}" loading="lazy" />
    <span class="play-hint">Perbesar Foto</span>
  `;
}

// Meminta data karya ke backend (GET /api/media)
async function muatDataMedia() {
    try {
        const res = await fetch(`${API_ORIGIN}/api/media`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Gagal memuat data');

        allMedia = data;
        perbaruiStatistik();
        renderGaleri();
    } catch (err) {
        alert('Pastikan server backend sudah menyala (npm run dev). Detail: ' + err.message);
    }
}

function perbaruiStatistik() {
    document.getElementById('statTotal').textContent = allMedia.length;
    document.getElementById('statAnimasi').textContent = allMedia.filter(m => m.kategori === 'animasi').length;
    document.getElementById('statVideo').textContent = allMedia.filter(m => m.kategori === 'video').length;
    document.getElementById('statAudio').textContent = allMedia.filter(m => m.kategori === 'audio').length;
    document.getElementById('statFoto').textContent = allMedia.filter(m => m.kategori === 'foto').length;
}

function renderGaleri() {
    const keyword = searchInput.value.trim().toLowerCase();

    const terfilter = allMedia.filter((item) => {
        const cocokKategori = activeKategori === 'semua' || item.kategori === activeKategori;
        const cocokKeyword =
            !keyword ||
            item.judul.toLowerCase().includes(keyword) ||
            item.pembuat.toLowerCase().includes(keyword) ||
            (item.deskripsi || '').toLowerCase().includes(keyword);
        return cocokKategori && cocokKeyword;
    });

    if (terfilter.length === 0) {
        mediaGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    mediaGrid.innerHTML = terfilter
        .map(
            (item) => `
      <article class="media-card">
        <div class="media-thumb" onclick="bukaPlayer(${item.id})">
          <span class="badge-kat kat-${item.kategori}">${item.kategori}</span>
          ${buatThumbnailKartu(item)}
        </div>
        <div class="media-body">
          <h3 class="media-title" onclick="bukaPlayer(${item.id})">${escapeHtml(item.judul)}</h3>
          <p class="media-creator">Oleh: <strong>${escapeHtml(item.pembuat)}</strong></p>
          <p class="media-desc">${escapeHtml(item.deskripsi || 'Tidak ada deskripsi tambahan.')}</p>
          <div class="media-footer">
            <span class="file-size">${formatUkuran(item.ukuran_file)}</span>
            <div class="card-actions">
              <button class="btn btn-secondary btn-sm" onclick="bukaModalEdit(${item.id})">Edit</button>
              <button class="btn btn-danger btn-sm" onclick="hapusKarya(${item.id})">Hapus</button>
            </div>
          </div>
        </div>
      </article>
    `
        )
        .join('');
}

function sinkronkanInputFormat() {
    const info = INFO_FORMAT[kategoriInput.value];
    fileInput.accept = info.accept;
    formatHint.textContent = info.hint;
}

function bersihkanLivePreview() {
    if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
        previewObjectUrl = null;
    }
    uploadPreviewBox.innerHTML = '';
    uploadPreviewBox.classList.add('hidden');
}

// Menampilkan preview file begitu dipilih dari laptop (sebelum tombol Simpan diklik)
fileInput.addEventListener('change', () => {
    bersihkanLivePreview();
    const file = fileInput.files[0];
    if (!file) return;

    previewObjectUrl = URL.createObjectURL(file);
    uploadPreviewBox.classList.remove('hidden');

    if (file.type.startsWith('video/')) {
        uploadPreviewBox.innerHTML = `<video src="${previewObjectUrl}" controls muted autoplay loop></video>`;
    } else if (file.type.startsWith('audio/')) {
        uploadPreviewBox.innerHTML = `<audio src="${previewObjectUrl}" controls></audio>`;
    } else if (file.type.startsWith('image/')) {
        uploadPreviewBox.innerHTML = `<img src="${previewObjectUrl}" alt="Preview" />`;
    } else {
        uploadPreviewBox.textContent = `File dipilih: ${file.name} (${formatUkuran(file.size)})`;
    }
});

kategoriInput.addEventListener('change', sinkronkanInputFormat);

// Ketika tombol "+ Upload Karya Baru" diklik
document.getElementById('btnTambah').addEventListener('click', () => {
    mediaForm.reset();
    mediaIdInput.value = '';
    formModalTitle.textContent = 'Upload Karya Baru';
    fileLabel.textContent = 'File Multimedia *';
    fileInput.required = true;
    sinkronkanInputFormat();
    bersihkanLivePreview();
    formModal.classList.remove('hidden');
});

// Ketika tombol "Edit" pada salah satu kartu diklik
window.bukaModalEdit = function (id) {
    const item = allMedia.find((m) => m.id === id);
    if (!item) return;

    mediaForm.reset();
    bersihkanLivePreview();

    mediaIdInput.value = item.id;
    judulInput.value = item.judul;
    kategoriInput.value = item.kategori;
    pembuatInput.value = item.pembuat;
    deskripsiInput.value = item.deskripsi || '';

    formModalTitle.textContent = 'Edit Data Karya';
    fileLabel.textContent = 'Ganti File Multimedia (Kosongkan jika tidak ingin mengganti file)';
    fileInput.required = false;
    sinkronkanInputFormat();

    formModal.classList.remove('hidden');
};

function tutupModalForm() {
    bersihkanLivePreview();
    formModal.classList.add('hidden');
}

document.getElementById('btnCloseForm').addEventListener('click', tutupModalForm);
document.getElementById('btnBatalForm').addEventListener('click', tutupModalForm);

// Mengirim data form ke Backend saat tombol "Simpan Karya" diklik
mediaForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = mediaIdInput.value;
    const isEdit = Boolean(id);

    const formData = new FormData();
    formData.append('judul', judulInput.value);
    formData.append('kategori', kategoriInput.value);
    formData.append('pembuat', pembuatInput.value);
    formData.append('deskripsi', deskripsiInput.value);

    if (fileInput.files[0]) {
        formData.append('file_media', fileInput.files[0]);
    }

    btnSimpan.disabled = true;
    btnSimpan.textContent = 'Menyimpan...';

    try {
        const url = isEdit ? `${API_ORIGIN}/api/media/${id}` : `${API_ORIGIN}/api/media`;
        const method = isEdit ? 'PUT' : 'POST';

        const res = await fetch(url, { method, body: formData });
        const hasil = await res.json();

        if (!res.ok) throw new Error(hasil.error || 'Terjadi kesalahan saat menyimpan');

        tutupModalForm();
        await muatDataMedia();
    } catch (err) {
        alert(err.message);
    } finally {
        btnSimpan.disabled = false;
        btnSimpan.textContent = 'Simpan Karya';
    }
});
```

#### Bagian D — Hapus Karya (DELETE), Popup Media Player, & Filter Tab
Lanjut ketik bagian terakhir ini di bawah Bagian C, lalu tekan **`Ctrl` + `S`**:

```javascript
// Menghapus karya saat tombol "Hapus" diklik
window.hapusKarya = async function (id) {
    const item = allMedia.find((m) => m.id === id);
    if (!item) return;

    const yakin = confirm(`Yakin ingin menghapus karya "${item.judul}" beserta file aslinya?`);
    if (!yakin) return;

    try {
        const res = await fetch(`${API_ORIGIN}/api/media/${id}`, { method: 'DELETE' });
        const hasil = await res.json();
        if (!res.ok) throw new Error(hasil.error || 'Gagal menghapus data');

        await muatDataMedia();
    } catch (err) {
        alert(err.message);
    }
};

// Membuka popup pemutar ukuran besar saat kartu diklik
window.bukaPlayer = function (id) {
    const item = allMedia.find((m) => m.id === id);
    if (!item) return;

    const src = `${API_ORIGIN}${encodeURI(item.file_path)}`;
    playerTitle.textContent = item.judul;

    if (item.kategori === 'video' || (item.kategori === 'animasi' && apakahFileVideo(item.file_path, item.tipe_mime))) {
        const loopAttr = item.kategori === 'animasi' ? 'loop' : '';
        playerStage.innerHTML = `<video src="${src}" controls autoplay ${loopAttr}></video>`;
    } else if (item.kategori === 'audio') {
        playerStage.innerHTML = `<audio src="${src}" controls autoplay></audio>`;
    } else {
        playerStage.innerHTML = `<img src="${src}" alt="${escapeHtml(item.judul)}" />`;
    }

    const tanggal = new Date(item.created_at).toLocaleString('id-ID');
    playerMeta.innerHTML = `
    <p><strong>Kategori:</strong> ${item.kategori.toUpperCase()} &nbsp;|&nbsp; <strong>Pembuat:</strong> ${escapeHtml(item.pembuat)}</p>
    <p><strong>Nama File Asli:</strong> ${escapeHtml(item.nama_file_asli)} (${formatUkuran(item.ukuran_file)} - ${escapeHtml(item.tipe_mime)})</p>
    <p><strong>Waktu Upload:</strong> ${tanggal}</p>
    <p style="margin-top:0.5rem;"><strong>Deskripsi:</strong><br/>${escapeHtml(item.deskripsi || '-')}</p>
  `;

    playerModal.classList.remove('hidden');
};

function tutupModalPlayer() {
    playerStage.innerHTML = '';
    playerModal.classList.add('hidden');
}

document.getElementById('btnClosePlayer').addEventListener('click', tutupModalPlayer);

// Mengaktifkan tab filter Semua / Animasi / Video / Audio / Foto
filterTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn) return;

    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    btn.classList.add('active');
    activeKategori = btn.dataset.kategori;
    renderGaleri();
});

searchInput.addEventListener('input', renderGaleri);

// Langsung ambil data saat halaman pertama kali dibuka
muatDataMedia();
