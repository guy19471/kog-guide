// 主应用逻辑

// ========== 搜索功能 ==========
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (!query) {
            searchResults.classList.remove('active');
            return;
        }

        const results = searchHeroes(query);
        if (results.length === 0) {
            searchResults.innerHTML = '<div style="padding:1rem;text-align:center;color:#a0a0a0">未找到相关英雄</div>';
        } else {
            searchResults.innerHTML = results.map(h => `
                <div class="search-result-item" onclick="showHeroDetail(${h.id})">
                    <div class="result-info">
                        <div class="result-name">${h.name}</div>
                        <div class="result-role">${h.role} · ${h.tips}</div>
                    </div>
                </div>
            `).join('');
        }
        searchResults.classList.add('active');
    });

    searchInput.addEventListener('blur', () => {
        setTimeout(() => searchResults.classList.remove('active'), 200);
    });
}

// ========== 职业统计 ==========
function updateRoleCounts() {
    document.getElementById('fighter-count').textContent = `${getRoleCount('战士')} 位英雄`;
    document.getElementById('assassin-count').textContent = `${getRoleCount('刺客')} 位英雄`;
    document.getElementById('mage-count').textContent = `${getRoleCount('法师')} 位英雄`;
    document.getElementById('tank-count').textContent = `${getRoleCount('坦克')} 位英雄`;
    document.getElementById('marksman-count').textContent = `${getRoleCount('射手')} 位英雄`;
    document.getElementById('support-count').textContent = `${getRoleCount('辅助')} 位英雄`;
}

// ========== 热门英雄 ==========
function renderHotHeroes() {
    const grid = document.getElementById('hotHeroesGrid');
    if (!grid) return;

    const hotIds = [41, 13, 1, 11, 53, 24, 14, 22];
    const hotHeroes = hotIds.map(id => HEROES.find(h => h.id === id)).filter(Boolean);

    grid.innerHTML = hotHeroes.map(h => `
        <div class="hero-card" onclick="showHeroDetail(${h.id})">
            <div class="hero-img" style="background:linear-gradient(135deg,var(--accent),var(--secondary))">
                <div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:3rem;">${getRoleEmoji(h.role)}</div>
            </div>
            <div class="hero-info">
                <div class="hero-name">${h.name}</div>
                <div class="hero-role">${h.role}</div>
                <div class="hero-tips">${h.tips}</div>
            </div>
        </div>
    `).join('');
}

function getRoleEmoji(role) {
    const map = { '战士': '⚔️', '刺客': '🗡️', '法师': '🔮', '坦克': '🛡️', '射手': '🏹', '辅助': '💚' };
    return map[role] || '👤';
}

// ========== 英雄详情弹窗 ==========
let currentModal = null;

function showHeroDetail(heroId) {
    const hero = HEROES.find(h => h.id === heroId);
    if (!hero) return;

    const build = getHeroBuild(hero.name);
    const modal = document.getElementById('heroModal') || createModal();
    currentModal = modal;

    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeModal()">×</button>
            <div class="modal-header">
                <div style="background:linear-gradient(135deg,var(--accent),var(--secondary));width:120px;height:120px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:4rem;">${getRoleEmoji(hero.role)}</div>
                <div class="modal-hero-info">
                    <h2>${hero.name}</h2>
                    <div class="modal-role">${hero.role} · ${hero.diff}</div>
                    <div class="modal-tags">
                        ${hero.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
                </div>
            </div>
            <div class="modal-body">
                <div class="build-section">
                    <h4>⚔️ 推荐出装</h4>
                    <div class="build-items">
                        ${build.build.map(item => `<div class="build-item"><span>🛡️</span>${item}</div>`).join('')}
                    </div>
                </div>
                <div class="build-section">
                    <h4>📜 铭文推荐</h4>
                    <div class="mingwen">
                        <div class="mingwen-type">红色：<span>${build.mingwen.red.join(' ')}</span></div>
                        <div class="mingwen-type">蓝色：<span>${build.mingwen.blue.join(' ')}</span></div>
                    </div>
                </div>
                <div class="build-section">
                    <h4>💡 使用技巧</h4>
                    <div class="tips-box">
                        <ul>
                            <li>${build.tips}</li>
                            <li>胜率：${hero.winRate} | 难度：${hero.diff}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    searchResults.classList.remove('active');
}

function createModal() {
    const modal = document.createElement('div');
    modal.id = 'heroModal';
    modal.className = 'modal';
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    return modal;
}

function closeModal() {
    const modal = document.getElementById('heroModal');
    if (modal) modal.classList.remove('active');
}

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
    updateRoleCounts();
    renderHotHeroes();

    // ESC 关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
});