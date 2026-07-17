// ==========================================
// PLAZA - ENGINE V.4.0 (MEGA COLLECTION)
// ==========================================

// --- БАЗА ДАННЫХ (40 ПРЕДМЕТОВ) ---
const ITEMS_DB = [
    // Оригинальные 15
    { id: 'dragon', name: 'Огнедышащий дракон', desc: 'Символ чести и воина', icon: '🐉', colorClass: 'glow-purple', bg: 'rgba(188, 19, 254, 0.15)', textColor: '#bc13fe' },
    { id: 'cyber_sword', name: 'Кибер-меч', desc: 'Прорезает любую броню', icon: '⚔️', colorClass: 'glow-green', bg: 'rgba(12, 255, 0, 0.15)', textColor: '#0cff00' },
    { id: 'quantum_shield', name: 'Квантовый щит', desc: 'Отражает энергию плазмы', icon: '🛡️', colorClass: 'glow-blue', bg: 'rgba(0, 243, 255, 0.15)', textColor: '#00f3ff' },
    { id: 'helmet', name: 'Шлем ярости', desc: 'Удваивает скорость реакции', icon: '⛑️', colorClass: 'glow-red', bg: 'rgba(255, 0, 60, 0.15)', textColor: '#ff003c' },
    { id: 'medal', name: 'Медаль легиона', desc: 'Знак отличия элитного отряда', icon: '🏅', colorClass: 'glow-gold', bg: 'rgba(255, 215, 0, 0.15)', textColor: '#ffd700' },
    { id: 'toxin', name: 'Нейротоксин', desc: 'Беззвучное устранение угроз', icon: '☠️', colorClass: 'glow-pink', bg: 'rgba(255, 105, 180, 0.15)', textColor: '#ff69b4' },
    { id: 'plasma_gun', name: 'Плазмаган MK-IV', desc: 'Выстрел плавит сталь за секунду', icon: '🔫', colorClass: 'glow-orange', bg: 'rgba(255, 165, 0, 0.15)', textColor: '#ffa500' },
    { id: 'titan_boots', name: 'Ботинки Титана', desc: 'Позволяют пережить падение с высоты', icon: '🥾', colorClass: 'glow-cyan', bg: 'rgba(0, 255, 255, 0.15)', textColor: '#00ffff' },
    { id: 'death_card', name: 'Карта Смерти', desc: 'Артефакт нечистой силы', icon: '🃏', colorClass: 'glow-magenta', bg: 'rgba(255, 0, 255, 0.15)', textColor: '#ff00ff' },
    { id: 'bio_armor', name: 'Био-броня', desc: 'Срастается с организмом владельца', icon: '🦾', colorClass: 'glow-lime', bg: 'rgba(192, 255, 0, 0.15)', textColor: '#c0ff00' },
    { id: 'ghost_mod', name: 'Призрак', desc: 'Модуль полной невидимости', icon: '👻', colorClass: 'glow-blue', bg: 'rgba(0, 243, 255, 0.15)', textColor: '#00f3ff' },
    { id: 'war_bear', name: 'Боевой медведь', desc: 'Тяжелая броня со встроенным пулеметом', icon: '🐻', colorClass: 'glow-red', bg: 'rgba(255, 0, 60, 0.15)', textColor: '#ff003c' },
    { id: 'nano_heart', name: 'Нано-сердце', desc: 'Бесконечная выносливость в бою', icon: '❤️‍🔥', colorClass: 'glow-pink', bg: 'rgba(255, 105, 180, 0.15)', textColor: '#ff69b4' },
    { id: 'emp_grenade', name: 'ЭМИ Граната', desc: 'Выключает всю электронику в радиусе', icon: '💣', colorClass: 'glow-orange', bg: 'rgba(255, 165, 0, 0.15)', textColor: '#ffa500' },
    { id: 'crystal_skull', name: 'Хрустальный череп', desc: 'Легендарный артефакт предков', icon: '💀', colorClass: 'glow-purple', bg: 'rgba(188, 19, 254, 0.15)', textColor: '#bc13fe' },

    // НОВЫЕ 25 ПРЕДМЕТОВ (Кибер-расширение)
    { id: 'virus_core', name: 'Ядро Вируса', desc: 'Разрушает защитные стены данных', icon: '🦠', colorClass: 'glow-green', bg: 'rgba(12, 255, 0, 0.15)', textColor: '#0cff00' },
    { id: 'data_chip', name: 'Чип Данных', desc: 'Содержит коды доступа к городу', icon: '💾', colorClass: 'glow-blue', bg: 'rgba(0, 243, 255, 0.15)', textColor: '#00f3ff' },
    { id: 'optic_lens', name: 'Оптический Линз', desc: 'Видит сквозь стены из бетона', icon: '👁️‍🗨️', colorClass: 'glow-purple', bg: 'rgba(188, 19, 254, 0.15)', textColor: '#bc13fe' },
    { id: 'syringe', name: 'Нано-шприц', desc: 'Мгновенно регенерирует ткани', icon: '💉', colorClass: 'glow-red', bg: 'rgba(255, 0, 60, 0.15)', textColor: '#ff003c' },
    { id: 'katana', name: 'Плазменная Катана', desc: 'Лезвие, разрезающее молекулы', icon: '🗡️', colorClass: 'glow-cyan', bg: 'rgba(0, 255, 255, 0.15)', textColor: '#00ffff' },
    { id: 'drone', name: 'Шпионский Дрон', desc: 'Незаметная разведка с воздуха', icon: '🛸', colorClass: 'glow-lime', bg: 'rgba(192, 255, 0, 0.15)', textColor: '#c0ff00' },
    { id: 'neural_crown', name: 'Нейро-корона', desc: 'Подключает мозг напрямую к Сети', icon: '👑', colorClass: 'glow-gold', bg: 'rgba(255, 215, 0, 0.15)', textColor: '#ffd700' },
    { id: 'lighter', name: 'Термитная Зажигалка', desc: 'Горит при 3000 градусах', icon: '🔥', colorClass: 'glow-orange', bg: 'rgba(255, 165, 0, 0.15)', textColor: '#ffa500' },
    { id: 'pills', name: 'Красные таблетки', desc: 'Пробуждают от цифровой матрицы', icon: '💊', colorClass: 'glow-red', bg: 'rgba(255, 0, 60, 0.15)', textColor: '#ff003c' },
    { id: 'mech_arm', name: 'Механическая Рука', desc: 'Сила для поднятия гидравлики', icon: '🦿', colorClass: 'glow-pink', bg: 'rgba(255, 105, 180, 0.15)', textColor: '#ff69b4' },
    { id: 'security_key', name: 'Ключ Безопасности', desc: 'Открывает любые электронные замки', icon: '🗝️', colorClass: 'glow-gold', bg: 'rgba(255, 215, 0, 0.15)', textColor: '#ffd700' },
    { id: 'radar', name: 'Мини-радар', desc: 'Показывает врагов на миникарте', icon: '📡', colorClass: 'glow-green', bg: 'rgba(12, 255, 0, 0.15)', textColor: '#0cff00' },
    { id: 'bio_cell', name: 'Био-ячейка', desc: 'Выращивает органы за считанные часы', icon: '🧬', colorClass: 'glow-magenta', bg: 'rgba(255, 0, 255, 0.15)', textColor: '#ff00ff' },
    { id: 'gas_mask', name: 'Противогаз X-9', desc: 'Полная защита от токсинов', icon: '😷', colorClass: 'glow-lime', bg: 'rgba(192, 255, 0, 0.15)', textColor: '#c0ff00' },
    { id: 'battery', name: 'Ядро Энергии', desc: 'Бесконечный источник питания', icon: '🔋', colorClass: 'glow-gold', bg: 'rgba(255, 215, 0, 0.15)', textColor: '#ffd700' },
    { id: 'alien_artifact', name: 'Инопланетный Артефакт', desc: 'Излучает непонятные частоты', icon: '👽', colorClass: 'glow-purple', bg: 'rgba(188, 19, 254, 0.15)', textColor: '#bc13fe' },
    { id: 'cyber_eye', name: 'Кибер-глаз', desc: 'Ночнойvision и анализ уязвимостей', icon: '🧿', colorClass: 'glow-cyan', bg: 'rgba(0, 255, 255, 0.15)', textColor: '#00ffff' },
    { id: 'watch', name: 'Хроно-часы', desc: 'Замедляют время вокруг владельца', icon: '⌚', colorClass: 'glow-blue', bg: 'rgba(0, 243, 255, 0.15)', textColor: '#00f3ff' },
    { id: 'lock_pick', name: 'Электронный Отмычка', desc: 'Взламывает терминалы за секунду', icon: '🔧', colorClass: 'glow-orange', bg: 'rgba(255, 165, 0, 0.15)', textColor: '#ffa500' },
    { id: 'signal_jammer', name: 'Глушитель Сигнала', desc: 'Создает купол радиомолчания', icon: '📵', colorClass: 'glow-red', bg: 'rgba(255, 0, 60, 0.15)', textColor: '#ff003c' },
    { id: 'ai_core', name: 'Ядро ИИ', desc: 'Осознающий себя кусок кода', icon: '🧠', colorClass: 'glow-purple', bg: 'rgba(188, 19, 254, 0.15)', textColor: '#bc13fe' },
    { id: 'diamond', name: 'Синтетический Алмаз', desc: 'Высочайшая твердость в мире', icon: '💎', colorClass: 'glow-cyan', bg: 'rgba(0, 255, 255, 0.15)', textColor: '#00ffff' },
    { id: 'jetpack', name: 'Реактивный Рюкзак', desc: 'Вертикальный взлет на 100 метров', icon: '🚀', colorClass: 'glow-orange', bg: 'rgba(255, 165, 0, 0.15)', textColor: '#ffa500' },
    { id: 'oracle_scroll', name: 'Свиток Оракула', desc: 'Показывает будущее на 5 секунд', icon: '📜', colorClass: 'glow-gold', bg: 'rgba(255, 215, 0, 0.15)', textColor: '#ffd700' }
];

const SHOP_DB = [
    { id: 'hint', name: 'Подсказка', desc: 'Взлом системы: показывает правильный ответ', icon: '💡', price: 50 },
    { id: 'skip', name: 'Принудительный сброс', desc: 'Обход текущего уровня защиты', icon: '⏭️', price: 200 },
    { id: 'double_money', name: 'Ускоритель Lei', desc: 'Следующие 5 уровней приносят x2 кредитов', icon: '💸', price: 500 },
    { id: 'repair_kit', name: 'Ремонтный набор', desc: 'Поддерживает терминал. Без него награда x0.3!', icon: '🔧', price: 150 }
];

const SKINS_DB = [
    { id: 'default', name: 'Стандартный Протокол', color: '#00f3ff', price: 0 },
    { id: 'red_oracle', name: 'Красный Оракул', color: '#ff003c', price: 1000 },
    { id: 'green_matrix', name: 'Лесная Матрица', color: '#0cff00', price: 2500 },
    { id: 'gold_syndicate', name: 'Золотой Синдикат', color: '#ffd700', price: 5000 }
];

// --- СОСТОЯНИЕ ИГРЫ ---
const DEFAULT_STATE = {
    lei: 0, currentLevel: 1, collection: [], hasCardChoice: false, bgTheme: 'circuit', activeSkin: 'default',
    ownedSkins: ['default'],
    shopPurchases: { double_money_left: 0, repair_kits: 0 }
};

let gameState = {};
let currentTaskData = null;
let notificationQueue = []; // ИСПРАВЛЕНИЕ: Очередь уведомлений
let isNotificationShowing = false;

// --- ИНИЦИАЛИЗАЦИЯ ---
document.addEventListener('DOMContentLoaded', () => {
    loadGameState(); 
    applySkin(); applyBgTheme(); 
    initStartScreen(); initTabs(); initSettings(); initTaskListeners();
    renderAll(); fetchAndLoadTask();
});

function loadGameState() {
    try {
        const saved = localStorage.getItem('plaza_state_v8'); // Версия 8
        if (saved) {
            gameState = JSON.parse(saved);
            // Миграция для старых сохранений (чтобы не сломался счетчик /40)
            if (!gameState.shopPurchases.repair_kits) gameState.shopPurchases.repair_kits = 0;
        } else {
            gameState = JSON.parse(JSON.stringify(DEFAULT_STATE));
        }
    } catch (e) { gameState = JSON.parse(JSON.stringify(DEFAULT_STATE)); }
}
function saveGameState() { localStorage.setItem('plaza_state_v8', JSON.stringify(gameState)); }

// --- СЛОЖНОСТЬ ---
function getNetworkLayer() {
    const lvl = gameState.currentLevel;
    if (lvl <= 5) return { name: 'SURFACE WEB', class: 'surface', mult: 1 };
    if (lvl <= 10) return { name: 'DEEP WEB', class: 'deep', mult: 1.5 };
    if (lvl <= 15) return { name: 'DARK WEB', class: 'dark', mult: 2.5 };
    return { name: 'SHADOW NET', class: 'shadow', mult: 4 };
}

function generateTaskForLayer() {
    const layer = getNetworkLayer();
    if (layer.class === 'surface') { const a = Math.floor(Math.random() * 20) + 1; const b = Math.floor(Math.random() * 20) + 1; const ops = [{ q: `${a} + ${b}`, a: a+b }, { q: `${a + b} - ${a}`, a: b }]; return ops[Math.floor(Math.random() * ops.length)]; }
    if (layer.class === 'deep') { const a = Math.floor(Math.random() * 50) + 10; const b = Math.floor(Math.random() * 20) + 2; const ops = [{ q: `${a} * ${b}`, a: a*b }, { q: `${a * b} / ${b}`, a: a }]; return ops[Math.floor(Math.random() * ops.length)]; }
    if (layer.class === 'dark') { const x = Math.floor(Math.random() * 30) + 1; const b = Math.floor(Math.random() * 40) + 10; const res = x + b; return { q: `x + ${b} = ${res}`, a: String(x) }; }
    const x = Math.floor(Math.random() * 20) + 1; const a = Math.floor(Math.random() * 5) + 2; const b = Math.floor(Math.random() * 30) + 10; return { q: `${a}x + ${b} = ${a * x + b}`, a: String(x) };
}

// --- API ЗАДАЧ ---
async function fetchMathTask() {
    const apiStatusEl = document.getElementById('api-status'); const descEl = document.getElementById('main-task-description');
    if (!apiStatusEl || !descEl) return generateTaskForLayer();
    const layer = getNetworkLayer();
    apiStatusEl.className = `api-status ${layer.class}`; apiStatusEl.innerHTML = `<div class="loading-spinner"><span></span><span></span><span></span></div> ВХОД В СЛОЙ: ${layer.name}...`; descEl.textContent = 'Ожидание синхронизации...';
    try {
        if (layer.class === 'surface' || layer.class === 'deep') {
            const a = Math.floor(Math.random() * (layer.class === 'deep' ? 50 : 20)) + (layer.class === 'deep' ? 10 : 1);
            const b = Math.floor(Math.random() * (layer.class === 'deep' ? 20 : 20)) + (layer.class === 'deep' ? 2 : 1);
            const op = layer.class === 'deep' ? (Math.random() > 0.5 ? '*' : '/') : '+';
            const response = await fetch(`https://api.mathjs.org/v4/?expr=${encodeURIComponent(`${a}${op}${b}`)}`);
            if (!response.ok) throw new Error('API Error');
            const answer = await response.text();
            const displayOp = op === '*' ? '×' : (op === '/' ? '÷' : '+');
            apiStatusEl.innerHTML = `✓ ПОДКЛЮЧЕНО К ${layer.name}`; return { q: `Вычисли: ${a} ${displayOp} ${b}`, a: answer.trim() };
        } else { throw new Error('Local logic required'); }
    } catch (error) { apiStatusEl.className = `api-status ${layer.class}`; apiStatusEl.innerHTML = `⚠ ЛОКАЛЬНЫЙ ШИФР (${layer.name})`; return generateTaskForLayer(); }
}

async function fetchAndLoadTask() {
    const inputEl = document.getElementById('main-task-input'); const submitEl = document.getElementById('main-task-submit'); const inputGroup = document.getElementById('input-group'); const descEl = document.getElementById('main-task-description'); const layerEl = document.getElementById('network-layer-display');
    if (!inputEl || !submitEl) return;
    const layer = getNetworkLayer(); if(layerEl) { layerEl.textContent = layer.name; layerEl.className = `ph-value layer-${layer.class}`; }
    inputEl.value = ''; document.getElementById('main-task-error')?.classList.add('hidden'); document.getElementById('main-task-success')?.classList.add('hidden');
    inputGroup?.classList.add('hidden'); descEl?.classList.add('hidden'); inputEl.disabled = true; submitEl.disabled = true;
    currentTaskData = await fetchMathTask();
    descEl.textContent = currentTaskData.q; descEl?.classList.remove('hidden'); inputGroup?.classList.remove('hidden'); inputEl.disabled = false; submitEl.disabled = false; inputEl.focus();
}

// --- ЭКОНОМИКА ---
function addLei(amount) { if (amount > 4000) triggerLeiRain(amount); gameState.lei += amount; if (gameState.lei < 0) gameState.lei = 0; updateLeiDisplay(); saveGameState(); }

function completeLevel() {
    const layer = getNetworkLayer(); let baseReward = Math.floor((Math.random() * 30) + 10) * layer.mult;
    if (gameState.shopPurchases.double_money_left > 0) { baseReward *= 2; gameState.shopPurchases.double_money_left--; }
    if (gameState.shopPurchases.repair_kits > 0) { gameState.shopPurchases.repair_kits--; } else { baseReward = Math.floor(baseReward / 3); showNotification('⚠ ТЕРМИНАЛ ИЗНОШЕН. НАГРАДА СНИЖЕНА.'); }
    addLei(baseReward); gameState.currentLevel++; gameState.hasCardChoice = true; saveGameState(); renderAll(); fetchAndLoadTask(); showNotification(`УРОВЕНЬ ЗАВЕРШЕН! +${baseReward} LEI`);
}

// --- ИСПРАВЛЕННАЯ СИСТЕМА УВЕДОМЛЕНИЙ ---
function showNotification(text) {
    notificationQueue.push(text);
    if (!isNotificationShowing) processNotificationQueue();
}

function processNotificationQueue() {
    if (notificationQueue.length === 0) { isNotificationShowing = false; return; }
    isNotificationShowing = true;
    const text = notificationQueue.shift();
    
    const container = document.getElementById('notif-container');
    if (!container) return;

    const notif = document.createElement('div');
    notif.className = 'cyber-notif';
    notif.textContent = text;
    container.appendChild(notif);

    // Запуск анимации появления
    requestAnimationFrame(() => { notif.classList.add('show'); });

    // Удаление и вызов следующего
    setTimeout(() => {
        notif.classList.remove('show');
        notif.classList.add('hide');
        setTimeout(() => {
            notif.remove();
            processNotificationQueue(); // Берем следующее из очереди
        }, 400); // Время на анимацию исчезновения
    }, 2500); // Время показа
}

// --- РЕНДЕР ---
function renderAll() { updateLeiDisplay(); updateCollectionCount(); renderLevelPanel(); renderCards(); renderCollection(); renderShop(); renderSkins(); }
function updateLeiDisplay() { const el = document.getElementById('lei-count'); if(el) el.textContent = gameState.lei; }
function updateCollectionCount() { const el = document.getElementById('collection-count'); if(el) el.textContent = `${gameState.collection.length}/${ITEMS_DB.length}`; } // ИСПРАВЛЕНО: /40
function renderLevelPanel() { const el = document.getElementById('current-level-num'); if(el) el.textContent = gameState.currentLevel; }

// --- СКИНЫ ---
function applySkin() { const skinData = SKINS_DB.find(s => s.id === gameState.activeSkin) || SKINS_DB[0]; document.documentElement.style.setProperty('--neon-blue', skinData.color); }

function renderSkins() {
    const grid = document.getElementById('skins-grid'); if (!grid) return; grid.innerHTML = '';
    SKINS_DB.forEach(skin => {
        const isOwned = gameState.ownedSkins.includes(skin.id); const isActive = gameState.activeSkin === skin.id;
        const div = document.createElement('div'); div.classList.add('skin-item'); if (isActive) div.classList.add('active-skin');
        let btnText = 'КУПИТЬ', btnClass = ''; if (isActive) { btnText = 'АКТИВНО'; btnClass = 'active'; } else if (isOwned) { btnText = 'ВКЛЮЧИТЬ'; btnClass = 'owned'; }
        div.innerHTML = `<div class="skin-preview" style="color: ${skin.color}; text-shadow: 0 0 20px ${skin.color}; border-color: ${skin.color};">${skin.name.charAt(0)}</div><div class="skin-name">${skin.name}</div><div class="skin-price">${!isOwned ? `${skin.price} Lei` : 'В владении'}</div><button class="neon-btn small skin-btn ${btnClass}" data-id="${skin.id}" data-price="${skin.price}" ${isActive ? 'disabled' : ''}>${btnText}</button>`;
        grid.appendChild(div);
    });
    grid.onclick = (e) => { if (!e.target.classList.contains('skin-btn') || e.target.disabled) return; const id = e.target.dataset.id; const price = parseInt(e.target.dataset.price); const isOwned = gameState.ownedSkins.includes(id); if (!isOwned) { if (gameState.lei < price) { showNotification('ОШИБКА: НЕДОСТАТОЧНО CREDITS'); return; } addLei(-price); gameState.ownedSkins.push(id); showNotification(`СКИН "${SKINS_DB.find(s=>s.id===id).name}" КУПЛЕН!`); } gameState.activeSkin = id; applySkin(); saveGameState(); renderSkins(); };
}

// --- МАГАЗИН ---
function renderShop() {
    const grid = document.getElementById('shop-grid'); if (!grid) return; grid.innerHTML = '';
    SHOP_DB.forEach(item => {
        const div = document.createElement('div'); div.classList.add('shop-item'); let extraInfo = '';
        if (item.id === 'double_money' && gameState.shopPurchases.double_money_left > 0) extraInfo = `<p style="color: var(--neon-green); margin-top: 10px; font-size: 0.85rem; font-family: var(--font-title);">АКТИВНО: ${gameState.shopPurchases.double_money_left} LVL</p>`;
        if (item.id === 'repair_kit') extraInfo = `<p style="color: var(--neon-blue); margin-top: 10px; font-size: 0.85rem; font-family: var(--font-title);">НА СКЛАДЕ: ${gameState.shopPurchases.repair_kits} ШТ</p>`;
        div.innerHTML = `<div class="shop-item-icon">${item.icon}</div><div class="shop-item-title">${item.name}</div><div class="shop-item-desc">${item.desc}${extraInfo}</div><div class="shop-item-price">${item.price} Lei</div><button class="neon-btn small buy-btn" data-id="${item.id}" data-price="${item.price}">АКТИВИРОВАТЬ</button>`;
        grid.appendChild(div);
    });
    grid.onclick = (e) => { if (e.target.classList.contains('buy-btn')) handleShopPurchase(e.target.dataset.id, parseInt(e.target.dataset.price)); };
}

function handleShopPurchase(itemId, price) {
    if (gameState.lei < price) { showNotification('ОШИБКА: НЕДОСТАТОЧНО CREDITS'); return; }
    if (itemId === 'hint') { addLei(-price); if(currentTaskData) showNotification(`ВЗЛОМ: ${currentTaskData.a.toUpperCase()}`); }
    else if (itemId === 'skip') { addLei(-price); completeLevel(); showNotification('СБРОС УРОВНЯ ЗАВЕРШЕН'); return; }
    else if (itemId === 'double_money') { addLei(-price); gameState.shopPurchases.double_money_left += 5; saveGameState(); showNotification('УСКОРИТЕЛЬ АКТИВИРОВАН НА 5 УРОВНЕЙ'); }
    else if (itemId === 'repair_kit') { addLei(-price); gameState.shopPurchases.repair_kits++; saveGameState(); showNotification('РЕМОНТНЫЙ НАБОР ДОБАВЛЕН НА СКЛАД'); }
    renderShop(); updateLeiDisplay();
}

// --- КАРТОЧКИ ---
function renderCards() {
    const container = document.getElementById('lootbox-container'); const lockNotice = document.getElementById('cards-lock-notice'); const resetBtn = document.getElementById('reset-cards-btn');
    if (!container) return; container.innerHTML = '';
    if (!gameState.hasCardChoice) { if(lockNotice) lockNotice.style.display = 'block'; if(resetBtn) resetBtn.style.display = 'block'; return; }
    if(lockNotice) lockNotice.style.display = 'none'; if(resetBtn) resetBtn.style.display = 'none';
    const rewards = generateFourRewards();
    rewards.forEach((reward, index) => {
        const box = document.createElement('div'); box.classList.add('lootbox'); let backContent = '', glowClass = 'glow-gold', bgColor = 'rgba(255, 215, 0, 0.1)';
        if (reward.type === 'money') { backContent = `<div class="reward-icon">💰</div><div class="reward-title" style="color: var(--neon-gold)">+${reward.amount} LEI</div><div class="reward-desc">Начислено на счет</div>`; }
        else { glowClass = reward.item.colorClass; bgColor = reward.item.bg; backContent = `<div class="reward-icon">${reward.item.icon}</div><div class="reward-title" style="color: ${reward.item.textColor}">${reward.item.name}</div><div class="reward-desc">${reward.item.desc}</div>`; }
        box.innerHTML = `<div class="lootbox-inner"><div class="lootbox-front"><div class="lootbox-front-icon">📦</div><div class="lootbox-front-text">КОНТЕЙНЕР ${index + 1}</div></div><div class="lootbox-back ${glowClass}" style="background: ${bgColor}">${backContent}</div></div>`;
        box.addEventListener('click', function() { handleCardClick(this, reward, container); }); container.appendChild(box);
    });
}

function generateFourRewards() { const rewards = []; const moneyIndex = Math.floor(Math.random() * 4); let availableItems = [...ITEMS_DB].sort(() => Math.random() - 0.5); for (let i = 0; i < 4; i++) { if (i === moneyIndex) rewards.push({ type: 'money', amount: getRandomMoney() }); else rewards.push({ type: 'item', item: availableItems.pop() }); } return rewards; }
function getRandomMoney() { const r = Math.random(); if (r < 0.7) return Math.floor(Math.random() * 90) + 10; if (r < 0.95) return Math.floor(Math.random() * 490) + 100; return Math.floor(Math.random() * 4401) + 600; }

function handleCardClick(clickedBox, reward, container) {
    if (clickedBox.classList.contains('flipped')) return; clickedBox.classList.add('flipped');
    container.querySelectorAll('.lootbox').forEach(box => { if (box !== clickedBox) box.classList.add('disabled'); });
    setTimeout(() => {
        if (reward.type === 'money') { addLei(reward.amount); showNotification(`+${reward.amount} LEI`); }
        else { if (!gameState.collection.includes(reward.item.id)) { gameState.collection.push(reward.item.id); showNotification(`ИЗВЛЕЧЕНО: ${reward.item.name}`); } else { const dup = Math.floor(Math.random() * 50) + 20; addLei(dup); showNotification(`ДУБЛИКАТ! ПЕРЕРАБОТКА В ${dup} LEI`); } }
        gameState.hasCardChoice = false; saveGameState(); updateCollectionCount(); updateLeiDisplay();
        setTimeout(() => { document.getElementById('reset-cards-btn').style.display = 'block'; }, 500);
    }, 1000);
}

document.getElementById('reset-cards-btn')?.addEventListener('click', () => { if (gameState.lei >= 50) { addLei(-50); gameState.hasCardChoice = true; saveGameState(); renderCards(); } else showNotification('ОШИБКА: НЕДОСТАТОЧНО CREDITS'); });

// --- КОЛЛЕКЦИЯ ---
function renderCollection() {
    const grid = document.getElementById('collection-grid'); if (!grid) return; grid.innerHTML = '';
    ITEMS_DB.forEach(item => {
        const isUnlocked = gameState.collection.includes(item.id); const div = document.createElement('div');
        if (isUnlocked) { div.classList.add('collection-item', item.colorClass); div.innerHTML = `<div class="item-visual" style="background: ${item.bg}; color: ${item.textColor}">${item.icon}</div><div class="item-info"><h3 style="color: ${item.textColor}">${item.name}</h3><p>${item.desc}</p></div>`; }
        else { div.classList.add('collection-item', 'locked-item'); div.innerHTML = `<div class="item-visual locked-visual">❓</div><div class="item-info"><h3 class="locked-title">[ ЗАШИФРОВАНО ]</h3><p class="locked-desc">Данные артефакта недоступны.</p></div>`; }
        grid.appendChild(div);
    });
}

// --- УТИЛИТЫ ---
function triggerLeiRain(amount) { const layer = document.getElementById('effects-layer'); if (!layer) return; for (let i = 0; i < 50; i++) { setTimeout(() => { const p = document.createElement('div'); p.classList.add('lei-particle'); p.textContent = `+${Math.floor(amount / 50)}`; p.style.left = Math.random() * 100 + 'vw'; p.style.animationDuration = (Math.random() * 2 + 2) + 's'; layer.appendChild(p); const cleanup = () => p.remove(); p.addEventListener('animationend', cleanup, { once: true }); setTimeout(cleanup, 5000); }, i * 60); } }

function initStartScreen() { const modal = document.getElementById('start-modal'); if (!modal) return; if (localStorage.getItem('plaza_initialized')) { modal.classList.add('hidden'); return; } document.getElementById('start-btn').addEventListener('click', () => { modal.classList.add('fade-out'); setTimeout(() => { modal.classList.add('hidden'); localStorage.setItem('plaza_initialized', 'true'); }, 600); }); }
function initTabs() { document.querySelectorAll('.tab-btn').forEach(btn => { btn.addEventListener('click', () => { document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active')); document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active')); btn.classList.add('active'); document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add('active'); if (btn.dataset.tab === 'cards') renderCards(); if (btn.dataset.tab === 'collection') renderCollection(); if (btn.dataset.tab === 'shop') renderShop(); if (btn.dataset.tab === 'settings') { renderSkins(); renderShop(); } }); }); }
function initTaskListeners() { const submitEl = document.getElementById('main-task-submit'); const inputEl = document.getElementById('main-task-input'); if (submitEl) submitEl.addEventListener('click', checkMainTask); if (inputEl) inputEl.addEventListener('keypress', (e) => { if (e.key === 'Enter') checkMainTask(); }); }

function checkMainTask() {
    if (!currentTaskData) return; const inputEl = document.getElementById('main-task-input'); const submitEl = document.getElementById('main-task-submit');
    if (inputEl.value.trim().toLowerCase() === currentTaskData.a.toLowerCase()) { inputEl.disabled = true; submitEl.disabled = true; document.getElementById('main-task-success')?.classList.remove('hidden'); document.getElementById('main-task-error')?.classList.add('hidden'); setTimeout(completeLevel, 1200); }
    else { const err = document.getElementById('main-task-error'); if (err) { err.classList.remove('hidden'); err.style.animation = 'none'; setTimeout(() => err.style.animation = 'shake 0.5s ease', 10); } }
}

function initSettings() {
    const bgSelect = document.getElementById('bg-select'); if (bgSelect) bgSelect.addEventListener('change', (e) => { gameState.bgTheme = e.target.value; saveGameState(); applyBgTheme(); });
    const resetBtn = document.getElementById('reset-progress-btn'); if (resetBtn) resetBtn.addEventListener('click', () => { if (confirm('ВНИМАНИЕ: Все данные будут уничтожены. Продолжить?')) { localStorage.removeItem('plaza_state_v8'); localStorage.removeItem('plaza_initialized'); location.reload(); } });
}
function applyBgTheme() { const selectEl = document.getElementById('bg-select'); if (selectEl) { document.body.setAttribute('data-bg', gameState.bgTheme || 'circuit'); selectEl.value = gameState.bgTheme || 'circuit'; } }