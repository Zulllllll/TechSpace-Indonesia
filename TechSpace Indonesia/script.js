const defaultArticles = [
    {
        id: 1,
        title: "Mengenal Artificial Intelligence",
        category: "AI",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
        description: "Artificial Intelligence atau kecerdasan buatan merupakan teknologi yang memungkinkan komputer melakukan tugas yang biasanya membutuhkan kecerdasan manusia. Contohnya adalah mengenali gambar, memahami bahasa, menganalisis data, dan membantu pekerjaan manusia."
    },
    {
        id: 2,
        title: "Perkembangan Komputer Modern",
        category: "Komputer",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        description: "Komputer modern mengalami perkembangan pesat dari segi kecepatan, kapasitas penyimpanan, dan kemampuan pemrosesan. Teknologi komputer kini digunakan dalam pendidikan, bisnis, penelitian, hingga industri."
    },
    {
        id: 3,
        title: "Teknologi Smartphone Masa Kini",
        category: "Gadget",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
        description: "Smartphone menjadi salah satu perangkat teknologi yang sangat penting. Perkembangannya menghadirkan kamera berkualitas tinggi, konektivitas cepat, sistem keamanan biometrik, dan berbagai aplikasi digital."
    },
    {
        id: 4,
        title: "Mengenal Web Development",
        category: "Pemrograman",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        description: "Web development adalah proses membangun dan mengembangkan website. HTML digunakan untuk struktur, CSS untuk tampilan, dan JavaScript untuk menambahkan interaksi pada halaman website."
    },
    {
        id: 5,
        title: "Pentingnya Cyber Security",
        category: "Keamanan",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
        description: "Cyber security merupakan upaya melindungi sistem, jaringan, dan data dari serangan digital. Penggunaan kata sandi kuat, autentikasi dua faktor, serta kewaspadaan terhadap phishing merupakan langkah penting."
    },
    {
        id: 6,
        title: "Cloud Computing dalam Kehidupan",
        category: "Komputer",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
        description: "Cloud computing memungkinkan pengguna menyimpan dan mengakses data melalui internet. Teknologi ini membantu perusahaan dan individu menggunakan sumber daya komputasi secara lebih fleksibel."
    },
    {
        id: 7,
        title: "Machine Learning dan Manfaatnya",
        category: "AI",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
        description: "Machine learning merupakan bagian dari AI yang memungkinkan sistem belajar dari data. Teknologi ini digunakan dalam rekomendasi produk, deteksi penipuan, dan analisis informasi."
    },
    {
        id: 8,
        title: "Bahasa Pemrograman untuk Pemula",
        category: "Pemrograman",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
        description: "Bahasa pemrograman digunakan untuk memberikan instruksi kepada komputer. Beberapa bahasa yang populer antara lain Python, Java, JavaScript, PHP, dan C++."
    }
];

let articles = JSON.parse(localStorage.getItem("techArticles")) || defaultArticles;
let bookmarks = JSON.parse(localStorage.getItem("techBookmarks")) || [];
let activeCategory = "Semua";

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// SIMPAN DATA
function saveData() {
    localStorage.setItem("techArticles", JSON.stringify(articles));
    localStorage.setItem("techBookmarks", JSON.stringify(bookmarks));
}

// RENDER ARTIKEL
function renderArticles() {
    const keyword = document.getElementById("search").value.toLowerCase();

    const filtered = articles.filter(article => {
        const matchSearch =
            article.title.toLowerCase().includes(keyword) ||
            article.description.toLowerCase().includes(keyword);

        const matchCategory =
            activeCategory === "Semua" ||
            article.category === activeCategory;

        return matchSearch && matchCategory;
    });

    const list = document.getElementById("articleList");
    list.innerHTML = "";

    if (filtered.length === 0) {
        list.innerHTML = '<div class="empty">Artikel tidak ditemukan.</div>';
        return;
    }

    filtered.forEach(article => {
        const saved = bookmarks.includes(article.id);

        list.innerHTML += `
            <div class="article-card">
                <img src="${escapeHTML(article.image)}"
                alt="${escapeHTML(article.title)}"
                onerror="this.src='https://placehold.co/600x400?text=Gambar+Tidak+Tersedia'">

                <div class="article-content">
                    <span class="tag">${escapeHTML(article.category)}</span>
                    <h3>${escapeHTML(article.title)}</h3>

                    <p>${escapeHTML(article.description.substring(0,100))}...</p>

                    <div class="article-actions">
                        <button class="read-btn" onclick="showDetail(${article.id})">
                            Baca Artikel
                        </button>

                        <button class="save-btn" onclick="toggleBookmark(${article.id})">
                            ${saved ? "★" : "☆"}
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// FILTER KATEGORI
function filterData(category, button) {
    activeCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    renderArticles();
}

// DETAIL ARTIKEL
function showDetail(id) {
    const article = articles.find(item => item.id === id);

    if (!article) return;

    document.getElementById("modalContent").innerHTML = `
        <img src="${escapeHTML(article.image)}" alt="${escapeHTML(article.title)}">

        <span class="tag">${escapeHTML(article.category)}</span>

        <h2 style="margin-top:15px;">
            ${escapeHTML(article.title)}
        </h2>

        <p>${escapeHTML(article.description)}</p>

        <button class="close-btn" onclick="closeModal()">
            Tutup
        </button>
    `;

    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

document.getElementById("modal").addEventListener("click", function(event) {
    if (event.target === this) closeModal();
});

// BOOKMARK
function toggleBookmark(id) {
    if (bookmarks.includes(id)) {
        bookmarks = bookmarks.filter(item => item !== id);
    } else {
        bookmarks.push(id);
    }

    saveData();
    renderArticles();
    renderBookmarks();
}

function renderBookmarks() {
    const list = document.getElementById("bookmarkList");
    list.innerHTML = "";

    const savedArticles = articles.filter(article =>
        bookmarks.includes(article.id)
    );

    if (savedArticles.length === 0) {
        list.innerHTML = '<div class="empty">Belum ada artikel yang disimpan.</div>';
        return;
    }

    savedArticles.forEach(article => {
        list.innerHTML += `
            <div class="article-card">
                <img src="${escapeHTML(article.image)}"
                alt="${escapeHTML(article.title)}"
                onerror="this.src='https://placehold.co/600x400?text=Gambar+Tidak+Tersedia'">

                <div class="article-content">
                    <span class="tag">${escapeHTML(article.category)}</span>
                    <h3>${escapeHTML(article.title)}</h3>

                    <div class="article-actions">
                        <button class="read-btn" onclick="showDetail(${article.id})">
                            Baca Artikel
                        </button>

                        <button class="save-btn" onclick="toggleBookmark(${article.id})">
                            Hapus ★
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// PENCARIAN
document.getElementById("search").addEventListener("input", renderArticles);

// TAMBAH ARTIKEL
document.getElementById("articleForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const newArticle = {
        id: Date.now(),
        title: document.getElementById("title").value.trim(),
        category: document.getElementById("category").value,
        image: document.getElementById("image").value.trim(),
        description: document.getElementById("description").value.trim()
    };

    articles.unshift(newArticle);

    saveData();
    this.reset();

    activeCategory = "Semua";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.querySelector(".filter-btn").classList.add("active");

    renderArticles();

    alert("Artikel berhasil ditambahkan!");

    document.getElementById("artikel").scrollIntoView({
        behavior: "smooth"
    });
});

// DARK MODE
function toggleTheme() {
    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("techTheme", theme);
}

if (localStorage.getItem("techTheme") === "dark") {
    document.body.classList.add("dark");
}

// JALANKAN WEBSITE
renderArticles();
renderBookmarks();
