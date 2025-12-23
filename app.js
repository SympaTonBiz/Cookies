/**
 * WMS - Warehouse Management System
 * Main Application JavaScript
 * Version 2.1
 */

// =========================================================
// App State
// =========================================================

const AppState = {
    currentPage: 'dashboard',
    viewMode: 'entreprise', // 'entreprise' or 'admin'
    theme: localStorage.getItem('wms-theme') || 'light',
    searchQuery: '',
    filters: {}
};

// =========================================================
// DOM Elements
// =========================================================

const DOM = {
    content: document.getElementById('content'),
    sidebar: document.getElementById('sidebar'),
    menuToggle: document.getElementById('menuToggle'),
    themeToggle: document.getElementById('themeToggle'),
    globalSearch: document.getElementById('globalSearch'),
    modalOverlay: document.getElementById('modalOverlay'),
    modal: document.getElementById('modal'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    modalClose: document.getElementById('modalClose'),
    toastContainer: document.getElementById('toastContainer'),
    notifBadge: document.getElementById('notifBadge'),
    navItems: document.querySelectorAll('.nav-item'),
    viewBtns: document.querySelectorAll('.view-btn')
};

// =========================================================
// Initialization
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initViewToggle();
    initSidebar();
    initModal();
    initSearch();
    loadPage(getPageFromHash());
    updateNotifications();
});

// =========================================================
// Theme Management
// =========================================================

function initTheme() {
    if (AppState.theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        DOM.themeToggle.querySelector('.theme-icon').textContent = '☀️';
    }

    DOM.themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', AppState.theme === 'dark' ? 'dark' : '');
    DOM.themeToggle.querySelector('.theme-icon').textContent = AppState.theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('wms-theme', AppState.theme);
}

// =========================================================
// Navigation
// =========================================================

function initNavigation() {
    DOM.navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            navigateTo(page);
        });
    });

    window.addEventListener('hashchange', () => {
        loadPage(getPageFromHash());
    });
}

function getPageFromHash() {
    const hash = window.location.hash.slice(1);
    return hash || 'dashboard';
}

function navigateTo(page) {
    window.location.hash = page;
}

function loadPage(page) {
    AppState.currentPage = page;
    updateActiveNav(page);
    renderPage(page);
    closeSidebar();
}

function updateActiveNav(page) {
    DOM.navItems.forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });
}

// =========================================================
// View Toggle (Entreprise / Admin)
// =========================================================

function initViewToggle() {
    DOM.viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            setViewMode(view);
        });
    });
}

function setViewMode(mode) {
    AppState.viewMode = mode;
    DOM.viewBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === mode);
    });
    renderPage(AppState.currentPage);
    showToast(`Vue ${mode === 'admin' ? 'Admin' : 'Entreprise'} activée`, 'info');
}

// =========================================================
// Sidebar (Mobile)
// =========================================================

function initSidebar() {
    DOM.menuToggle.addEventListener('click', toggleSidebar);
}

function toggleSidebar() {
    DOM.sidebar.classList.toggle('open');
}

function closeSidebar() {
    DOM.sidebar.classList.remove('open');
}

// =========================================================
// Modal
// =========================================================

function initModal() {
    DOM.modalClose.addEventListener('click', closeModal);
    DOM.modalOverlay.addEventListener('click', (e) => {
        if (e.target === DOM.modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function openModal(title, content) {
    DOM.modalTitle.textContent = title;
    DOM.modalBody.innerHTML = content;
    DOM.modalOverlay.classList.add('active');
}

function closeModal() {
    DOM.modalOverlay.classList.remove('active');
}

// =========================================================
// Search
// =========================================================

function initSearch() {
    DOM.globalSearch.addEventListener('input', (e) => {
        AppState.searchQuery = e.target.value.toLowerCase();
        renderPage(AppState.currentPage);
    });
}

// =========================================================
// Toast Notifications
// =========================================================

function showToast(message, type = 'info') {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close">&times;</button>
    `;

    DOM.toastContainer.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.remove();
    });

    setTimeout(() => toast.remove(), 5000);
}

// =========================================================
// Notifications Badge
// =========================================================

function updateNotifications() {
    const stats = DataHelpers.getDashboardStats();
    const count = stats.commandesUrgentes + stats.retoursAValider + stats.mouvementsEnAttente;
    DOM.notifBadge.textContent = count;
    DOM.notifBadge.style.display = count > 0 ? 'flex' : 'none';
}

// =========================================================
// Page Renderer
// =========================================================

function renderPage(page) {
    const pages = {
        dashboard: renderDashboard,
        commandes: renderCommandes,
        stock: renderStock,
        reservations: renderReservations,
        produits: renderProduits,
        depots: renderDepots,
        clients: renderClients,
        mouvements: renderMouvements,
        sorties: renderSorties,
        receptions: renderReceptions,
        inventaires: renderInventaires,
        retours: renderRetours,
        ajustements: renderAjustements,
        historique: renderHistorique,
        journal: renderJournal
    };

    const renderer = pages[page] || renderDashboard;
    DOM.content.innerHTML = renderer();
    attachPageEvents(page);
}

// =========================================================
// Utility Functions
// =========================================================

function formatDate(dateStr) {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR');
}

function formatDateTime(dateStr) {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleString('fr-FR');
}

function getBadgeClass(value, mapping) {
    return mapping[value] || 'badge-secondary';
}

function filterBySearch(items, fields) {
    if (!AppState.searchQuery) return items;
    return items.filter(item =>
        fields.some(field => {
            const value = field.split('.').reduce((obj, key) => obj?.[key], item);
            return value?.toString().toLowerCase().includes(AppState.searchQuery);
        })
    );
}

// =========================================================
// PAGE: Dashboard
// =========================================================

function renderDashboard() {
    const stats = DataHelpers.getDashboardStats();
    const recentCommandes = DataHelpers.getCommandesEnriched().slice(0, 5);
    const recentMouvements = DataHelpers.getHistoriqueEnriched().slice(0, 5);

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">📊</span>
                <h1>Dashboard</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-secondary" onclick="location.reload()">
                    🔄 Actualiser
                </button>
            </div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon blue">📋</div>
                <div class="stat-content">
                    <div class="stat-label">Commandes en cours</div>
                    <div class="stat-value">${stats.commandesEnCours}</div>
                    <div class="stat-change ${stats.commandesUrgentes > 0 ? 'negative' : 'positive'}">
                        ${stats.commandesUrgentes} urgente(s)
                    </div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green">📦</div>
                <div class="stat-content">
                    <div class="stat-label">Stock total</div>
                    <div class="stat-value">${stats.stockTotal.toLocaleString()}</div>
                    <div class="stat-change positive">
                        ${stats.stockReserve} réservé
                    </div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange">⚠️</div>
                <div class="stat-content">
                    <div class="stat-label">Alertes stock</div>
                    <div class="stat-value">${stats.alertesStock}</div>
                    <div class="stat-change ${stats.alertesStock > 0 ? 'negative' : 'positive'}">
                        Seuil < 10 unités
                    </div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple">🔄</div>
                <div class="stat-content">
                    <div class="stat-label">Mouvements en attente</div>
                    <div class="stat-value">${stats.mouvementsEnAttente}</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon cyan">📥</div>
                <div class="stat-content">
                    <div class="stat-label">Réceptions attendues</div>
                    <div class="stat-value">${stats.receptionsEnAttente}</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red">↩️</div>
                <div class="stat-content">
                    <div class="stat-label">Retours à valider</div>
                    <div class="stat-value">${stats.retoursAValider}</div>
                </div>
            </div>
        </div>

        <div class="charts-grid">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Dernières commandes</h3>
                    <a href="#commandes" class="btn btn-sm btn-secondary">Voir tout</a>
                </div>
                <div class="card-body" style="padding: 0;">
                    <div class="table-container" style="border: none; border-radius: 0;">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Client</th>
                                    <th>Produit</th>
                                    <th>État</th>
                                    <th>Priorité</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${recentCommandes.map(c => `
                                    <tr class="clickable" onclick="showCommandeDetail('${c.id}')">
                                        <td><strong>${c.idCommande}</strong></td>
                                        <td>${c.client?.nom || '-'}</td>
                                        <td>${c.produit?.nom || '-'}</td>
                                        <td><span class="badge ${getEtatBadgeClass(c.etat)}">${c.etat}</span></td>
                                        <td><span class="badge priority-${c.priorite.toLowerCase()}">${c.priorite}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Derniers mouvements</h3>
                    <a href="#historique" class="btn btn-sm btn-secondary">Voir tout</a>
                </div>
                <div class="card-body" style="padding: 0;">
                    <div class="table-container" style="border: none; border-radius: 0;">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Type</th>
                                    <th>Produit</th>
                                    <th>Qté</th>
                                    <th>Statut</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${recentMouvements.map(h => `
                                    <tr>
                                        <td>${formatDate(h.dateMouvement)}</td>
                                        <td><span class="badge ${getTypeMvtBadgeClass(h.typeMouvement)}">${h.typeMouvement}</span></td>
                                        <td>${h.produit?.nom || '-'}</td>
                                        <td>${h.quantite}</td>
                                        <td><span class="badge ${h.statutFinal === 'OK' ? 'badge-success' : 'badge-danger'}">${h.statutFinal}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getEtatBadgeClass(etat) {
    const mapping = {
        'Stock OK': 'badge-success',
        'Stock PARTIEL': 'badge-warning',
        'Stock KO': 'badge-danger',
        'À vérifier': 'badge-info'
    };
    return mapping[etat] || 'badge-secondary';
}

function getTypeMvtBadgeClass(type) {
    const mapping = {
        'Interne': 'badge-primary',
        'Sortie client': 'badge-warning',
        'Entrée fournisseur': 'badge-success',
        'Retour client': 'badge-info',
        'Inventaire': 'badge-secondary',
        'Ajustement': 'badge-secondary'
    };
    return mapping[type] || 'badge-secondary';
}

// =========================================================
// PAGE: Commandes
// =========================================================

function renderCommandes() {
    let commandes = DataHelpers.getCommandesEnriched();
    commandes = filterBySearch(commandes, ['idCommande', 'client.nom', 'produit.nom', 'ville']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">📋</span>
                <h1>Commandes</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouvelle commande</button>
            </div>
        </div>

        <div class="filters">
            <div class="filter-group">
                <label class="filter-label">État:</label>
                <select class="filter-select" id="filterEtat">
                    <option value="">Tous</option>
                    <option value="À vérifier">À vérifier</option>
                    <option value="Stock OK">Stock OK</option>
                    <option value="Stock PARTIEL">Stock PARTIEL</option>
                    <option value="Stock KO">Stock KO</option>
                </select>
            </div>
            <div class="filter-group">
                <label class="filter-label">Priorité:</label>
                <select class="filter-select" id="filterPriorite">
                    <option value="">Toutes</option>
                    <option value="Haute">Haute</option>
                    <option value="Moyenne">Moyenne</option>
                    <option value="Basse">Basse</option>
                </select>
            </div>
            <div class="filter-group">
                <label class="filter-label">Statut logistique:</label>
                <select class="filter-select" id="filterStatutLog">
                    <option value="">Tous</option>
                    <option value="À préparer">À préparer</option>
                    <option value="En préparation">En préparation</option>
                    <option value="Préparée">Préparée</option>
                    <option value="Expédiée">Expédiée</option>
                </select>
            </div>
        </div>

        <div class="quick-stats mb-2">
            <div class="quick-stat">
                <span class="quick-stat-value">${commandes.length}</span>
                <span class="quick-stat-label">commandes</span>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-value">${commandes.filter(c => c.priorite === 'Haute').length}</span>
                <span class="quick-stat-label">urgentes</span>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-value">${commandes.filter(c => c.statutLogistique === 'Expédiée').length}</span>
                <span class="quick-stat-label">expédiées</span>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID Commande</th>
                        <th>Client</th>
                        <th>Produit</th>
                        <th>Qté</th>
                        <th>Dépôt</th>
                        <th>État</th>
                        <th>Priorité</th>
                        <th>Statut logistique</th>
                        <th>Livraison souhaitée</th>
                        ${isAdmin ? '<th>État technique</th>' : ''}
                        ${isAdmin ? '<th>GO Prépa</th>' : ''}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${commandes.map(c => `
                        <tr class="clickable" onclick="showCommandeDetail('${c.id}')">
                            <td><strong>${c.idCommande}</strong></td>
                            <td>${c.client?.nom || '-'}</td>
                            <td>${c.produit?.nom || '-'}</td>
                            <td>${c.quantite}</td>
                            <td>${c.depotSource?.nom || '-'}</td>
                            <td><span class="badge ${getEtatBadgeClass(c.etat)}">${c.etat}</span></td>
                            <td><span class="badge priority-${c.priorite.toLowerCase()}">${c.priorite}</span></td>
                            <td><span class="badge ${getStatutLogBadgeClass(c.statutLogistique)}">${c.statutLogistique}</span></td>
                            <td>${formatDate(c.dateLivraisonSouhaitee)}</td>
                            ${isAdmin ? `<td><span class="badge ${getEtatTechBadgeClass(c.etatTechnique)}">${c.etatTechnique}</span></td>` : ''}
                            ${isAdmin ? `<td>${c.goPrepa ? '✅' : '❌'}</td>` : ''}
                            <td>
                                <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation(); showCommandeDetail('${c.id}')">👁️</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function getStatutLogBadgeClass(statut) {
    const mapping = {
        'À préparer': 'badge-secondary',
        'En préparation': 'badge-info',
        'Préparée': 'badge-primary',
        'Partiellement préparée': 'badge-warning',
        'Expédiée': 'badge-success',
        'Partiellement expédiée': 'badge-warning',
        'Annulée': 'badge-danger'
    };
    return mapping[statut] || 'badge-secondary';
}

function getEtatTechBadgeClass(etat) {
    const mapping = {
        'À traiter': 'badge-secondary',
        'En traitement': 'badge-info',
        'Terminé': 'badge-success',
        'Erreur': 'badge-danger'
    };
    return mapping[etat] || 'badge-secondary';
}

function showCommandeDetail(id) {
    const commande = DataHelpers.getCommandesEnriched().find(c => c.id === id);
    if (!commande) return;

    const isAdmin = AppState.viewMode === 'admin';

    const content = `
        <div class="detail-list">
            <div class="detail-item">
                <span class="detail-label">ID Commande</span>
                <span class="detail-value">${commande.idCommande}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Client</span>
                <span class="detail-value">${commande.client?.nom || '-'}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Produit</span>
                <span class="detail-value">${commande.produit?.nom || '-'}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Quantité commandée</span>
                <span class="detail-value">${commande.quantite}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Quantité préparée</span>
                <span class="detail-value">${commande.quantitePreparee || 0}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Quantité expédiée</span>
                <span class="detail-value">${commande.quantiteExpediee || 0}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Reste à livrer</span>
                <span class="detail-value">${commande.resteALivrer}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Dépôt source</span>
                <span class="detail-value">${commande.depotSource?.nom || '-'}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">État</span>
                <span class="detail-value"><span class="badge ${getEtatBadgeClass(commande.etat)}">${commande.etat}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Priorité</span>
                <span class="detail-value"><span class="badge priority-${commande.priorite.toLowerCase()}">${commande.priorite}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Statut logistique</span>
                <span class="detail-value"><span class="badge ${getStatutLogBadgeClass(commande.statutLogistique)}">${commande.statutLogistique}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Adresse livraison</span>
                <span class="detail-value">${commande.rue}, ${commande.codePostal} ${commande.ville}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Date livraison souhaitée</span>
                <span class="detail-value">${formatDate(commande.dateLivraisonSouhaitee)}</span>
            </div>
            ${isAdmin ? `
                <div class="detail-item">
                    <span class="detail-label">État technique</span>
                    <span class="detail-value"><span class="badge ${getEtatTechBadgeClass(commande.etatTechnique)}">${commande.etatTechnique}</span></span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">GO Prépa</span>
                    <span class="detail-value">${commande.goPrepa ? '✅ Oui' : '❌ Non'}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Mode simulation</span>
                    <span class="detail-value">${commande.modeSimulation ? '✅ Oui' : '❌ Non'}</span>
                </div>
                ${commande.raisonBlocage ? `
                    <div class="detail-item">
                        <span class="detail-label">Raison blocage</span>
                        <span class="detail-value text-danger">${commande.raisonBlocage}</span>
                    </div>
                ` : ''}
                ${commande.commentaireTechnique ? `
                    <div class="detail-item">
                        <span class="detail-label">Commentaire technique</span>
                        <span class="detail-value">${commande.commentaireTechnique}</span>
                    </div>
                ` : ''}
            ` : ''}
        </div>
    `;

    openModal(`Commande ${commande.idCommande}`, content);
}

// =========================================================
// PAGE: Stock
// =========================================================

function renderStock() {
    let stock = DataHelpers.getStockEnriched();
    stock = filterBySearch(stock, ['produit.nom', 'produit.sku', 'depot.nom', 'codeEmplacement']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">📦</span>
                <h1>Stock</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-secondary">📥 Importer CSV</button>
                <button class="btn btn-primary">+ Ajout manuel</button>
            </div>
        </div>

        <div class="filters">
            <div class="filter-group">
                <label class="filter-label">Dépôt:</label>
                <select class="filter-select" id="filterDepot">
                    <option value="">Tous</option>
                    ${WMSData.depots.map(d => `<option value="${d.id}">${d.nom}</option>`).join('')}
                </select>
            </div>
            <div class="filter-group">
                <label class="filter-label">Alertes:</label>
                <select class="filter-select" id="filterAlerte">
                    <option value="">Tous</option>
                    <option value="alerte">Stock faible (< 10)</option>
                    <option value="reserve">Avec réservations</option>
                </select>
            </div>
        </div>

        <div class="quick-stats mb-2">
            <div class="quick-stat">
                <span class="quick-stat-value">${stock.reduce((sum, s) => sum + s.quantiteDisponible, 0).toLocaleString()}</span>
                <span class="quick-stat-label">total disponible</span>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-value">${stock.reduce((sum, s) => sum + s.quantiteReservee, 0).toLocaleString()}</span>
                <span class="quick-stat-label">réservé</span>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-value">${stock.filter(s => s.disponibleNum < 10).length}</span>
                <span class="quick-stat-label">alertes</span>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>Produit</th>
                        <th>SKU</th>
                        <th>Dépôt</th>
                        <th>Qté disponible</th>
                        <th>Qté réservée</th>
                        <th>Disponible net</th>
                        <th>Emplacement</th>
                        <th>Source MAJ</th>
                        <th>Dernière MAJ</th>
                        ${isAdmin ? '<th>Clé Stock</th>' : ''}
                    </tr>
                </thead>
                <tbody>
                    ${stock.map(s => `
                        <tr class="${s.disponibleNum < 10 ? 'text-danger' : ''}">
                            <td><strong>${s.produit?.nom || '-'}</strong></td>
                            <td><code>${s.produit?.sku || '-'}</code></td>
                            <td>${s.depot?.nom || '-'}</td>
                            <td>${s.quantiteDisponible}</td>
                            <td>${s.quantiteReservee}</td>
                            <td>
                                <strong class="${s.disponibleNum < 10 ? 'text-danger' : 'text-success'}">${s.disponibleNum}</strong>
                                ${s.disponibleNum < 10 ? ' ⚠️' : ''}
                            </td>
                            <td><code>${s.codeEmplacement}</code></td>
                            <td><span class="badge badge-secondary">${s.sourceMaj}</span></td>
                            <td>${formatDate(s.derniereMaj)}</td>
                            ${isAdmin ? `<td><code style="font-size: 10px;">${s.produitId}::${s.depotId}</code></td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// =========================================================
// PAGE: Réservations
// =========================================================

function renderReservations() {
    let reservations = DataHelpers.getReservationsEnriched();
    reservations = filterBySearch(reservations, ['produit.nom', 'depot.nom']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">🔒</span>
                <h1>Réservations</h1>
            </div>
        </div>

        <div class="filters">
            <div class="filter-group">
                <label class="filter-label">Statut:</label>
                <select class="filter-select" id="filterStatut">
                    <option value="">Tous</option>
                    <option value="OK">OK</option>
                    <option value="PARTIEL">PARTIEL</option>
                    <option value="KO">KO</option>
                    <option value="Consommée">Consommée</option>
                    <option value="Annulée">Annulée</option>
                </select>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>Commande</th>
                        <th>Produit</th>
                        <th>Dépôt</th>
                        <th>Qté réservée</th>
                        <th>Statut</th>
                        <th>Qté dispo au moment</th>
                        <th>Mode simulation</th>
                        <th>Horodatage</th>
                        ${isAdmin ? '<th>Raison</th>' : ''}
                    </tr>
                </thead>
                <tbody>
                    ${reservations.map(r => `
                        <tr>
                            <td><strong>${r.commande?.idCommande || '-'}</strong></td>
                            <td>${r.produit?.nom || '-'}</td>
                            <td>${r.depot?.nom || '-'}</td>
                            <td>${r.quantiteReservee}</td>
                            <td><span class="badge ${getReservationStatutBadge(r.statut)}">${r.statut}</span></td>
                            <td>${r.quantiteDispoMoment}</td>
                            <td>${r.modeSimulation ? '🧪 Oui' : 'Non'}</td>
                            <td>${formatDateTime(r.horodatage)}</td>
                            ${isAdmin ? `<td>${r.reason || '-'}</td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function getReservationStatutBadge(statut) {
    const mapping = {
        'OK': 'badge-success',
        'PARTIEL': 'badge-warning',
        'KO': 'badge-danger',
        'Consommée': 'badge-secondary',
        'Annulée': 'badge-secondary'
    };
    return mapping[statut] || 'badge-secondary';
}

// =========================================================
// PAGE: Produits
// =========================================================

function renderProduits() {
    let produits = WMSData.produits;
    produits = filterBySearch(produits, ['nom', 'sku']);

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">🏷️</span>
                <h1>Produits</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouveau produit</button>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>Nom produit</th>
                        <th>SKU / Code</th>
                        <th>Stock total</th>
                        <th>Réservations actives</th>
                        <th>Commandes</th>
                    </tr>
                </thead>
                <tbody>
                    ${produits.map(p => {
                        const stockTotal = WMSData.stock.filter(s => s.produitId === p.id).reduce((sum, s) => sum + s.quantiteDisponible, 0);
                        const reservations = WMSData.reservations.filter(r => r.produitId === p.id && ['OK', 'PARTIEL'].includes(r.statut)).length;
                        const commandes = WMSData.commandes.filter(c => c.produitId === p.id).length;
                        return `
                            <tr>
                                <td><strong>${p.nom}</strong></td>
                                <td><code>${p.sku}</code></td>
                                <td>${stockTotal}</td>
                                <td>${reservations}</td>
                                <td>${commandes}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// =========================================================
// PAGE: Dépôts
// =========================================================

function renderDepots() {
    let depots = WMSData.depots;
    depots = filterBySearch(depots, ['nom', 'ville']);

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">🏭</span>
                <h1>Dépôts</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouveau dépôt</button>
            </div>
        </div>

        <div class="stats-grid">
            ${depots.map(d => `
                <div class="stat-card">
                    <div class="stat-icon blue">🏭</div>
                    <div class="stat-content">
                        <div class="stat-label">${d.nom}</div>
                        <div class="stat-value">${d.stockTotal.toLocaleString()}</div>
                        <div class="stat-change">
                            ${d.reserveTotal} réservé
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>Nom du dépôt</th>
                        <th>Adresse</th>
                        <th>Ville</th>
                        <th>Code postal</th>
                        <th>Stock total</th>
                        <th>Réservé total</th>
                    </tr>
                </thead>
                <tbody>
                    ${depots.map(d => `
                        <tr>
                            <td><strong>${d.nom}</strong></td>
                            <td>${d.rue}</td>
                            <td>${d.ville}</td>
                            <td>${d.codePostal}</td>
                            <td>${d.stockTotal.toLocaleString()}</td>
                            <td>${d.reserveTotal}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// =========================================================
// PAGE: Clients
// =========================================================

function renderClients() {
    let clients = WMSData.clients;
    clients = filterBySearch(clients, ['nom', 'ville', 'email']);

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">👥</span>
                <h1>Clients</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouveau client</button>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>Nom client</th>
                        <th>Adresse</th>
                        <th>Ville</th>
                        <th>Code postal</th>
                        <th>Téléphone</th>
                        <th>Email</th>
                        <th>Commandes</th>
                    </tr>
                </thead>
                <tbody>
                    ${clients.map(c => {
                        const nbCommandes = WMSData.commandes.filter(cmd => cmd.clientId === c.id).length;
                        return `
                            <tr>
                                <td><strong>${c.nom}</strong></td>
                                <td>${c.adresse}</td>
                                <td>${c.ville}</td>
                                <td>${c.codePostal}</td>
                                <td>${c.telephone}</td>
                                <td><a href="mailto:${c.email}">${c.email}</a></td>
                                <td>${nbCommandes}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// =========================================================
// PAGE: Mouvements internes
// =========================================================

function renderMouvements() {
    let mouvements = DataHelpers.getMouvementsEnriched();
    mouvements = filterBySearch(mouvements, ['idMouvement', 'produit.nom']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">🔄</span>
                <h1>Mouvements internes</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouveau transfert</button>
            </div>
        </div>

        <div class="filters">
            <div class="filter-group">
                <label class="filter-label">Statut:</label>
                <select class="filter-select">
                    <option value="">Tous</option>
                    <option value="À traiter">À traiter</option>
                    <option value="Effectué">Effectué</option>
                    <option value="Erreur">Erreur</option>
                </select>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID Mouvement</th>
                        <th>Date</th>
                        <th>Produit</th>
                        <th>Qté</th>
                        <th>Dépôt source</th>
                        <th>Dépôt destination</th>
                        <th>Statut</th>
                        <th>Effectué par</th>
                        ${isAdmin ? '<th>État technique</th>' : ''}
                    </tr>
                </thead>
                <tbody>
                    ${mouvements.map(m => `
                        <tr>
                            <td><strong>${m.idMouvement}</strong></td>
                            <td>${formatDate(m.dateMouvement)}</td>
                            <td>${m.produit?.nom || '-'}</td>
                            <td>${m.quantite}</td>
                            <td>${m.depotSource?.nom || '-'}</td>
                            <td>${m.depotDestination?.nom || '-'}</td>
                            <td><span class="badge ${getMouvementStatutBadge(m.statutMouvement)}">${m.statutMouvement}</span></td>
                            <td>${m.effectuePar || '-'}</td>
                            ${isAdmin ? `<td><span class="badge ${getEtatTechBadgeClass(m.etatTechnique)}">${m.etatTechnique}</span></td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function getMouvementStatutBadge(statut) {
    const mapping = {
        'À traiter': 'badge-secondary',
        'Effectué': 'badge-success',
        'Erreur': 'badge-danger'
    };
    return mapping[statut] || 'badge-secondary';
}

// =========================================================
// PAGE: Sorties clients
// =========================================================

function renderSorties() {
    let sorties = DataHelpers.getSortiesEnriched();
    sorties = filterBySearch(sorties, ['idSortie', 'produit.nom']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">📤</span>
                <h1>Sorties clients</h1>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID Sortie</th>
                        <th>Commande</th>
                        <th>Produit</th>
                        <th>Dépôt</th>
                        <th>Qté prévue</th>
                        <th>Qté sortie</th>
                        <th>Statut</th>
                        ${isAdmin ? '<th>État technique</th>' : ''}
                        ${isAdmin ? '<th>Décrémentation</th>' : ''}
                    </tr>
                </thead>
                <tbody>
                    ${sorties.map(s => `
                        <tr>
                            <td><strong>${s.idSortie}</strong></td>
                            <td>${s.commande?.idCommande || '-'}</td>
                            <td>${s.produit?.nom || '-'}</td>
                            <td>${s.depotSource?.nom || '-'}</td>
                            <td>${s.quantitePrevue}</td>
                            <td>${s.quantiteReellementSortie || '-'}</td>
                            <td><span class="badge ${getSortieStatutBadge(s.statutSortie)}">${s.statutSortie}</span></td>
                            ${isAdmin ? `<td><span class="badge ${getEtatTechBadgeClass(s.etatTechnique)}">${s.etatTechnique}</span></td>` : ''}
                            ${isAdmin ? `<td>${s.decrementationOK ? '✅' : '❌'}</td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function getSortieStatutBadge(statut) {
    const mapping = {
        'À traiter': 'badge-secondary',
        'En préparation': 'badge-info',
        'Préparée': 'badge-primary',
        'Expédiée': 'badge-success',
        'Partielle': 'badge-warning',
        'Annulée': 'badge-danger'
    };
    return mapping[statut] || 'badge-secondary';
}

// =========================================================
// PAGE: Réceptions fournisseurs
// =========================================================

function renderReceptions() {
    let receptions = DataHelpers.getReceptionsEnriched();
    receptions = filterBySearch(receptions, ['fournisseur', 'bonCommande', 'produit.nom']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">📥</span>
                <h1>Réceptions fournisseurs</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouvelle réception</button>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Fournisseur</th>
                        <th>Bon commande</th>
                        <th>Produit</th>
                        <th>Dépôt</th>
                        <th>Qté attendue</th>
                        <th>Qté reçue</th>
                        <th>Date</th>
                        <th>Statut</th>
                        ${isAdmin ? '<th>État technique</th>' : ''}
                    </tr>
                </thead>
                <tbody>
                    ${receptions.map(r => `
                        <tr>
                            <td><strong>${r.idReception}</strong></td>
                            <td>${r.fournisseur}</td>
                            <td><code>${r.bonCommande}</code></td>
                            <td>${r.produit?.nom || '-'}</td>
                            <td>${r.depotDestination?.nom || '-'}</td>
                            <td>${r.quantiteAttendue}</td>
                            <td>${r.quantiteRecue || '-'}</td>
                            <td>${formatDate(r.dateReception)}</td>
                            <td><span class="badge ${getReceptionStatutBadge(r.statutReception)}">${r.statutReception}</span></td>
                            ${isAdmin ? `<td><span class="badge ${getEtatTechBadgeClass(r.etatTechnique)}">${r.etatTechnique}</span></td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function getReceptionStatutBadge(statut) {
    const mapping = {
        'À réceptionner': 'badge-secondary',
        'Réceptionnée': 'badge-success',
        'Partielle': 'badge-warning',
        'Annulée': 'badge-danger'
    };
    return mapping[statut] || 'badge-secondary';
}

// =========================================================
// PAGE: Inventaires
// =========================================================

function renderInventaires() {
    let inventaires = DataHelpers.getInventairesEnriched();
    inventaires = filterBySearch(inventaires, ['produit.nom', 'depot.nom', 'compteur']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">📝</span>
                <h1>Inventaires</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouveau comptage</button>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Produit</th>
                        <th>Dépôt</th>
                        <th>Qté théorique</th>
                        <th>Qté comptée</th>
                        <th>Écart</th>
                        <th>Écart %</th>
                        <th>Date</th>
                        <th>Compteur</th>
                        <th>Statut</th>
                        <th>Ajustement</th>
                        ${isAdmin ? '<th>État technique</th>' : ''}
                    </tr>
                </thead>
                <tbody>
                    ${inventaires.map(i => `
                        <tr>
                            <td><strong>${i.idInventaire}</strong></td>
                            <td>${i.produit?.nom || '-'}</td>
                            <td>${i.depot?.nom || '-'}</td>
                            <td>${i.quantiteTheorique}</td>
                            <td>${i.quantiteComptee ?? '-'}</td>
                            <td class="${i.ecart < 0 ? 'text-danger' : i.ecart > 0 ? 'text-success' : ''}">${i.ecart ?? '-'}</td>
                            <td class="${i.ecartPourcent < 0 ? 'text-danger' : i.ecartPourcent > 0 ? 'text-success' : ''}">${i.ecartPourcent != null ? i.ecartPourcent + '%' : '-'}</td>
                            <td>${formatDate(i.dateComptage)}</td>
                            <td>${i.compteur}</td>
                            <td><span class="badge ${getInventaireStatutBadge(i.statut)}">${i.statut}</span></td>
                            <td>${i.ajustementApplique ? '✅' : '❌'}</td>
                            ${isAdmin ? `<td><span class="badge ${getEtatTechBadgeClass(i.etatTechnique)}">${i.etatTechnique}</span></td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function getInventaireStatutBadge(statut) {
    const mapping = {
        'À compter': 'badge-secondary',
        'Compté': 'badge-info',
        'Validé': 'badge-success',
        'Annulé': 'badge-danger'
    };
    return mapping[statut] || 'badge-secondary';
}

// =========================================================
// PAGE: Retours clients
// =========================================================

function renderRetours() {
    let retours = DataHelpers.getRetoursEnriched();
    retours = filterBySearch(retours, ['idRetour', 'produit.nom', 'motif']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">↩️</span>
                <h1>Retours clients</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouveau retour</button>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID Retour</th>
                        <th>Commande</th>
                        <th>Produit</th>
                        <th>Dépôt destination</th>
                        <th>Qté retournée</th>
                        <th>Motif</th>
                        <th>Date</th>
                        <th>Statut</th>
                        ${isAdmin ? '<th>État technique</th>' : ''}
                    </tr>
                </thead>
                <tbody>
                    ${retours.map(r => `
                        <tr>
                            <td><strong>${r.idRetour}</strong></td>
                            <td>${r.commande?.idCommande || '-'}</td>
                            <td>${r.produit?.nom || '-'}</td>
                            <td>${r.depotDestination?.nom || '-'}</td>
                            <td>${r.quantiteRetournee}</td>
                            <td><span class="badge ${getMotifBadge(r.motif)}">${r.motif}</span></td>
                            <td>${formatDate(r.dateRetour)}</td>
                            <td><span class="badge ${getRetourStatutBadge(r.statut)}">${r.statut}</span></td>
                            ${isAdmin ? `<td><span class="badge ${getEtatTechBadgeClass(r.etatTechnique)}">${r.etatTechnique}</span></td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function getMotifBadge(motif) {
    const mapping = {
        'Défaut': 'badge-danger',
        'Erreur livraison': 'badge-warning',
        'Rétractation': 'badge-info',
        'Autre': 'badge-secondary'
    };
    return mapping[motif] || 'badge-secondary';
}

function getRetourStatutBadge(statut) {
    const mapping = {
        'À valider': 'badge-secondary',
        'Validé': 'badge-info',
        'Réintégré': 'badge-success',
        'Refusé': 'badge-danger'
    };
    return mapping[statut] || 'badge-secondary';
}

// =========================================================
// PAGE: Ajustements stock
// =========================================================

function renderAjustements() {
    let ajustements = DataHelpers.getAjustementsEnriched();
    ajustements = filterBySearch(ajustements, ['produit.nom', 'depot.nom', 'raison']);

    const isAdmin = AppState.viewMode === 'admin';

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">⚙️</span>
                <h1>Ajustements stock</h1>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary">+ Nouvel ajustement</button>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Produit</th>
                        <th>Dépôt</th>
                        <th>Emplacement</th>
                        <th>Ancienne qté</th>
                        <th>Nouvelle qté</th>
                        <th>Écart</th>
                        <th>Raison</th>
                        <th>Fait par</th>
                        <th>Date</th>
                        ${isAdmin ? '<th>État technique</th>' : ''}
                    </tr>
                </thead>
                <tbody>
                    ${ajustements.map(a => `
                        <tr>
                            <td><strong>${a.idAjustement}</strong></td>
                            <td>${a.produit?.nom || '-'}</td>
                            <td>${a.depot?.nom || '-'}</td>
                            <td><code>${a.codeEmplacement}</code></td>
                            <td>${a.ancienneQuantite}</td>
                            <td>${a.nouvelleQuantite}</td>
                            <td class="${a.ecart < 0 ? 'text-danger' : 'text-success'}">${a.ecart > 0 ? '+' : ''}${a.ecart}</td>
                            <td>${a.raison}</td>
                            <td>${a.faitPar}</td>
                            <td>${formatDate(a.dateCreation)}</td>
                            ${isAdmin ? `<td><span class="badge ${getEtatTechBadgeClass(a.etatTechnique)}">${a.etatTechnique}</span></td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// =========================================================
// PAGE: Historique mouvements
// =========================================================

function renderHistorique() {
    let historique = DataHelpers.getHistoriqueEnriched();
    historique = filterBySearch(historique, ['idHistorique', 'produit.nom', 'typeMouvement']);

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">📜</span>
                <h1>Historique mouvements</h1>
            </div>
        </div>

        <div class="filters">
            <div class="filter-group">
                <label class="filter-label">Type:</label>
                <select class="filter-select">
                    <option value="">Tous</option>
                    <option value="Interne">Interne</option>
                    <option value="Sortie client">Sortie client</option>
                    <option value="Entrée fournisseur">Entrée fournisseur</option>
                    <option value="Retour client">Retour client</option>
                    <option value="Inventaire">Inventaire</option>
                    <option value="Ajustement">Ajustement</option>
                </select>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Produit</th>
                        <th>Qté</th>
                        <th>Source</th>
                        <th>Destination</th>
                        <th>Statut</th>
                        <th>Effectué par</th>
                        <th>Archivé le</th>
                    </tr>
                </thead>
                <tbody>
                    ${historique.map(h => `
                        <tr>
                            <td><strong>${h.idHistorique}</strong></td>
                            <td>${formatDate(h.dateMouvement)}</td>
                            <td><span class="badge ${getTypeMvtBadgeClass(h.typeMouvement)}">${h.typeMouvement}</span></td>
                            <td>${h.produit?.nom || '-'}</td>
                            <td>${h.quantite}</td>
                            <td>${h.depotSource?.nom || '-'}</td>
                            <td>${h.depotDestination?.nom || '-'}</td>
                            <td><span class="badge ${h.statutFinal === 'OK' ? 'badge-success' : h.statutFinal === 'Partiel' ? 'badge-warning' : 'badge-danger'}">${h.statutFinal}</span></td>
                            <td>${h.effectuePar}</td>
                            <td>${formatDate(h.dateArchivage)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// =========================================================
// PAGE: Journal imports
// =========================================================

function renderJournal() {
    let journal = WMSData.journal;
    journal = filterBySearch(journal, ['nomFichier', 'runId']);

    return `
        <div class="page-header">
            <div class="page-title">
                <span class="icon">📰</span>
                <h1>Journal des imports</h1>
            </div>
        </div>

        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>Fichier / Workflow</th>
                        <th>Date import</th>
                        <th>Lignes traitées</th>
                        <th>Erreurs</th>
                        <th>Durée (s)</th>
                        <th>Statut</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${journal.map(j => `
                        <tr>
                            <td><strong>${j.nomFichier}</strong></td>
                            <td>${formatDateTime(j.dateImport)}</td>
                            <td>${j.nombreLignesTraitees}</td>
                            <td class="${j.nombreErreurs > 0 ? 'text-danger' : ''}">${j.nombreErreurs}</td>
                            <td>${j.dureeExecution}s</td>
                            <td>${j.statut}</td>
                            <td>
                                <button class="btn btn-sm btn-secondary" onclick="showJournalDetail('${j.id}')">Détails</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function showJournalDetail(id) {
    const entry = WMSData.journal.find(j => j.id === id);
    if (!entry) return;

    const content = `
        <div class="detail-list">
            <div class="detail-item">
                <span class="detail-label">Fichier / Workflow</span>
                <span class="detail-value">${entry.nomFichier}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Run ID</span>
                <span class="detail-value"><code>${entry.runId}</code></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Date</span>
                <span class="detail-value">${formatDateTime(entry.dateImport)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Lignes traitées</span>
                <span class="detail-value">${entry.nombreLignesTraitees}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Erreurs</span>
                <span class="detail-value">${entry.nombreErreurs}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Durée</span>
                <span class="detail-value">${entry.dureeExecution}s</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Statut</span>
                <span class="detail-value">${entry.statut}</span>
            </div>
            ${entry.details ? `
                <div class="detail-item" style="flex-direction: column; align-items: flex-start;">
                    <span class="detail-label">Détails</span>
                    <span class="detail-value" style="text-align: left; margin-top: 8px;">${entry.details}</span>
                </div>
            ` : ''}
            ${entry.detailsErreurs ? `
                <div class="detail-item" style="flex-direction: column; align-items: flex-start;">
                    <span class="detail-label">Détails erreurs</span>
                    <pre style="margin-top: 8px; padding: 12px; background: var(--bg-tertiary); border-radius: var(--radius-md); font-size: 12px; white-space: pre-wrap;">${entry.detailsErreurs}</pre>
                </div>
            ` : ''}
        </div>
    `;

    openModal('Détails import', content);
}

// =========================================================
// Event Attachment (for filter changes, etc.)
// =========================================================

function attachPageEvents(page) {
    // Add filter event listeners based on page
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', () => {
            // For demo, just re-render (in real app, would filter data)
            showToast('Filtre appliqué', 'info');
        });
    });
}

// Make functions globally available for onclick handlers
window.showCommandeDetail = showCommandeDetail;
window.showJournalDetail = showJournalDetail;
