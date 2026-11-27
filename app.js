const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

// ==========================================
// 1. ADMIN UCHUN MAXSUS ID VA PROFIL
// ==========================================
const user = tg.initDataUnsafe?.user;

// SIZNING TELEGRAM USERNAME'INGIZ (Faqat kichik harflar, @ belgisisiz)
const ADMIN_USERNAME = "yusuf_1601"; 

function getUserUniqueId() {
    if (user && user.username) {
        // Agar sizning username'ingiz ADMIN_USERNAME'ga teng bo'lsa
        if (user.username.toLowerCase() === ADMIN_USERNAME.toLowerCase()) {
            return "77777777";
        }
    }
    
    // Agar Telegram ID mavjud bo'lsa (boshqa foydalanuvchilar uchun)
    if (user && user.id) {
        let tgIdStr = user.id.toString();
        // Har bir odamning Telegram ID'sidan 8 xonali noyob ID yasaymiz
        return tgIdStr.padStart(8, '9').slice(-8);
    } 
    // Agar brauzerda test qilinayotgan bo'lsa (xotiradan o'qiydi)
    else {
        let localId = localStorage.getItem('fc_static_id');
        if (!localId) {
            localId = Math.floor(10000000 + Math.random() * 90000000).toString();
            localStorage.setItem('fc_static_id', localId);
        }
        return localId;
    }
}

// ID ni ekranga chiqarish
const userUniqueId = getUserUniqueId();
document.getElementById('my-unique-id').innerText = userUniqueId;

// Profil ma'lumotlarini chiqarish
if (user) {
    document.getElementById('profile-name').innerText = user.first_name;
    document.getElementById('profile-avatar').innerText = user.first_name.charAt(0).toUpperCase();
}

// ==========================================
// QOLGAN KODLAR O'ZGARISHISZ DAVOM ETADI
// ==========================================
let savedAccounts = JSON.parse(localStorage.getItem('fc_accounts'));

if (!savedAccounts || savedAccounts.length === 0) {
    savedAccounts = [
        { id: 1, title: "EA SPORTS FC 24 (PS5)", desc: "Div 1, 1.5M coin, Mbappe va Messi bor.", price: "150,000 so'm", image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop" },
        { id: 2, title: "FC Mobile 110 OVR", desc: "5000 gem, noyob o'yinchilar.", price: "80,000 so'm", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=600&auto=format&fit=crop" }
    ];
    localStorage.setItem('fc_accounts', JSON.stringify(savedAccounts));
}

let currentImageBase64 = null;

function renderAccounts(accountsToRender) {
    const catalog = document.getElementById('catalog');
    catalog.innerHTML = "";
    
    if (accountsToRender.length === 0) {
        catalog.innerHTML = '<p style="text-align:center; color:gray;">Hech narsa topilmadi.</p>';
        return;
    }

    accountsToRender.forEach(acc => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${acc.image}" alt="${acc.title}">
            <h3>${acc.title}</h3>
            <p>${acc.desc}</p>
            <span class="price">${acc.price}</span>
            <button class="glow-btn" onclick="buyAccount(${acc.id})">Sotib olish</button>
        `;
        catalog.appendChild(card);
    });
}

renderAccounts(savedAccounts);

document.querySelector('.search-input').addEventListener('input', (e) => {
    const searchText = e.target.value.toLowerCase();
    const filtered = savedAccounts.filter(acc => 
        acc.title.toLowerCase().includes(searchText) || 
        acc.desc.toLowerCase().includes(searchText)
    );
    renderAccounts(filtered);
});

function previewImage(event) {
    const input = event.target;
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('upload-placeholder').style.display = 'none';
            const img = document.getElementById('preview-img');
            img.src = e.target.result;
            img.style.display = 'block';
            currentImageBase64 = e.target.result;
        }
        reader.readAsDataURL(input.files[0]);
    }
}

function addNewAccount() {
    const title = document.getElementById('input-title').value;
    const price = document.getElementById('input-price').value;
    const desc = document.getElementById('input-desc').value;

    if (!title || !price || !desc) {
        alert("Iltimos, barcha maydonlarni to'ldiring!");
        return;
    }

    const newAccount = {
        id: Date.now(),
        title: title,
        desc: desc,
        price: price + " so'm",
        image: currentImageBase64 || "https://via.placeholder.com/300x150/1c202b/ffffff?text=Rasm+Yo'q"
    };

    savedAccounts.unshift(newAccount);
    localStorage.setItem('fc_accounts', JSON.stringify(savedAccounts));

    document.getElementById('input-title').value = '';
    document.getElementById('input-price').value = '';
    document.getElementById('input-desc').value = '';
    document.getElementById('upload-placeholder').style.display = 'block';
    document.getElementById('preview-img').style.display = 'none';
    currentImageBase64 = null;

    renderAccounts(savedAccounts);
    switchTab('accounts', document.querySelector('.tab-item'));
    
    alert("✅ Akkaunt muvaffaqiyatli qo'shildi!");
}

function buyAccount(id) {
    if (window.Telegram.WebApp) {
        tg.sendData(JSON.stringify({ action: "buy_account", account_id: id }));
        tg.close();
    }
}

function switchTab(tabId, element) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.tab-item').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`section-${tabId}`).classList.add('active');
    element.classList.add('active');
}

function toggleTheme() {
    const body = document.body;
    const toggle = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    body.classList.toggle('light-mode');
    toggle.classList.toggle('active');
    if (body.classList.contains('light-mode')) {
        icon.innerText = '☀️';
        localStorage.setItem('fc_theme', 'light');
    } else {
        icon.innerText = '🌙';
        localStorage.setItem('fc_theme', 'dark');
    }
}

const savedTheme = localStorage.getItem('fc_theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    document.getElementById('theme-toggle').classList.add('active');
    document.getElementById('theme-icon').innerText = '☀️';
}

const translations = {
    uz: { hero_title: "Premium Akkauntlar", hero_sub: "O'zingizga mosini tanlang", search_placeholder: "🔍 Akkaunt qidirish...", nav_shop: "Bosh sahifa", nav_payment: "Balans", nav_ad: "E'lon", nav_profile: "Profil", lang_title: "TIL", menu_services: "XIZMATLAR", pay_title: "Balansni to'ldirish", pay_sub: "Tez orada ulanadi.", ad_title: "Yangi akkaunt qo'shish", upload_text: "Rasm yuklash", ad_name: "Akkaunt nomi", ad_price: "Narxi", ad_desc: "Tavsif", btn_submit: "Akkauntni qo'shish", srv_discount: "Chegirma kodlar", srv_support: "Qo'llab-quvvatlash", srv_theme: "Tungi rejim", srv_news: "Yangiliklar kanali" },
    ru: { hero_title: "Премиум Аккаунты", hero_sub: "Выберите подходящий", search_placeholder: "🔍 Поиск...", nav_shop: "Главная", nav_payment: "Баланс", nav_ad: "Объявление", nav_profile: "Профиль", lang_title: "ЯЗЫК", menu_services: "СЕРВИСЫ", pay_title: "Пополнение", pay_sub: "Скоро...", ad_title: "Добавить аккаунт", upload_text: "Загрузить фото", ad_name: "Название", ad_price: "Цена", ad_desc: "Описание", btn_submit: "Добавить", srv_discount: "Скидочные коды", srv_support: "Поддержка", srv_theme: "Тёмная тема", srv_news: "Новостной канал" },
    en: { hero_title: "Premium Accounts", hero_sub: "Choose the best", search_placeholder: "🔍 Search...", nav_shop: "Home", nav_payment: "Balance", nav_ad: "Sell", nav_profile: "Profile", lang_title: "LANGUAGE", menu_services: "SERVICES", pay_title: "Top up", pay_sub: "Coming soon...", ad_title: "Add new account", upload_text: "Upload image", ad_name: "Name", ad_price: "Price", ad_desc: "Description", btn_submit: "Add Account", srv_discount: "Discount codes", srv_support: "Support", srv_theme: "Dark mode", srv_news: "News channel" }
};

function changeLang(lang) {
    localStorage.setItem('fc_lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(translations[lang][key]) el.innerText = translations[lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if(translations[lang][key]) el.placeholder = translations[lang][key];
    });
    document.querySelectorAll('.lang-btn, .lang-tab').forEach(btn => {
        btn.classList.remove('active');
        const txt = btn.innerText.toLowerCase();
        if ((lang === 'uz' && (txt === 'uz' || txt === "o'zbekcha")) || (lang === 'ru' && (txt === 'ru' || txt === 'русский')) || (lang === 'en' && (txt === 'en' || txt === 'english'))) {
            btn.classList.add('active');
        }
    });
}
changeLang(localStorage.getItem('fc_lang') || 'uz');

function openLink(url) {
    if (window.Telegram.WebApp) {
        tg.openTelegramLink(url);
    } else {
        window.open(url, '_blank');
    }
}

document.getElementById('btn-support').addEventListener('click', function() {
    openLink("https://t.me/Yusuf_1601");
});

document.getElementById('btn-news').addEventListener('click', function() {
    openLink("https://t.me/fcstoreuz");
});

// ==========================================
// 6. BALANS VA TO'LOV TIZIMI
// ==========================================

// Foydalanuvchi balansini yuklash (Hozircha 0 dan boshlanadi)
let userBalance = parseInt(localStorage.getItem('fc_balance')) || 0;
document.getElementById('user-balance').innerText = userBalance.toLocaleString() + " so'm";

// Karta raqamini nusxalash
function copyCard() {
    const cardNum = "4916 9903 6527 5491"; // <-- BU YERGA O'ZINGIZNING KARTA RAQAMINGIZNI YOZING!
    navigator.clipboard.writeText(cardNum);
    tg.showAlert("Karta raqami nusxalandi!");
}

// Bot serveringiz HTTPS manzili (pastda qanday olishni yozdim)
const API_URL = "https://toys-substances-capability-drawn.trycloudflare.com";

let receiptFile = null;

function previewReceipt(event) {
    const input = event.target;
    if (input.files && input.files[0]) {
        receiptFile = input.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('receipt-placeholder').style.display = 'none';
            const img = document.getElementById('receipt-preview');
            img.src = e.target.result;
            img.style.display = 'block';
        }
        reader.readAsDataURL(receiptFile);
    }
}

async function submitTopup() {
    const amount = document.getElementById('topup-amount').value;
    const btn = document.getElementById('topup-btn');

    if (!amount || amount < 1000) {
        tg.showAlert("Iltimos, kamida 1000 so'm kiriting!");
        return;
    }
    if (!receiptFile) {
        tg.showAlert("Iltimos, to'lov chekini yuklang!");
        return;
    }

    const fd = new FormData();
    fd.append('amount', amount);
    fd.append('user_id', userUniqueId);
    fd.append('init_data', tg.initData);   // xavfsizlik uchun tekshiriladi
    fd.append('receipt', receiptFile);

    btn.disabled = true;
    btn.innerText = "Yuborilmoqda...";

    try {
        const res = await fetch(API_URL + '/topup', { method: 'POST', body: fd });
        if (!res.ok) throw new Error("Server xatosi");

        tg.showAlert("✅ So'rovingiz adminga yuborildi! Tasdiqlashni kuting.");

        // Formani tozalash
        document.getElementById('topup-amount').value = '';
        document.getElementById('receipt-placeholder').style.display = 'block';
        document.getElementById('receipt-preview').style.display = 'none';
        receiptFile = null;
    } catch (e) {
        tg.showAlert("❌ Xatolik yuz berdi, qaytadan urinib ko'ring.");
    } finally {
        btn.disabled = false;
        btn.innerText = "To'lovni yuborish";
    }
}