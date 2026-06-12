// Game state data
let state = {
    lang: 'en', // 'en' or 'ar'
    coins: 0,
    level: 0,
    maxUnlockedLevel: 0,
    clickDmgLevel: 1,
    autoSmasherLevel: 0,
    critLevel: 0,
    coinMultLevel: 1,
    equippedSkin: 'fist',
    unlockedSkins: ['fist'],
    rageMeter: 0,
    totalClicks: 0,
    totalDamage: 0,
    totalGold: 0,
    levelsCompleted: 0,
    achievements: {}
};

// ===== UI HELPERS: Custom Modal & Toast =====
function showToast(message, type = 'info', duration = 3000) {
    const icons = { error: '❌', success: '✅', info: 'ℹ️' };
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('toast-hide');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

function showConfirm(title, message, okLabel, cancelLabel, onConfirm) {
    const overlay = document.getElementById('custom-modal-overlay');
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-message').innerText = message;
    document.getElementById('modal-btn-ok').innerText = okLabel || 'OK';
    document.getElementById('modal-btn-cancel').innerText = cancelLabel || 'Cancel';
    overlay.style.display = 'flex';

    const btnOk = document.getElementById('modal-btn-ok');
    const btnCancel = document.getElementById('modal-btn-cancel');

    const close = () => { overlay.style.display = 'none'; };

    const okHandler = () => { close(); onConfirm(); btnOk.removeEventListener('click', okHandler); btnCancel.removeEventListener('click', cancelHandler); };
    const cancelHandler = () => { close(); btnOk.removeEventListener('click', okHandler); btnCancel.removeEventListener('click', cancelHandler); };

    btnOk.addEventListener('click', okHandler);
    btnCancel.addEventListener('click', cancelHandler);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) cancelHandler(); }, { once: true });
}

// Translations Maps
const TRANSLATIONS = {
    en: {
        title: "BREAK IT!",
        lbl_rage: "⚡ RAGE",
        rage_label: "⚡ RAGE",
        lbl_hint: "CLICK AND HOLD OR SMASH TO DESTROY!",
        tab_upgrades: "⚙️ Upgrades",
        tab_skins: "🔨 Skins",
        tab_levels: "🗺️ Levels",
        tab_achievements: "🏆 Trophies",
        sec_upgrades: "Power Upgrades",
        sec_skins: "Tool Skins",
        sec_levels: "Level Selection",
        sec_achievements: "Achievements",
        up_click_title: "Smash Power",
        up_click_desc: "Increases damage per click",
        up_auto_title: "Auto-Smasher",
        up_auto_desc: "Damages item automatically every second",
        up_crit_title: "Critical Strike",
        up_crit_desc: "Chance to deal 3x damage",
        up_coin_title: "Wealth Boost",
        up_coin_desc: "Gain more coins per item broken",
        buy_equipped: "EQUIPPED",
        buy_equip: "EQUIP",
        completed_suffix: "Completed",
        level_prefix: "Level",
        dps_prefix: "DPS",
        ach_first_smash_t: "First Smash 🪵",
        ach_first_smash_d: "Break your first item",
        ach_halfway_t: "Halfway There 🎮",
        ach_halfway_d: "Reach Level 25",
        ach_master_smasher_t: "Master Smasher 💎",
        ach_master_smasher_d: "Reach Level 50",
        ach_clicker_100_t: "Carpal Tunnel clicker ✊",
        ach_clicker_100_d: "Click 100 times",
        ach_clicker_1000_t: "Keyboard Warrior 🔨",
        ach_clicker_1000_d: "Click 1,000 times",
        ach_hoarder_10000_t: "Rich Smasher 💰",
        ach_hoarder_10000_d: "Have 10,000 coins",
        ach_mjolnir_owner_t: "Worthy of Thunder ⚡",
        ach_mjolnir_owner_d: "Unlock Mjolnir skin",
        ach_max_upgrades_t: "Ultimate Overload ⚙️",
        ach_max_upgrades_d: "Reach upgrade Level 20 in any category"
    },
    ar: {
        title: "اكسرها!",
        lbl_rage: "⚡ الغضب",
        rage_label: "⚡ الغضب",
        lbl_hint: "انقر باستمرار أو اضغط بقوة لتكسير الشيء!",
        tab_upgrades: "⚙️ التطويرات",
        tab_skins: "🔨 الاسكنات",
        tab_levels: "🗺️ المراحل",
        tab_achievements: "🏆 الجوائز",
        sec_upgrades: "تطويرات القوة",
        sec_skins: "أشكال الأدوات (السكنات)",
        sec_levels: "اختيار المراحل",
        sec_achievements: "الإنجازات والبطولات",
        up_click_title: "قوة الضربة",
        up_click_desc: "تزيد من الضرر في كل نقرة للماوس",
        up_auto_title: "الكسر التلقائي",
        up_auto_desc: "روبوتات تضرب وتلحق الضرر بالشيء كل ثانية",
        up_crit_title: "الضربة القاضية",
        up_crit_desc: "نسبة احتمال إحداث 3 أضعاف الضرر العادي",
        up_coin_title: "مضاعف الذهب",
        up_coin_desc: "كسب المزيد من العملات الذهبية عند كسر الأجهزة",
        buy_equipped: "مجهز حالياً",
        buy_equip: "تجهيز",
        completed_suffix: "مرحلة مفتوحة",
        level_prefix: "المرحلة",
        dps_prefix: "الضرر/ثانية",
        ach_first_smash_t: "الضربة الأولى 🪵",
        ach_first_smash_d: "قم بتدمير وكسر أول جهاز لك",
        ach_halfway_t: "منتصف الطريق 🎮",
        ach_halfway_d: "الوصول إلى المستوى 25",
        ach_master_smasher_t: "المدمر المحترف 💎",
        ach_master_smasher_d: "الوصول إلى المستوى 50 والأخير",
        ach_clicker_100_t: "نقرات سريعة ✊",
        ach_clicker_100_d: "النقر 100 مرة بالماوس",
        ach_clicker_1000_t: "محارب الكيبورد 🔨",
        ach_clicker_1000_d: "النقر 1000 مرة بالماوس",
        ach_hoarder_10000_t: "المدمر الغني 💰",
        ach_hoarder_10000_d: "جمع 10,000 عملة ذهبية",
        ach_mjolnir_owner_t: "جدير بقوة الرعد ⚡",
        ach_mjolnir_owner_d: "شراء وفتح مطرقة ثور (Mjolnir)",
        ach_max_upgrades_t: "الحمل الأقصى ⚙️",
        ach_max_upgrades_d: "الوصول للمستوى 20 في أي تطوير"
    }
};

const ITEM_NAMES_AR = {
    // Electronics
    "Floppy Disk": "قرص مرن قديم", "Computer Mouse": "ماوس جيمنج", "Gaming Keyboard": "كيبورد مضيء RGB",
    "Retro Headphones": "سماعة رأس كلاسيكية", "Smart Watch": "ساعة ذكية", "CRT Monitor": "شاشة كمبيوتر قديمة",
    "Smart Phone": "هاتف ذكي حديث", "Graphics Card": "كارت شاشة (GPU)", "Tablet PC": "تابلت لوحي",
    "Gaming Console (Xbox)": "جهاز ألعاب (Xbox)", "Premium Laptop": "لابتوب فاخر", "PlayStation 5": "بلايستيشن 5",
    "VR Headset": "نظارة واقع افتراضي VR", "Flying Drone": "طائرة درون درون", "Quantum CPU": "معالج كمبيوتر كمي",
    // Household
    "Coffee Mug": "مج قهوة سيراميك", "Wine Glass": "كأس زجاجي فاخر", "Dinner Plate": "طبق عشاء خزفي",
    "Light Bulb": "لمبة مضيئة", "Glass Mirror": "مرآة زجاجية", "Window Pane": "نافذة زجاجية",
    "Picture Frame": "إطار صورة خشبي", "Flower Vase": "زهرية ورد زجاجية", "Wall Clock": "ساعة حائط دائرية",
    "Ceramic Piggy Bank": "حصالة نقود سيراميك", "Acoustic Guitar": "جيتار خشبي", "Electric Piano": "بيانو كهربائي",
    "Table Lamp": "أباجورة مكتب", "Office Chair": "كرسي مكتب دوار", "Retro TV Set": "تلفزيون كلاسيكي قديم",
    // Wood / Misc
    "Wooden Pencil": "قلم رصاص خشبي", "Office Stapler": "دباسة ورق معدنية", "Glass Bottle": "زجاجة زجاجية",
    "Soda Can": "علبة كانز كولا", "Skateboard": "لوح تزلج سريع", "Bicycle Frame": "دراجة هوائية معدنية",
    "Iron Anvil": "سندان حديدي ثقيل", "Heavy Bowling Pin": "دبوس بولينج خشبي", "Desktop Globe": "مجسم الكرة الأرضية",
    "Toy Car": "لعبة سيارة أطفال",
    // Valuables
    "Wooden Treasure Chest": "صندوق كنز خشبي", "Silver Chalice": "كأس فضي أثري", "Golden Trophy": "كأس البطولة الذهبي",
    "Diamond Ring": "خاتم ألماس لامع", "Ancient Relic Vase": "زهرية أثرية قديمة", "Crypto Ledger Key": "فلاشة محفظة مشفرة",
    "Huge Safe Locker": "خزنة فلوس حديدية", "Flawless Cut Diamond": "جوهرة ألماس عملاقة", "Royal Gold Crown": "تاج ملكي ذهبي مرصع",
    "Cyber Bank Vault": "بوابة خزنة البنك الرقمية"
};

const SKINS = {
    fist: { name_en: 'Bare Fist', name_ar: 'قبضة اليد العادية', emoji: '✊', cost: 0, bonusDmg: 0, bonusCoins: 0, critChance: 0, color: '#f8f9fa', particle: 'dust', hitSound: 'punch' },
    mallet: { name_en: 'Wooden Mallet', name_ar: 'المطرقة الخشبية', emoji: '🔨', cost: 500, bonusDmg: 3, bonusCoins: 0, critChance: 5, color: '#c6ac8f', particle: 'wood', hitSound: 'thud' },
    crowbar: { name_en: 'Iron Crowbar', name_ar: 'العتلة الحديدية', emoji: '🪝', cost: 2000, bonusDmg: 8, bonusCoins: 0, critChance: 10, color: '#a5a5a5', particle: 'spark', hitSound: 'clink' },
    bat: { name_en: 'Baseball Bat', name_ar: 'مضرب البيسبول', emoji: '🏏', cost: 5000, bonusDmg: 16, bonusCoins: 15, critChance: 5, color: '#ffb703', particle: 'wave', hitSound: 'thud' },
    axe: { name_en: 'Fireman Axe', name_ar: 'فأس رجل الإطفاء', emoji: '🪓', cost: 12000, bonusDmg: 32, bonusCoins: 0, critChance: 15, color: '#ff0054', particle: 'ember', hitSound: 'chop' },
    lightsaber: { name_en: 'Laser Sword', name_ar: 'السيف المضيء (ليزر)', emoji: '⚔️', cost: 30000, bonusDmg: 70, bonusCoins: 0, critChance: 25, color: '#00d2ff', particle: 'neon', hitSound: 'laser' },
    mjolnir: { name_en: 'Mjolnir (Thor)', name_ar: 'مطرقة ثور (برق)', emoji: '⚡', cost: 75000, bonusDmg: 175, bonusCoins: 25, critChance: 20, color: '#9d4edd', particle: 'lightning', hitSound: 'thunder' },
    golden_hammer: { name_en: 'Golden Sledge', name_ar: 'المطرقة الذهبية', emoji: '🔱', cost: 150000, bonusDmg: 450, bonusCoins: 50, critChance: 15, color: '#ffb703', particle: 'gold', hitSound: 'golden' }
};

const UPGRADES = {
    clickDamage: { baseCost: 15, costMult: 1.15, dmgPerLevel: 1 },
    autoSmasher: { baseCost: 50, costMult: 1.2, dpsPerLevel: 1 },
    critChance: { baseCost: 100, costMult: 1.25, critPerLevel: 2 },
    coinMult: { baseCost: 150, costMult: 1.3, multPerLevel: 0.25 }
};

const ACHIEVEMENTS_CONFIG = [
    { id: 'first_smash', title_en: 'First Smash 🪵', title_ar: 'الضربة الأولى 🪵', desc_en: 'Break your first item', desc_ar: 'قم بتدمير وكسر أول جهاز لك', check: () => state.levelsCompleted >= 1, reward: 50 },
    { id: 'halfway', title_en: 'Halfway There 🎮', title_ar: 'منتصف الطريق 🎮', desc_en: 'Reach Level 25', desc_ar: 'الوصول إلى المستوى 25', check: () => state.maxUnlockedLevel >= 24, reward: 5000 },
    { id: 'master_smasher', title_en: 'Master Smasher 💎', title_ar: 'المدمر المحترف 💎', desc_en: 'Reach Level 50', desc_ar: 'الوصول إلى المستوى 50 والأخير', check: () => state.maxUnlockedLevel >= 49, reward: 50000 },
    { id: 'clicker_100', title_en: 'Carpal Tunnel ✊', title_ar: 'نقرات سريعة ✊', desc_en: 'Click 100 times', desc_ar: 'النقر 100 مرة بالماوس', check: () => state.totalClicks >= 100, reward: 150 },
    { id: 'clicker_1000', title_en: 'Keyboard Warrior 🔨', title_ar: 'محارب الكيبورد 🔨', desc_en: 'Click 1,000 times', desc_ar: 'النقر 1000 مرة بالماوس', check: () => state.totalClicks >= 1000, reward: 2000 },
    { id: 'hoarder_10000', title_en: 'Rich Smasher 💰', title_ar: 'المدمر الغني 💰', desc_en: 'Have 10,000 coins', desc_ar: 'جمع 10,000 عملة ذهبية في خزنتك', check: () => state.coins >= 10000, reward: 1000 },
    { id: 'mjolnir_owner', title_en: 'Worthy of Thunder ⚡', title_ar: 'جدير بقوة الرعد ⚡', desc_en: 'Unlock Mjolnir skin', desc_ar: 'شراء وفتح مطرقة ثور (Mjolnir)', check: () => state.unlockedSkins.includes('mjolnir'), reward: 15000 },
    { id: 'max_upgrades', title_en: 'Ultimate Overload ⚙️', title_ar: 'الحمل الأقصى ⚙️', desc_en: 'Reach upgrade Level 20 in any category', desc_ar: 'الوصول للمستوى 20 في أي تطوير بقسم التطويرات', check: () => Math.max(state.clickDmgLevel, state.autoSmasherLevel, state.critLevel, state.coinMultLevel) >= 20, reward: 5000 }
];

const ITEMS = [];
function generateLevelsDatabase() {
    const names = [
        { name: "Floppy Disk", cat: "electronics" }, { name: "Computer Mouse", cat: "electronics" }, { name: "Gaming Keyboard", cat: "electronics" },
        { name: "Retro Headphones", cat: "electronics" }, { name: "Smart Watch", cat: "electronics" }, { name: "CRT Monitor", cat: "electronics" },
        { name: "Smart Phone", cat: "electronics" }, { name: "Graphics Card", cat: "electronics" }, { name: "Tablet PC", cat: "electronics" },
        { name: "Gaming Console (Xbox)", cat: "electronics" }, { name: "Premium Laptop", cat: "electronics" }, { name: "PlayStation 5", cat: "electronics" },
        { name: "VR Headset", cat: "electronics" }, { name: "Flying Drone", cat: "electronics" }, { name: "Quantum CPU", cat: "electronics" },
        
        { name: "Coffee Mug", cat: "household" }, { name: "Wine Glass", cat: "household" }, { name: "Dinner Plate", cat: "household" },
        { name: "Light Bulb", cat: "household" }, { name: "Glass Mirror", cat: "household" }, { name: "Window Pane", cat: "household" },
        { name: "Picture Frame", cat: "household" }, { name: "Flower Vase", cat: "household" }, { name: "Wall Clock", cat: "household" },
        { name: "Ceramic Piggy Bank", cat: "household" }, { name: "Acoustic Guitar", cat: "household" }, { name: "Electric Piano", cat: "household" },
        { name: "Table Lamp", cat: "household" }, { name: "Office Chair", cat: "household" }, { name: "Retro TV Set", cat: "household" },
        
        { name: "Wooden Pencil", cat: "wood" }, { name: "Office Stapler", cat: "wood" }, { name: "Glass Bottle", cat: "wood" },
        { name: "Soda Can", cat: "wood" }, { name: "Skateboard", cat: "wood" }, { name: "Bicycle Frame", cat: "wood" },
        { name: "Iron Anvil", cat: "wood" }, { name: "Heavy Bowling Pin", cat: "wood" }, { name: "Desktop Globe", cat: "wood" },
        { name: "Toy Car", cat: "wood" },
        
        { name: "Wooden Treasure Chest", cat: "valuables" }, { name: "Silver Chalice", cat: "valuables" }, { name: "Golden Trophy", cat: "valuables" },
        { name: "Diamond Ring", cat: "valuables" }, { name: "Ancient Relic Vase", cat: "valuables" }, { name: "Crypto Ledger Key", cat: "valuables" },
        { name: "Huge Safe Locker", cat: "valuables" }, { name: "Flawless Cut Diamond", cat: "valuables" }, { name: "Royal Gold Crown", cat: "valuables" },
        { name: "Cyber Bank Vault", cat: "valuables" }
    ];

    for (let i = 0; i < 50; i++) {
        const itemInfo = names[i] || { name: `Secret Object #${i + 1}`, cat: 'wood' };
        const maxHP = Math.round(15 * Math.pow(1.23, i + 1));
        const reward = Math.round(10 * Math.pow(1.22, i + 1));
        
        ITEMS.push({
            id: i,
            name: itemInfo.name,
            maxHP: maxHP,
            reward: reward,
            category: itemInfo.cat
        });
    }
}
generateLevelsDatabase();

// Audio Synthesizer Engine
const AudioEngine = {
    ctx: null,
    
    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },
    
    playSynth(type) {
        this.init();
        if (!this.ctx) return;
        
        const now = this.ctx.currentTime;
        
        switch (type) {
            case 'punch':
                this.playTone(150, 40, 0.12, 'triangle', 0.8);
                this.playNoise(2000, 20, 0.04, 0.3);
                break;
                
            case 'thud':
                this.playTone(110, 30, 0.2, 'sine', 0.9);
                this.playNoise(500, 40, 0.08, 0.3);
                break;
                
            case 'clink':
                this.playTone(1000, 500, 0.1, 'sine', 0.4);
                this.playNoise(8000, 1000, 0.02, 0.15);
                break;
                
            case 'chop':
                this.playTone(280, 80, 0.08, 'sawtooth', 0.5);
                this.playNoise(4000, 80, 0.06, 0.3);
                break;
                
            case 'laser':
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(900, now);
                osc.frequency.exponentialRampToValueAtTime(80, now + 0.14);
                gain.gain.setValueAtTime(0.2, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.14);
                break;
                
            case 'thunder':
                this.playTone(70, 20, 0.35, 'sawtooth', 1.0);
                this.playTone(1100, 100, 0.2, 'triangle', 0.5);
                this.playNoise(1000, 8, 0.3, 0.5);
                break;
                
            case 'golden':
                this.playTone(400, 200, 0.25, 'sine', 0.5);
                this.playTone(800, 400, 0.15, 'sine', 0.3);
                this.playNoise(6000, 150, 0.08, 0.2);
                break;
                
            case 'glass_crack':
                this.playTone(3200, 2200, 0.06, 'sine', 0.25);
                this.playNoise(9000, 3000, 0.04, 0.2);
                break;
                
            case 'glass_shatter':
                this.playTone(1800, 400, 0.25, 'sine', 0.35);
                this.playNoise(11000, 100, 0.4, 0.6);
                break;
                
            case 'explosion':
                this.playTone(90, 10, 0.45, 'sine', 1.0);
                this.playNoise(70, 5, 0.55, 0.9);
                break;
                
            case 'upgrade':
                this.playTone(261.6, 261.6, 0.08, 'sine', 0.25);
                setTimeout(() => this.playTone(329.6, 329.6, 0.08, 'sine', 0.25), 60);
                setTimeout(() => this.playTone(392.0, 392.0, 0.08, 'sine', 0.25), 120);
                setTimeout(() => this.playTone(523.3, 523.3, 0.2, 'sine', 0.35), 180);
                break;
                
            case 'coin':
                this.playTone(987.8, 987.8, 0.06, 'sine', 0.3);
                setTimeout(() => this.playTone(1318.5, 1318.5, 0.15, 'sine', 0.3), 45);
                break;
                
            case 'rage_activate':
                this.playTone(140, 350, 0.7, 'sawtooth', 0.45);
                this.playNoise(800, 80, 0.7, 0.45);
                break;
        }
    },
    
    playTone(startFreq, endFreq, duration, type, volume) {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, now);
        if (startFreq !== endFreq) {
            osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
        }
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
    },
    
    playNoise(filterFreq, filterQ, duration, volume) {
        const now = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * duration;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(filterFreq, now);
        filter.Q.setValueAtTime(filterQ, now);
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
        noise.stop(now + duration);
    }
};

// Three.js 3D Game Engine (WebGL)
const ThreeDEngine = {
    canvas: null,
    renderer: null,
    scene: null,
    camera: null,
    itemGroup: null,
    particles: [],
    raycaster: null,
    mouse: null,
    
    // Engine states
    shakeTime: 0,
    itemDamageState: 1.0,
    activeItemName: '',
    activeItemCategory: '',
    
    // Core geometries/materials cache to save memory
    materials: {},
    geometries: {},
    
    init(canvasId) {
        this.canvas = document.getElementById(canvasId);
        
        // 1. Setup Renderer
        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        
        // 2. Setup Scene & Camera
        this.scene = new THREE.Scene();
        
        this.camera = new THREE.PerspectiveCamera(45, this.canvas.clientWidth / this.canvas.clientHeight, 0.1, 100);
        this.camera.position.set(0, 0, 8);
        
        // 3. Setup Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);
        
        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(5, 8, 5);
        dirLight.castShadow = true;
        this.scene.add(dirLight);
        
        const pointLight = new THREE.PointLight(0x00d2ff, 1.2, 15);
        pointLight.position.set(0, 1, 3);
        this.scene.add(pointLight);
        this.dynamicLight = pointLight;
        
        const fillLight = new THREE.PointLight(0xff6b00, 0.6, 20);
        fillLight.position.set(-4, -2, 2);
        this.scene.add(fillLight);
        
        // 4. Group for items
        this.itemGroup = new THREE.Group();
        this.scene.add(this.itemGroup);
        
        // 5. Raycaster
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        // Build basic materials dictionary
        this.initMaterials();
        
        // Window Resize hook
        window.addEventListener('resize', () => this.resize());
        
        // Start Render Loop
        this.animate();
    },
    
    resize() {
        const width = this.canvas.parentElement.clientWidth;
        const height = this.canvas.parentElement.clientHeight;
        
        this.renderer.setSize(width, height);
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
    },
    
    initMaterials() {
        this.materials = {
            // Wood tones
            wood: new THREE.MeshStandardMaterial({ color: 0x9c6644, roughness: 0.8, metalness: 0.1 }),
            darkWood: new THREE.MeshStandardMaterial({ color: 0x4d2c18, roughness: 0.85 }),
            lightWood: new THREE.MeshStandardMaterial({ color: 0xd4a76a, roughness: 0.75 }),
            // Plastics
            plasticDark: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.1 }),
            plasticGrey: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4 }),
            plasticLight: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 }),
            plasticBlue: new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 }),
            plasticRed: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 }),
            plasticOrange: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 }),
            plasticYellow: new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.4 }),
            plasticGreen: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.4 }),
            plasticPurple: new THREE.MeshStandardMaterial({ color: 0x9333ea, roughness: 0.35 }),
            plasticPink: new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.4 }),
            // Metals
            metalSilver: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.2, metalness: 0.8 }),
            metalGold: new THREE.MeshStandardMaterial({ color: 0xffb703, roughness: 0.15, metalness: 0.9 }),
            metalCopper: new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.2, metalness: 0.85 }),
            metalRed: new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.2, metalness: 0.7 }),
            metalBlue: new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.2, metalness: 0.8 }),
            // Motherboard / Circuit
            motherboard: new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.7 }),
            motherboardBlue: new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.65 }),
            // Glow materials
            glowCyan: new THREE.MeshStandardMaterial({ color: 0x00d2ff, emissive: 0x00d2ff, emissiveIntensity: 1.5 }),
            glowRed: new THREE.MeshStandardMaterial({ color: 0xff0054, emissive: 0xff0054, emissiveIntensity: 1.55 }),
            glowOrange: new THREE.MeshStandardMaterial({ color: 0xff6b00, emissive: 0xff6b00, emissiveIntensity: 1.4 }),
            glowGreen: new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.3 }),
            glowPurple: new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0xa855f7, emissiveIntensity: 1.4 }),
            glowYellow: new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xfbbf24, emissiveIntensity: 1.2 }),
            glowPink: new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xec4899, emissiveIntensity: 1.3 }),
            glowGold: new THREE.MeshStandardMaterial({ color: 0xffb703, emissive: 0xffb703, emissiveIntensity: 1.0 }),
            // Glass
            glassWine: new THREE.MeshStandardMaterial({ color: 0xef4444, transparent: true, opacity: 0.85, roughness: 0.1 }),
            glassClear: new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, roughness: 0.05 }),
            glassBlue: new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.6, roughness: 0.05 }),
            glassGreen: new THREE.MeshStandardMaterial({ color: 0x86efac, transparent: true, opacity: 0.65, roughness: 0.05 }),
            glassAmber: new THREE.MeshStandardMaterial({ color: 0xfcd34d, transparent: true, opacity: 0.7, roughness: 0.08 }),
            // Gems
            gemDiamond: new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.8 }),
            gemRuby: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.08, metalness: 0.85, transparent: true, opacity: 0.85 }),
            gemEmerald: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.08, metalness: 0.85, transparent: true, opacity: 0.85 }),
            gemAmethyst: new THREE.MeshStandardMaterial({ color: 0x9333ea, roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.82 }),
            // Ceramic
            ceramicWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.05 }),
            ceramicBlue: new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.35, metalness: 0.05 }),
            ceramicRed: new THREE.MeshStandardMaterial({ color: 0xf87171, roughness: 0.35 }),
            ceramicGreen: new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.35 }),
        };
    },
    
    setItem(name, category, hpRatio) {
        this.activeItemName = name;
        this.activeItemCategory = category;
        this.itemDamageState = hpRatio;
        
        // Update dynamic light color per category
        if (this.dynamicLight) {
            const lightColors = {
                electronics: 0x00d2ff,   // cyan
                household: 0xff9500,      // warm orange
                wood: 0x22c55e,          // green
                valuables: 0xffb703      // gold
            };
            this.dynamicLight.color.setHex(lightColors[category] || 0x00d2ff);
        }
        
        // Rebuild 3D model if it's a new item or if we need to reveal interior
        this.buildItemModel(name, category, hpRatio);
    },
    
    buildItemModel(name, category, hpRatio) {
        // Clear children
        while (this.itemGroup.children.length > 0) {
            this.itemGroup.remove(this.itemGroup.children[0]);
        }
        
        // Reveal internal parts below 50% for electronics
        const showInterior = hpRatio <= 0.5 && category === 'electronics';
        
        if (showInterior) {
            // Draw internal green circuit board plate
            const boardGeom = new THREE.BoxGeometry(3.0, 2.2, 0.4);
            const boardMesh = new THREE.Mesh(boardGeom, this.materials.motherboard);
            boardMesh.position.set(0, 0, -0.2);
            this.itemGroup.add(boardMesh);
            
            // Draw a few microchip components
            const chipGeom = new THREE.BoxGeometry(0.6, 0.6, 0.2);
            const chipMesh = new THREE.Mesh(chipGeom, this.materials.plasticDark);
            chipMesh.position.set(-0.5, 0.3, 0.1);
            this.itemGroup.add(chipMesh);
            
            // Copper tracks (yellow cylinders)
            const trackGeom = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 4);
            const trackMesh = new THREE.Mesh(trackGeom, this.materials.metalGold);
            trackMesh.rotation.z = Math.PI / 2;
            trackMesh.position.set(0.2, -0.3, 0.05);
            this.itemGroup.add(trackMesh);
        }
        
        // Create main shell objects (slightly transparent if damaged)
        const shellMat = new THREE.MeshStandardMaterial();
        
        if (hpRatio <= 0.5) {
            shellMat.transparent = true;
            shellMat.opacity = Math.max(0.1, hpRatio * 2);
        }
        
        // Build specific shapes based on names
        switch (name) {
            case "Floppy Disk":
                const fDisk = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.0, 0.18), this.materials.plasticDark);
                const shutter = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.0, 0.2), this.materials.metalSilver);
                shutter.position.set(0.4, 1.0, 0.02);
                this.itemGroup.add(fDisk, shutter);
                break;
                
            case "Computer Mouse":
                const mouseBody = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 2.6), this.materials.plasticDark);
                mouseBody.rotation.x = -0.15;
                const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.15, 8), this.materials.glowCyan);
                wheel.rotation.z = Math.PI / 2;
                wheel.position.set(0, 0.45, -0.6);
                this.itemGroup.add(mouseBody, wheel);
                break;
                
            case "Gaming Keyboard":
                const baseBoard = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.3, 2.0), this.materials.plasticDark);
                // RGB LEDs - changes color based on damage
                const ledColor = hpRatio > 0.66 ? this.materials.glowCyan : hpRatio > 0.33 ? this.materials.glowOrange : this.materials.glowRed;
                const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.08, 1.8), ledColor);
                ledStrip.position.set(0, 0.12, 0);
                // Key rows
                const keyRow1 = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.12, 0.3), this.materials.plasticGrey);
                keyRow1.position.set(0, 0.22, 0.6);
                const keyRow2 = keyRow1.clone(); keyRow2.position.set(0, 0.22, 0.2);
                const keyRow3 = keyRow1.clone(); keyRow3.position.set(0, 0.22, -0.2);
                this.itemGroup.add(baseBoard, ledStrip, keyRow1, keyRow2, keyRow3);
                break;
                
            case "Retro Headphones":
                // Arch band
                const ringGeom = new THREE.TorusGeometry(1.5, 0.12, 8, 30, Math.PI);
                const band = new THREE.Mesh(ringGeom, this.materials.plasticDark);
                band.rotation.x = Math.PI / 2;
                band.position.y = 0.5;
                
                // Ear cups
                const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.8, 12), this.materials.plasticGrey);
                cupL.rotation.z = Math.PI / 2;
                cupL.position.set(-1.6, 0.5, 0);
                
                const cupR = cupL.clone();
                cupR.position.x = 1.6;
                this.itemGroup.add(band, cupL, cupR);
                break;
                
            case "Smart Phone":
                const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.6, 0.18), this.materials.plasticDark);
                const phoneSide = new THREE.Mesh(new THREE.BoxGeometry(1.82, 3.62, 0.12), this.materials.metalSilver);
                phoneSide.position.z = -0.03;
                if (hpRatio > 0.25) {
                    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.4), this.materials.glowOrange);
                    screen.position.set(0, 0, 0.1);
                    this.itemGroup.add(screen);
                }
                this.itemGroup.add(phoneBody, phoneSide);
                break;
                
            case "Graphics Card":
                const pcb = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.2, 0.25), this.materials.motherboard);
                const fanShield = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.0, 0.4), this.materials.plasticDark);
                fanShield.position.set(0, 0, 0.2);
                
                // 3D Fans
                const fanGeom = new THREE.CylinderGeometry(0.7, 0.7, 0.1, 16);
                const fan1 = new THREE.Mesh(fanGeom, this.materials.plasticGrey);
                fan1.rotation.x = Math.PI / 2;
                fan1.position.set(-1.0, 0, 0.4);
                
                const fan2 = fan1.clone();
                fan2.position.x = 1.0;
                this.itemGroup.add(pcb, fanShield, fan1, fan2);
                break;
                
            case "Premium Laptop":
                const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.18, 2.8), this.materials.metalSilver);
                laptopBase.position.y = -0.5;
                
                const screenLid = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.6, 0.12), this.materials.metalSilver);
                screenLid.position.set(0, 0.8, -1.3);
                screenLid.rotation.x = 0.2;
                
                if (hpRatio > 0.3) {
                    const display = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.3), this.materials.glowGreen);
                    display.position.set(0, 0.8, -1.22);
                    display.rotation.x = 0.2;
                    this.itemGroup.add(display);
                }
                // Keyboard backlight
                const kbLight = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.4), hpRatio > 0.5 ? this.materials.glowPurple : this.materials.glowRed);
                kbLight.position.set(0, -0.4, 0.5);
                kbLight.rotation.x = -Math.PI/2;
                this.itemGroup.add(laptopBase, screenLid, kbLight);
                break;
                
            case "PlayStation 5":
                // White outer curves
                const plateL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.4, 2.6), this.materials.plasticLight);
                plateL.position.set(-0.4, 0, 0);
                plateL.rotation.y = 0.05;
                plateL.rotation.z = 0.03;
                
                const plateR = plateL.clone();
                plateR.position.x = 0.4;
                plateR.rotation.y = -0.05;
                plateR.rotation.z = -0.03;
                
                // Black core body
                const psCore = new THREE.Mesh(new THREE.BoxGeometry(0.7, 4.2, 2.4), this.materials.plasticDark);
                
                // Purple LED (PS5 style)
                if (hpRatio > 0.25) {
                    const psLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.8, 2.42), this.materials.glowPurple);
                    psLed.position.set(-0.32, 0, 0);
                    this.itemGroup.add(psLed);
                }
                this.itemGroup.add(plateL, plateR, psCore);
                break;
                
            case "VR Headset":
                const visor = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.4, 1.8), this.materials.plasticDark);
                const frontLed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 1.84), this.materials.glowPink);
                frontLed.position.set(0, 0, 0.02);
                // Lenses
                const lensL = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.2, 16), this.materials.glassBlue);
                lensL.rotation.x = Math.PI/2;
                lensL.position.set(-0.6, 0, 0.9);
                const lensR = lensL.clone();
                lensR.position.x = 0.6;
                this.itemGroup.add(visor, frontLed, lensL, lensR);
                break;
                
            case "Coffee Mug":
                const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 2.0, 16), this.materials.ceramicBlue);
                const handle = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.18, 8, 24), this.materials.ceramicBlue);
                handle.position.set(1.0, 0, 0);
                const mugRim = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.1, 16), this.materials.glassClear);
                mugRim.position.y = 0.95;
                this.itemGroup.add(mugBody, handle, mugRim);
                break;
                
            case "Wine Glass":
                const glassBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.1, 1.4, 12, 1, true), this.materials.glassClear);
                glassBowl.position.y = 0.6;
                const glassStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 8), this.materials.glassClear);
                glassStem.position.y = -0.4;
                const glassFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.08, 12), this.materials.glassClear);
                glassFoot.position.y = -1.2;
                
                if (hpRatio > 0.4) {
                    const wine = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.2, 0.8, 12), this.materials.glassWine);
                    wine.position.set(0, 0.35, 0);
                    this.itemGroup.add(wine);
                }
                this.itemGroup.add(glassBowl, glassStem, glassFoot);
                break;
                
            case "Light Bulb":
                const glassSphere = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 16), this.materials.glassClear);
                glassSphere.position.y = 0.4;
                
                const screwBase = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.8, 12), this.materials.metalSilver);
                screwBase.position.y = -0.8;
                
                if (hpRatio > 0.2) {
                    const filament = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.6, 0.1), this.materials.metalGold);
                    filament.position.y = 0.4;
                    this.itemGroup.add(filament);
                }
                this.itemGroup.add(glassSphere, screwBase);
                break;
                
            case "Glass Mirror":
                const wFrame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.8, 0.25), this.materials.wood);
                const surface = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.4), this.materials.glowCyan);
                surface.position.set(0, 0, 0.14);
                this.itemGroup.add(wFrame, surface);
                break;
                
            case "Window Pane":
                const wBorder = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.6, 0.25), this.materials.plasticGrey);
                const pane1 = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), this.materials.glassClear);
                pane1.position.set(-0.8, 0.8, 0.05);
                
                const pane2 = pane1.clone(); pane2.position.set(0.8, 0.8, 0.05);
                const pane3 = pane1.clone(); pane3.position.set(-0.8, -0.8, 0.05);
                const pane4 = pane1.clone(); pane4.position.set(0.8, -0.8, 0.05);
                
                this.itemGroup.add(wBorder, pane1, pane2, pane3, pane4);
                break;
                
            case "Ceramic Piggy Bank":
                const pigBody = new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 16), this.materials.plasticPink);
                pigBody.scale.set(1.3, 1.0, 1.0);
                const nose = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 8), this.materials.ceramicRed);
                nose.rotation.z = Math.PI / 2;
                nose.position.set(-1.4, 0, 0);
                // Coin slot on top
                const slot = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.08), this.materials.plasticDark);
                slot.position.set(0, 1.28, 0);
                this.itemGroup.add(pigBody, nose, slot);
                break;

            case "Wooden Treasure Chest":
                const boxBase = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.6, 2.0), this.materials.darkWood);
                boxBase.position.y = -0.4;
                
                const boxLid = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 3.0, 12, 1, false, 0, Math.PI), this.materials.wood);
                boxLid.rotation.z = Math.PI / 2;
                boxLid.position.set(0, 0.4, 0);
                
                const lockPl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.1), this.materials.metalGold);
                lockPl.position.set(0, 0.1, 1.02);
                
                this.itemGroup.add(boxBase, boxLid, lockPl);
                break;
                
            case "Golden Trophy":
                const cup = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.5, 1.8, 16), this.materials.metalGold);
                cup.position.y = 0.5;
                const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.8, 8), this.materials.metalGold);
                stem.position.y = -0.8;
                const tBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 1.6), this.materials.darkWood);
                tBase.position.y = -1.5;
                this.itemGroup.add(cup, stem, tBase);
                break;
                
            case "Diamond Ring":
                const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.12, 8, 24), this.materials.metalGold);
                const diamond = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), this.materials.gemAmethyst);
                diamond.position.set(0, 1.3, 0);
                // Small side gems
                const sideGem1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.25, 0), this.materials.gemRuby);
                sideGem1.position.set(-0.5, 1.1, 0);
                const sideGem2 = sideGem1.clone();
                sideGem2.position.x = 0.5;
                this.itemGroup.add(ring, diamond, sideGem1, sideGem2);
                break;
                
            case "Huge Safe Locker":
                const cabinet = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.4, 2.8), this.materials.plasticDark);
                const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.15, 16), this.materials.metalGold);
                dial.rotation.x = Math.PI / 2;
                dial.position.set(0, 0, 1.42);
                this.itemGroup.add(cabinet, dial);
                break;
                
            case "Flawless Cut Diamond":
                const bigGem = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 1), this.materials.gemEmerald);
                const gemGlow = new THREE.Mesh(new THREE.IcosahedronGeometry(1.9, 1), this.materials.glowGreen);
                gemGlow.material = gemGlow.material.clone();
                gemGlow.material.transparent = true;
                gemGlow.material.opacity = 0.15;
                this.itemGroup.add(bigGem, gemGlow);
                break;
                
            case "Royal Gold Crown":
                const bandC = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.6, 16, 1, true), this.materials.metalGold);
                const spike1 = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.0, 4), this.materials.metalGold);
                spike1.position.set(-1.0, 0.6, 0);
                const spike2 = spike1.clone(); spike2.position.set(0, 0.8, 0);
                const spike3 = spike1.clone(); spike3.position.set(1.0, 0.6, 0);
                // Crown jewels
                const jewel1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), this.materials.gemRuby);
                jewel1.position.set(-0.85, 0.1, 1.2);
                const jewel2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), this.materials.gemEmerald);
                jewel2.position.set(0, 0.1, 1.28);
                const jewel3 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), this.materials.gemAmethyst);
                jewel3.position.set(0.85, 0.1, 1.2);
                this.itemGroup.add(bandC, spike1, spike2, spike3, jewel1, jewel2, jewel3);
                break;
                
            case "Cyber Bank Vault":
                const door = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.4, 24), this.materials.metalSilver);
                door.rotation.x = Math.PI / 2;
                const lockRing = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.1, 8, 16), this.materials.metalGold);
                lockRing.position.set(0, 0, 0.22);
                const lockRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.06, 8, 16), this.materials.metalCopper);
                lockRing2.position.set(0, 0, 0.22);
                const vaultGlow = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.05, 24), this.materials.glowOrange);
                vaultGlow.rotation.x = Math.PI / 2;
                vaultGlow.position.z = 0.22;
                this.itemGroup.add(door, lockRing, lockRing2, vaultGlow);
                break;
                
            default:
                // Generic wooden cube
                const genericBox = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.5, 2.5), this.materials.wood);
                this.itemGroup.add(genericBox);
                break;
        }
        
        // Add crack line meshes overlays if item is damaged
        if (hpRatio < 1.0 && hpRatio > 0.0) {
            this.add3DCracks(hpRatio);
        }
    },
    
    add3DCracks(hpRatio) {
        // Draw physical black crack lines slightly in front of the item
        const crackMat = new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 3 });
        const numCracks = Math.floor((1 - hpRatio) * 6) + 1;
        
        for (let k = 0; k < numCracks; k++) {
            const points = [];
            const originX = (Math.random() - 0.5) * 1.5;
            const originY = (Math.random() - 0.5) * 1.5;
            
            points.push(new THREE.Vector3(originX, originY, 1.6));
            
            let cx = originX;
            let cy = originY;
            
            for (let i = 0; i < 4; i++) {
                cx += (Math.random() - 0.5) * 0.5;
                cy += (Math.random() - 0.5) * 0.5;
                points.push(new THREE.Vector3(cx, cy, 1.6));
            }
            
            const geom = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(geom, crackMat);
            this.itemGroup.add(line);
        }
    },
    
    spawnParticles(x, y, z, count, particleType, colorHex) {
        const pColor = colorHex ? parseInt(colorHex.replace('#', '0x')) : 0x9c6644;
        const mat = new THREE.MeshStandardMaterial({ 
            color: pColor, 
            roughness: 0.3,
            emissive: particleType === 'neon' || particleType === 'lightning' ? pColor : 0x000000,
            emissiveIntensity: 1.0
        });
        
        // Use small geometries for debris
        let geom;
        if (particleType === 'neon' || particleType === 'lightning') {
            geom = new THREE.BoxGeometry(0.04, 0.4, 0.04);
        } else {
            geom = new THREE.BoxGeometry(0.15, 0.15, 0.15);
        }
        
        for (let i = 0; i < count; i++) {
            const mesh = new THREE.Mesh(geom, mat);
            mesh.position.set(x + (Math.random()-0.5)*0.3, y + (Math.random()-0.5)*0.3, z + (Math.random()-0.5)*0.3);
            this.scene.add(mesh);
            
            // Random direction vectors
            const angle = Math.random() * Math.PI * 2;
            const force = 3 + Math.random() * 6;
            
            this.particles.push({
                mesh: mesh,
                vx: Math.cos(angle) * force * 0.8,
                vy: Math.sin(angle) * force * 0.8 + 2.0, // Upward bump
                vz: (Math.random() - 0.5) * force * 0.8,
                rotX: (Math.random() - 0.5) * 0.3,
                rotY: (Math.random() - 0.5) * 0.3,
                life: 1.0,
                decay: 0.8 + Math.random() * 1.0 // life decay rate
            });
        }
    },
    
    triggerShake(amount) {
        this.shakeTime = amount * 0.02; // Translate hit force to shake time
    },
    
    animate() {
        requestAnimationFrame(() => this.animate());
        this.update();
        this.renderer.render(this.scene, this.camera);
    },
    
    update() {
        const dt = 0.016; // Assumed 60fps dt
        
        // 1. Update Debris Particles Physics
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life -= p.decay * dt;
            
            p.mesh.position.x += p.vx * dt;
            p.mesh.position.y += p.vy * dt;
            p.mesh.position.z += p.vz * dt;
            
            p.vy -= 9.8 * dt; // Gravity pull down
            
            p.mesh.rotation.x += p.rotX;
            p.mesh.rotation.y += p.rotY;
            
            // Floor Collision (bounce)
            const floorLevel = -2.6;
            if (p.mesh.position.y < floorLevel) {
                p.mesh.position.y = floorLevel;
                p.vy = -p.vy * 0.45; // Reflect and lose energy
                p.vx *= 0.7; // Friction
                p.vz *= 0.7;
            }
            
            // Fade and Scale down
            p.mesh.scale.setScalar(Math.max(0, p.life));
            
            // Cleanup dead debris
            if (p.life <= 0 || p.mesh.position.y < -6) {
                this.scene.remove(p.mesh);
                p.mesh.geometry.dispose();
                p.mesh.material.dispose();
                this.particles.splice(i, 1);
            }
        }
        
        // 2. Continuous rotation of active 3D item for premium vibe
        if (this.itemGroup) {
            // Very slow idle spin
            this.itemGroup.rotation.y += 0.004;
            
            // Apply impact shake offset
            if (this.shakeTime > 0) {
                this.shakeTime -= dt;
                const offsetScale = 0.15;
                this.itemGroup.position.set(
                    (Math.random() - 0.5) * offsetScale,
                    (Math.random() - 0.5) * offsetScale,
                    (Math.random() - 0.5) * offsetScale
                );
            } else {
                this.itemGroup.position.set(0, 0, 0);
            }
        }
    },
    
    // Project mouse click to 3D world space
    raycastHit(clientX, clientY) {
        const rect = this.canvas.getBoundingClientRect();
        
        // Calculate standardized device coordinates (-1 to +1)
        this.mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        
        this.raycaster.setFromCamera(this.mouse, this.camera);
        
        // Test intersection against all meshes in the group
        const intersects = this.raycaster.intersectObjects(this.itemGroup.children, true);
        
        if (intersects.length > 0) {
            // Return hit point and true
            return {
                hit: true,
                point: intersects[0].point
            };
        }
        
        // Return center fallback if missed mesh but clicked canvas
        return {
            hit: false,
            point: new THREE.Vector3(0, 0, 1.2) // Near face
        };
    }
};

// Core Game Loop & Interactions
const Game = {
    hp: 100,
    maxHP: 100,
    dpsTimer: null,
    
    init() {
        // Initialize 3D Engine
        ThreeDEngine.init('game-canvas');
        this.setupEventHandlers();
        
        // Load save data (or initialize new)
        this.load();
        
        // Start Auto DPS Loop
        this.startDPSLoop();
    },
    
    setupEventHandlers() {
        const cContainer = document.getElementById('canvas-container');
        
        // Canvas mouse down hit listener
        cContainer.addEventListener('mousedown', (e) => {
            const clickX = e.clientX;
            const clickY = e.clientY;
            
            // Call Raycaster to find 3D point
            const rayResult = ThreeDEngine.raycastHit(clickX, clickY);
            
            // Map 3D point back to 2D screen client coordinates for damage popup
            const rect = cContainer.getBoundingClientRect();
            const localX = clickX - rect.left;
            const localY = clickY - rect.top;
            
            this.smash(localX, localY, rayResult.point, false);
            this.animateCursorStrike(clickX, clickY);
        });
        
        // Language Toggle button click
        document.getElementById('btn-lang').addEventListener('click', () => {
            state.lang = state.lang === 'en' ? 'ar' : 'en';
            this.updateLanguageUI();
            this.updateStoreUI();
            this.save();
        });
        
        // Tab links toggle
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.getAttribute('data-tab');
                
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                document.getElementById(tabId).classList.add('active');
            });
        });
        
        // Upgrades purchase event bindings
        document.getElementById('btn-buy-click-dmg').addEventListener('click', () => this.buyUpgrade('clickDamage'));
        document.getElementById('btn-buy-auto-smasher').addEventListener('click', () => this.buyUpgrade('autoSmasher'));
        document.getElementById('btn-buy-crit').addEventListener('click', () => this.buyUpgrade('critChance'));
        document.getElementById('btn-buy-coin').addEventListener('click', () => this.buyUpgrade('coinMult'));
        
        // File upload: Image
        document.getElementById('upload-img').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                const texture = new THREE.TextureLoader().load(ev.target.result);
                const aspect = 1.0; // Will update after load
                texture.onUpdate = () => {};
                
                // Create a plaque with the image
                const mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.3 });
                
                // Clear scene
                while (ThreeDEngine.itemGroup.children.length > 0) {
                    ThreeDEngine.itemGroup.remove(ThreeDEngine.itemGroup.children[0]);
                }
                
                const plaque = new THREE.Mesh(new THREE.BoxGeometry(3.5, 2.6, 0.25), mat);
                const frame = new THREE.Mesh(new THREE.BoxGeometry(3.7, 2.8, 0.2), ThreeDEngine.materials.darkWood);
                frame.position.z = -0.12;
                ThreeDEngine.itemGroup.add(frame, plaque);
                
                // Custom item state
                this.maxHP = Math.round(50 * Math.pow(1.2, state.level));
                this.hp = this.maxHP;
                document.getElementById('level-name').innerText = `🖼️ ${file.name.replace(/\.[^.]+$/, '')}`;
                this.updateHPBar();
                
                // Show badge
                const hint = document.querySelector('.interaction-hints');
                let badge = document.querySelector('.custom-item-badge');
                if (!badge) {
                    badge = document.createElement('div');
                    badge.className = 'custom-item-badge';
                    hint.appendChild(badge);
                }
                badge.innerText = '📁 Custom Image Loaded!';
            };
            reader.readAsDataURL(file);
            e.target.value = '';
        });
        
        // File upload: GLTF/GLB
        document.getElementById('upload-gltf').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const url = URL.createObjectURL(file);
            const loader = new THREE.GLTFLoader();
            
            loader.load(url, (gltf) => {
                // Clear scene
                while (ThreeDEngine.itemGroup.children.length > 0) {
                    ThreeDEngine.itemGroup.remove(ThreeDEngine.itemGroup.children[0]);
                }
                
                const model = gltf.scene;
                
                // Auto-center and scale
                const box = new THREE.Box3().setFromObject(model);
                const center = box.getCenter(new THREE.Vector3());
                const size = box.getSize(new THREE.Vector3());
                const maxDim = Math.max(size.x, size.y, size.z);
                const scale = 3.5 / maxDim;
                
                model.scale.setScalar(scale);
                model.position.sub(center.multiplyScalar(scale));
                
                ThreeDEngine.itemGroup.add(model);
                URL.revokeObjectURL(url);
                
                // Custom item state
                this.maxHP = Math.round(100 * Math.pow(1.2, state.level));
                this.hp = this.maxHP;
                document.getElementById('level-name').innerText = `📦 ${file.name.replace(/\.[^.]+$/, '')}`;
                this.updateHPBar();
                
                // Show badge
                const hint = document.querySelector('.interaction-hints');
                let badge = document.querySelector('.custom-item-badge');
                if (!badge) {
                    badge = document.createElement('div');
                    badge.className = 'custom-item-badge';
                    hint.appendChild(badge);
                }
                badge.innerText = '📦 Custom 3D Model Loaded!';
            }, undefined, (err) => {
                console.error('GLTF load error:', err);
                showToast(state.lang === 'ar' ? 'فشل تحميل الموديل. استخدم ملف .glb مستقل.' : 'Failed to load 3D model. Please use a standalone .glb file.', 'error');
            });
            e.target.value = '';
        });
        
        // Reset Progress button
        document.getElementById('btn-reset-game').addEventListener('click', () => {
            const isAr = state.lang === 'ar';
            showConfirm(
                isAr ? '⚠️ تحذير!' : '⚠️ Warning!',
                isAr ? 'هل أنت متأكد من مسح كل تقدمك؟ هذا لا يمكن التراجع عنه!' : 'Are you sure you want to reset ALL progress? This cannot be undone!',
                isAr ? 'نعم، امسح كل شيء' : 'Yes, Reset Everything',
                isAr ? 'إلغاء' : 'Cancel',
                () => {
                    state = {
                        lang: state.lang,
                        coins: 0,
                        level: 0,
                        maxUnlockedLevel: 0,
                        clickDmgLevel: 1,
                        autoSmasherLevel: 0,
                        critLevel: 0,
                        coinMultLevel: 1,
                        equippedSkin: 'fist',
                        unlockedSkins: ['fist'],
                        rageMeter: 0,
                        totalClicks: 0,
                        totalDamage: 0,
                        totalGold: 0,
                        levelsCompleted: 0,
                        achievements: {}
                    };
                    this.save();
                    this.finishInitialization();
                    AudioEngine.playSynth('glass_shatter');
                    showToast(isAr ? 'تم مسح كل التقدم!' : 'Progress has been reset!', 'info');
                }
            );
        });
    },
    
    updateLanguageUI() {
        const strings = TRANSLATIONS[state.lang];
        const container = document.getElementById('game-container');
        
        // Apply Direction class
        if (state.lang === 'ar') {
            container.classList.add('rtl');
            document.getElementById('btn-lang').innerText = "EN";
        } else {
            container.classList.remove('rtl');
            document.getElementById('btn-lang').innerText = "AR";
        }
        
        // Update Static texts
        document.getElementById('logo-text').innerHTML = `${strings.title}<span class="pulse-dot">!</span>`;
        document.getElementById('lbl-rage').innerText = strings.rage_label;
        document.getElementById('lbl-hint').innerText = strings.lbl_hint;
        
        // Update tab names
        document.getElementById('tab-btn-upgrades').innerHTML = `<span class="tab-icon">⚙️</span> ${strings.tab_upgrades}`;
        document.getElementById('tab-btn-skins').innerHTML = `<span class="tab-icon">🔨</span> ${strings.tab_skins}`;
        document.getElementById('tab-btn-levels').innerHTML = `<span class="tab-icon">🗺️</span> ${strings.tab_levels}`;
        document.getElementById('tab-btn-achievements').innerHTML = `<span class="tab-icon">🏆</span> ${strings.tab_achievements}`;
        
        // Tab headings
        document.getElementById('sec-upgrades').innerText = strings.sec_upgrades;
        document.getElementById('sec-skins').innerText = strings.sec_skins;
        document.getElementById('sec-levels').innerText = strings.sec_levels;
        document.getElementById('sec-achievements').innerText = strings.sec_achievements;
        
        // Upgrade Card Texts
        document.getElementById('lbl-up-click-title').innerText = strings.up_click_title;
        document.getElementById('lbl-up-click-desc').innerText = strings.up_click_desc;
        
        document.getElementById('lbl-up-auto-title').innerText = strings.up_auto_title;
        document.getElementById('lbl-up-auto-desc').innerText = strings.up_auto_desc;
        
        document.getElementById('lbl-up-crit-title').innerText = strings.up_crit_title;
        document.getElementById('lbl-up-crit-desc').innerText = strings.up_crit_desc;
        
        document.getElementById('lbl-up-coin-title').innerText = strings.up_coin_title;
        document.getElementById('lbl-up-coin-desc').innerText = strings.up_coin_desc;
        
        // Upload section labels
        if (strings.lbl_upload_title) {
            const uploadTitle = document.getElementById('lbl-upload-title');
            const uploadDesc = document.getElementById('lbl-upload-desc');
            const btnGltf = document.getElementById('btn-upload-gltf');
            const btnImg = document.getElementById('btn-upload-img');
            const btnReset = document.getElementById('btn-reset-game');
            if (uploadTitle) uploadTitle.innerText = strings.lbl_upload_title;
            if (uploadDesc) uploadDesc.innerText = strings.lbl_upload_desc;
            if (btnGltf) btnGltf.innerText = strings.btn_upload_gltf;
            if (btnImg) btnImg.innerText = strings.btn_upload_img;
            if (btnReset) btnReset.innerText = strings.btn_reset;
        }
        
        // Trigger level name update (in localized form)
        this.updateHPBar();
    },
    
    getDmg() {
        const skinBonus = SKINS[state.equippedSkin].bonusDmg;
        const upgradeDmg = (state.clickDmgLevel - 1) * UPGRADES.clickDamage.dmgPerLevel;
        let baseDmg = 1 + upgradeDmg + skinBonus;
        
        if (state.rageMeter >= 100) {
            baseDmg *= 4;
        }
        return baseDmg;
    },
    
    getDPS() {
        const upgradeDPS = state.autoSmasherLevel * UPGRADES.autoSmasher.dpsPerLevel;
        let baseDPS = upgradeDPS;
        if (state.rageMeter >= 100) {
            baseDPS *= 4;
        }
        return baseDPS;
    },
    
    getCoinMult() {
        const skinBonus = SKINS[state.equippedSkin].bonusCoins / 100;
        const upgradeBonus = (state.coinMultLevel - 1) * UPGRADES.coinMult.multPerLevel;
        return 1 + upgradeBonus + skinBonus;
    },
    
    getCritRate() {
        const skinBonus = SKINS[state.equippedSkin].critChance;
        const upgradeBonus = state.critLevel * UPGRADES.critChance.critPerLevel;
        return upgradeBonus + skinBonus;
    },
    
    smash(screenX, screenY, point3D, isAuto = false) {
        if (this.hp <= 0) return;
        
        const critRoll = Math.random() * 100;
        const isCrit = !isAuto && (critRoll < this.getCritRate());
        
        let dmg = this.getDmg();
        if (isCrit) dmg *= 3;
        
        this.hp = Math.max(0, this.hp - dmg);
        state.totalDamage += dmg;
        if (!isAuto) state.totalClicks++;
        
        // Add rage
        if (!isAuto && state.rageMeter < 100) {
            state.rageMeter = Math.min(100, state.rageMeter + (isCrit ? 3.5 : 1.2));
            this.updateRageUI();
            if (state.rageMeter >= 100) {
                this.activateRageMode();
            }
        }
        
        // 3D Impact shake
        ThreeDEngine.triggerShake(isCrit ? 22 : 8);
        
        // Sound synths
        const skin = SKINS[state.equippedSkin];
        if (!isAuto) {
            AudioEngine.playSynth(skin.hitSound);
            if (this.hp > 0 && Math.random() < 0.2) {
                AudioEngine.playSynth('glass_crack');
            }
        }
        
        // 3D Particles
        ThreeDEngine.spawnParticles(point3D.x, point3D.y, point3D.z, isCrit ? 25 : 10, skin.particle, skin.color);
        
        // Float damage popup text
        this.spawnFloatingText(screenX, screenY, `-${dmg}`, isCrit ? 'critical' : (isAuto ? 'dps-tick' : ''));
        
        // Update HP UI
        this.updateHPBar();
        
        // Check broke
        if (this.hp <= 0) {
            this.breakItem();
        }
    },
    
    breakItem() {
        const item = ITEMS[state.level];
        
        // Explosive sounds
        AudioEngine.playSynth(item.category === 'household' ? 'glass_shatter' : 'explosion');
        
        // Heavy explosion 3D debris
        ThreeDEngine.spawnParticles(0, 0, 0, 45, SKINS[state.equippedSkin].particle);
        
        // Gold multiplier
        const reward = Math.round(item.reward * this.getCoinMult());
        this.addCoins(reward);
        
        state.levelsCompleted++;
        
        if (state.level === state.maxUnlockedLevel && state.maxUnlockedLevel < 49) {
            state.maxUnlockedLevel++;
        }
        
        this.checkAchievements();
        this.save();
        
        // Progress level
        let nextLvl = state.level + 1;
        if (nextLvl > 49) nextLvl = 49;
        this.loadLevel(nextLvl);
    },
    
    loadLevel(lvlIndex) {
        state.level = lvlIndex;
        const item = ITEMS[state.level];
        
        this.maxHP = item.maxHP;
        this.hp = item.maxHP;
        
        // Update 3D Engine target mesh
        ThreeDEngine.setItem(item.name, item.category, 1.0);
        
        // Localized name string resolution
        let displayName = item.name;
        if (state.lang === 'ar' && ITEM_NAMES_AR[item.name]) {
            displayName = ITEM_NAMES_AR[item.name];
        }
        
        const strings = TRANSLATIONS[state.lang];
        document.getElementById('level-name').innerText = `${strings.level_prefix} ${lvlIndex + 1}: ${displayName}`;
        
        this.updateHPBar();
        this.updateStoreUI();
        this.save();
    },
    
    addCoins(amount) {
        state.coins += amount;
        state.totalGold += amount;
        
        document.getElementById('coin-count').innerText = state.coins.toLocaleString();
        
        const display = document.getElementById('coin-display');
        display.style.transform = 'scale(1.18)';
        setTimeout(() => display.style.transform = 'scale(1.0)', 100);
        
        AudioEngine.playSynth('coin');
    },
    
    updateHPBar() {
        const ratio = this.hp / this.maxHP;
        document.getElementById('hp-bar').style.width = `${ratio * 100}%`;
        document.getElementById('hp-text').innerText = `${Math.round(this.hp)} / ${this.maxHP} HP`;
        
        let displayName = ITEMS[state.level].name;
        if (state.lang === 'ar' && ITEM_NAMES_AR[displayName]) {
            displayName = ITEM_NAMES_AR[displayName];
        }
        const strings = TRANSLATIONS[state.lang];
        document.getElementById('level-name').innerText = `${strings.level_prefix} ${state.level + 1}: ${displayName}`;
        
        ThreeDEngine.setItem(ITEMS[state.level].name, ITEMS[state.level].category, ratio);
    },
    
    updateRageUI() {
        document.getElementById('rage-bar').style.width = `${state.rageMeter}%`;
    },
    
    activateRageMode() {
        AudioEngine.playSynth('rage_activate');
        
        const container = document.getElementById('rage-container');
        container.classList.add('rage-active-pulse');
        
        const flash = document.getElementById('screen-flash');
        flash.style.opacity = '0.7';
        setTimeout(() => flash.style.opacity = '0', 250);
        
        let timer = setInterval(() => {
            state.rageMeter -= 10;
            this.updateRageUI();
            
            if (state.rageMeter <= 0) {
                state.rageMeter = 0;
                clearInterval(timer);
                container.classList.remove('rage-active-pulse');
            }
        }, 1000);
    },
    
    startDPSLoop() {
        if (this.dpsTimer) clearInterval(this.dpsTimer);
        
        this.dpsTimer = setInterval(() => {
            const dps = this.getDPS();
            if (dps > 0 && this.hp > 0) {
                // Auto hits target center in 3D
                this.smash(
                    CanvasEngine?.width / 2 || 200, 
                    CanvasEngine?.height / 2 || 200, 
                    new THREE.Vector3((Math.random()-0.5)*0.5, (Math.random()-0.5)*0.5, 1.2), 
                    true
                );
            }
            
            const strings = TRANSLATIONS[state.lang];
            document.getElementById('level-dps').innerText = `${strings.dps_prefix}: ${dps}`;
        }, 1000);
    },
    
    buyUpgrade(key) {
        const u = UPGRADES[key];
        let lvl = 0;
        
        if (key === 'clickDamage') lvl = state.clickDmgLevel;
        else if (key === 'autoSmasher') lvl = state.autoSmasherLevel;
        else if (key === 'critChance') lvl = state.critLevel;
        else if (key === 'coinMult') lvl = state.coinMultLevel;
        
        const cost = Math.round(u.baseCost * Math.pow(u.costMult, lvl));
        
        if (state.coins >= cost) {
            state.coins -= cost;
            
            if (key === 'clickDamage') state.clickDmgLevel++;
            else if (key === 'autoSmasher') state.autoSmasherLevel++;
            else if (key === 'critChance') state.critLevel++;
            else if (key === 'coinMult') state.coinMultLevel++;
            
            AudioEngine.playSynth('upgrade');
            document.getElementById('coin-count').innerText = state.coins.toLocaleString();
            
            this.checkAchievements();
            this.updateStoreUI();
            this.save();
        }
    },
    
    updateStoreUI() {
        const strings = TRANSLATIONS[state.lang];
        
        // 1. Upgrades Cost Update
        const upKeys = ['clickDamage', 'autoSmasher', 'critChance', 'coinMult'];
        const upLevels = [state.clickDmgLevel, state.autoSmasherLevel, state.critLevel, state.coinMultLevel];
        const upDoms = {
            clickDamage: { cost: 'up-click-cost', level: 'up-click-lvl', button: 'btn-buy-click-dmg' },
            autoSmasher: { cost: 'up-auto-cost', level: 'up-auto-lvl', button: 'btn-buy-auto-smasher' },
            critChance: { cost: 'up-crit-cost', level: 'up-crit-lvl', button: 'btn-buy-crit' },
            coinMult: { cost: 'up-coin-cost', level: 'up-coin-lvl', button: 'btn-buy-coin' }
        };
        
        upKeys.forEach((key, index) => {
            const u = UPGRADES[key];
            const lvl = upLevels[index];
            const cost = Math.round(u.baseCost * Math.pow(u.costMult, lvl));
            
            document.getElementById(upDoms[key].cost).innerText = cost.toLocaleString();
            document.getElementById(upDoms[key].level).innerText = `${strings.level_prefix} ${lvl}`;
            
            const btn = document.getElementById(upDoms[key].button);
            btn.disabled = (state.coins < cost);
        });
        
        // 2. Render Skins Grid
        const skinsGrid = document.getElementById('skins-grid');
        skinsGrid.innerHTML = '';
        
        Object.keys(SKINS).forEach(id => {
            const s = SKINS[id];
            const isUnlocked = state.unlockedSkins.includes(id);
            const isEquipped = state.equippedSkin === id;
            
            const card = document.createElement('div');
            card.className = `skin-card ${isUnlocked ? 'unlocked' : ''} ${isEquipped ? 'equipped' : ''}`;
            
            let btnLabel = '';
            if (isEquipped) {
                btnLabel = strings.buy_equipped;
            } else if (isUnlocked) {
                btnLabel = strings.buy_equip;
            } else {
                btnLabel = `🪙 ${s.cost.toLocaleString()}`;
            }
            
            const skinName = state.lang === 'ar' ? s.name_ar : s.name_en;
            const bonusText = state.lang === 'ar' 
                ? `+${s.bonusDmg} ضرر / ${s.critChance}% قاضية`
                : `+${s.bonusDmg} DMG / ${s.critChance}% CRIT`;
            
            card.innerHTML = `
                <div class="skin-icon">${s.emoji}</div>
                <div class="skin-name">${skinName}</div>
                <div class="skin-bonus">${bonusText}</div>
                <button class="skin-status-btn">${btnLabel}</button>
            `;
            
            card.addEventListener('click', () => this.handleSkinClick(id));
            skinsGrid.appendChild(card);
        });
        
        // 3. Render Levels List
        const levelsGrid = document.getElementById('levels-grid');
        levelsGrid.innerHTML = '';
        
        const complText = state.lang === 'ar'
            ? `${state.maxUnlockedLevel} / 50 ${strings.completed_suffix}`
            : `${state.maxUnlockedLevel} / 50 ${strings.completed_suffix}`;
            
        document.getElementById('levels-completed-text').innerText = complText;
        
        for (let i = 0; i < 50; i++) {
            const isLocked = i > state.maxUnlockedLevel;
            const isActive = i === state.level;
            const isCompleted = i < state.maxUnlockedLevel;
            
            const card = document.createElement('div');
            card.className = `level-card ${isLocked ? 'locked' : ''} ${isActive ? 'active-level' : ''} ${isCompleted ? 'completed' : ''}`;
            
            if (isLocked) {
                card.innerHTML = `<span class="level-lock-icon">🔒</span><span class="level-num">${i + 1}</span>`;
            } else {
                card.innerHTML = `<span class="level-num">${i + 1}</span>`;
                card.addEventListener('click', () => {
                    this.loadLevel(i);
                });
            }
            levelsGrid.appendChild(card);
        }
        
        // 4. Render Achievements
        const achList = document.getElementById('achievements-list');
        achList.innerHTML = '';
        
        ACHIEVEMENTS_CONFIG.forEach(a => {
            const completed = !!state.achievements[a.id];
            
            const card = document.createElement('div');
            card.className = `ach-card ${completed ? 'completed' : ''}`;
            
            const title = state.lang === 'ar' ? a.title_ar : a.title_en;
            const desc = state.lang === 'ar' ? a.desc_ar : a.desc_en;
            
            card.innerHTML = `
                <div class="ach-details">
                    <h3>${title}</h3>
                    <p>${desc}</p>
                </div>
                ${completed ? '<span class="ach-completed-check">✓</span>' : `<span class="ach-reward">🪙 ${a.reward}</span>`}
            `;
            
            achList.appendChild(card);
        });
    },
    
    handleSkinClick(skinId) {
        const s = SKINS[skinId];
        const isUnlocked = state.unlockedSkins.includes(skinId);
        
        if (isUnlocked) {
            state.equippedSkin = skinId;
            AudioEngine.playSynth('upgrade');
        } else {
            if (state.coins >= s.cost) {
                state.coins -= s.cost;
                state.unlockedSkins.push(skinId);
                state.equippedSkin = skinId;
                AudioEngine.playSynth('upgrade');
            }
        }
        
        this.updateStoreUI();
        this.save();
    },
    
    checkAchievements() {
        ACHIEVEMENTS_CONFIG.forEach(a => {
            if (!state.achievements[a.id] && a.check()) {
                state.achievements[a.id] = true;
                this.addCoins(a.reward);
                const flash = document.getElementById('screen-flash');
                flash.style.opacity = '0.35';
                setTimeout(() => flash.style.opacity = '0', 200);
            }
        });
    },
    
    spawnFloatingText(x, y, text, typeClass) {
        const p = document.createElement('div');
        p.className = `floating-damage ${typeClass}`;
        p.innerText = text;
        p.style.left = `${x}px`;
        p.style.top = `${y}px`;
        
        const container = document.getElementById('canvas-container');
        container.appendChild(p);
        
        setTimeout(() => p.remove(), 800);
    },
    
    animateCursorStrike(clientX, clientY) {
        const emoji = SKINS[state.equippedSkin].emoji;
        const tool = document.createElement('div');
        tool.className = 'cursor-tool strike';
        tool.innerText = emoji;
        tool.style.left = `${clientX}px`;
        tool.style.top = `${clientY}px`;
        
        document.body.appendChild(tool);
        setTimeout(() => tool.remove(), 120);
    },
    
    // Serialization
    save() {
        const dataStr = JSON.stringify(state);
        if (window.pywebview && window.pywebview.api) {
            window.pywebview.api.save_game(dataStr).then(res => {
                if (res && !res.success) console.error("Python Save Error:", res.error);
            });
        } else {
            localStorage.setItem('break_it_save_data_3d', dataStr);
        }
    },
    
    load() {
        if (window.pywebview && window.pywebview.api) {
            window.pywebview.api.load_game().then(data => {
                if (data) {
                    state = { ...state, ...data };
                }
                this.finishInitialization();
            });
        } else {
            try {
                const data = localStorage.getItem('break_it_save_data_3d');
                if (data) {
                    state = { ...state, ...JSON.parse(data) };
                }
            } catch(e) {
                console.error(e);
            }
            this.finishInitialization();
        }
    },
    
    finishInitialization() {
        document.getElementById('coin-count').innerText = state.coins.toLocaleString();
        this.updateLanguageUI();
        this.loadLevel(state.level);
    }
};

// Start
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        Game.init();
    }, 120);
});