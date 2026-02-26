// 1. O'zgaruvchilar (Boshlang'ich holat sozlandi)
let tokens = 5000;
let energy = 1000;
let tapPower = 1;
let totalClicks = 0;

// Autoclicker boshidanoq 1-daraja
let acLevel = 1; 
let acHourlyBonus = 1000; // Soatiga 1000 token
let acPrice = 5000;

const coinBtn = document.getElementById('coin-btn');
const balanceEl = document.getElementById('balance');
const energyBar = document.getElementById('energy-bar');
const energyText = document.getElementById('energy-text');

const IMG_NORMAL = 'pngtree-cartoon-angry-donkey-vector-png-image_21444125-removebg-preview.png';
const IMG_ACTIVE = '12924125-removebg-preview.png';

// 2. RASM ALMASHISH FUNKSIYALARI
function handleStart() {
    coinBtn.src = IMG_ACTIVE;
    coinBtn.style.transform = 'scale(0.95)';
}

function handleEnd() {
    coinBtn.src = IMG_NORMAL;
    coinBtn.style.transform = 'scale(1)';
}

// 3. EVENTLARNI BOG'LASH
coinBtn.addEventListener('touchstart', (e) => { 
    e.preventDefault(); 
    handleStart(); 
});
coinBtn.addEventListener('touchend', (e) => { 
    e.preventDefault(); 
    handleEnd(); 
    clickAction(e.changedTouches[0].pageX, e.changedTouches[0].pageY); 
});

coinBtn.addEventListener('mousedown', handleStart);
coinBtn.addEventListener('mouseup', handleEnd);
coinBtn.addEventListener('click', (e) => {
    // Agar touch event ishlamasa, click ishlaydi
    if (e.clientX > 0) clickAction(e.pageX, e.pageY);
});

// 4. ASOSIY CLICK FUNKSIYASI
function clickAction(x, y) {
    if (energy >= tapPower) {
        tokens += tapPower;
        energy -= 1;
        totalClicks += 1;

        createPopup(x, y);

        if (totalClicks % 100 === 0) {
            changeBgColor();
        }

        updateUI();
    }
}

// 5. FON RANGINI O'ZGARTIRISH
function changeBgColor() {
    const r = Math.floor(Math.random() * 60);
    const g = Math.floor(Math.random() * 60);
    const b = Math.floor(Math.random() * 60);
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

// 6. POPUP ANIMATSIYASI
function createPopup(x, y) {
    const p = document.createElement('div');
    p.className = 'floating-text';
    p.innerText = `+${tapPower}`;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 700);
}

// 7. UI YANGILASH
function updateUI() {
    balanceEl.innerText = Math.floor(tokens);
    energyText.innerText = energy;
    energyBar.style.width = (energy / 10) + "%";
    
    // Autoclicker UI elementlarini yangilash
    if(document.getElementById('ac-level')) {
        document.getElementById('ac-level').innerText = acLevel;
    }
    if(document.getElementById('ac-price-display')) {
        document.getElementById('ac-price-display').innerText = "Narxi: " + acPrice;
    }
}

// 8. AUTOCLICKER MANTIQI (To'g'irlandi)
// Har 1 soniyada token qo'shadi
setInterval(() => {
    if (acLevel > 0) {
        // Soatlik bonusni soniyaga bo'lib qo'shamiz
        let perSecond = acHourlyBonus / 3600;
        tokens += perSecond;
        updateUI();
    }
}, 1000);

// 9. ENERGIYANI TIKLASH
setInterval(() => {
    if (energy < 1000) {
        energy = Math.min(1000, energy + 2);
        updateUI();
    }
}, 1000);

// 10. DO'KON FUNKSIYALARI
function buyTapBoost() {
    if (tokens >= 500) {
        tokens -= 500;
        tapPower += 1;
        updateUI();
    }
}

function upgradeAutoclicker() {
    if (tokens >= acPrice) {
        tokens -= acPrice;
        acLevel++;
        acHourlyBonus += 500; // Har safar soatlik daromad 500 taga oshadi
        acPrice += 2000; // Keyingi daraja narxi oshadi
        updateUI();
    }
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// O'yinni ishga tushirish
updateUI();