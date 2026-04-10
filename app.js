// ============================================================
// Pesach Supplies Tracker - Main Application
// ============================================================

const DEFAULT_CATEGORIES = [
    { id: 'frozen', label: 'Frozen & Refrigerator', color: '#e3f2fd', textColor: '#0d47a1' },
    { id: 'dry', label: 'Dry Goods & Pantry', color: '#fff8e1', textColor: '#e65100' },
    { id: 'produce', label: 'Fruits & Vegetables', color: '#e8f5e9', textColor: '#1b5e20' },
    { id: 'dairy', label: 'Dairy', color: '#fce4ec', textColor: '#880e4f' },
    { id: 'meat', label: 'Meat, Chicken & Fish', color: '#fbe9e7', textColor: '#bf360c' },
    { id: 'spices', label: 'Spices & Seasonings', color: '#fff3e0', textColor: '#bf360c' },
    { id: 'beverages', label: 'Beverages', color: '#e0f7fa', textColor: '#006064' },
    { id: 'seder', label: 'Seder & Yom Tov', color: '#ede7f6', textColor: '#4a148c' },
    { id: 'household', label: 'Paper Goods, Cleaning & Household', color: '#f3e5f5', textColor: '#6a1b9a' },
];

// Category color options for new categories
const CATEGORY_COLORS = [
    { bg: '#e3f2fd', text: '#0d47a1' },  // Blue
    { bg: '#fff8e1', text: '#e65100' },  // Amber
    { bg: '#e8f5e9', text: '#1b5e20' },  // Green
    { bg: '#fce4ec', text: '#880e4f' },  // Pink
    { bg: '#fbe9e7', text: '#bf360c' },  // Deep Orange
    { bg: '#fff3e0', text: '#e65100' },  // Orange
    { bg: '#e0f7fa', text: '#006064' },  // Cyan
    { bg: '#ede7f6', text: '#4a148c' },  // Purple
    { bg: '#f3e5f5', text: '#6a1b9a' },  // Light Purple
    { bg: '#e8eaf6', text: '#1a237e' },  // Indigo
    { bg: '#f1f8e9', text: '#33691e' },  // Light Green
    { bg: '#fafafa', text: '#424242' },  // Grey
];

let CATEGORIES = [];

function loadCategories() {
    const saved = localStorage.getItem('pesachCategories');
    if (saved) {
        CATEGORIES = JSON.parse(saved);
    } else {
        CATEGORIES = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
    }
}

function saveCategories() {
    localStorage.setItem('pesachCategories', JSON.stringify(CATEGORIES));
    pushCategoriesToFirebase();
}

// Default items organized into proper categories (cleaned up from spreadsheet)
const DEFAULT_ITEMS = {
    frozen: [
        'Dorot Basil', 'Dorot Garlic', 'Eggs', 'Frozen Broccoli',
        'Frozen Cauliflower', 'Ice Cream', 'Ices', "Rich's Whip"
    ],
    dry: [
        'Almond Butter', 'Almond Flour', 'Almond Milk', 'Apple Juice (boxes)',
        'Apricots', 'Assorted Chips and Bissli', 'Avocado Oil',
        'Baking Powder', 'Baking Soda', 'BBQ Sauce',
        'Borscht', 'Brown Sugar (light and dark)', 'Cake Meal',
        'Candy/Nosh', 'Cans of Diced Tomatoes', 'Chocolate',
        'Chocolate Chips', 'Chocolate Pudding', 'Cocoa Powder',
        'Coconut', 'Coffee (Decaf and Regular)', "Confectioner's Sugar",
        'Consomme Powder', 'Cooking Spray', 'Crackers', 'Craisins',
        'Cranberry Sauce', 'Dried Dates', 'Duck Sauce', 'EVOO',
        'Fake Soy Sauce/Coconut Aminos', 'Farfel', 'Graham Cracker Crust',
        'Ground/Chopped Walnuts', 'Hearts of Palm', 'Ketchup',
        'Lady Fingers (apple kugel)', 'Lemon Juice', 'Lime Juice',
        'Manischewitz Coffee Cake', 'Matzoh', 'Matzoh Meal',
        'Mayonnaise', 'Olives', 'Panko Crumbs', 'Pickles',
        'Pizza/Tomato Sauce', 'Pizza Crust', 'Potato Starch',
        'Preserves - Strawberry & Apricot', 'Prunes', 'Quinoa',
        'Regular Oil', 'Sauces (garlic mayo, spicy mayo, etc.)',
        'Shnitzel Crumbs', 'Silan', 'Slivered Almonds', 'Soup Bags',
        'Sugar', 'Sweetener Packets', 'Tea Bags', 'Tomato Paste',
        'Tuna', 'Vanilla Pudding', '2 Cans Mandarin Oranges'
    ],
    produce: [
        'Sweet Potatoes', 'Apples (green and red)', 'Arugula', 'Avocado',
        'Bananas', 'Beets', 'Blueberries', 'Brussels Sprouts',
        'Butternut Squash', 'Cabbage (green and purple)', 'Carrots',
        'Cauliflower', 'Celery', 'Cilantro', 'Cucumbers', 'Curly Parsley',
        'Dill', 'Eggplants', 'Garlic', 'Grapes', 'Horseradish Root',
        'Jalapenos', 'Kale', 'Leeks', 'Lemons', 'Melon', 'Mushrooms (large)',
        'Onions', 'Oranges', 'Parsnip', 'Peppers', 'Potatoes', 'Radishes',
        'Romaine', 'Rutabaga', 'Scallions', 'Spaghetti Squash',
        'Strawberries', 'Tomatoes', 'Turnip', 'Zucchini'
    ],
    dairy: [
        'American Cheese', 'Assorted Cheeses', 'Butter', 'Cottage Cheese',
        'Cream Cheese', 'Feta', 'Milk', 'Shredded Cheese', 'Sour Cream',
        'String Cheese', 'Yogurt'
    ],
    meat: [
        'Liver (1 container)', 'Large Salami', 'Turkey Breast',
        'Breast of Veal with pocket and flap (2, 4-5 lb)',
        'Fillet Salmon - skin off (2)', 'French Roasts 5 lb (2)',
        'Deli Turkey (2 packages)', 'Kielbasa (2 packages)',
        'Pastrami (2 packages)', 'Dark Chicken Cutlets (2 trays)',
        'Chuck Roast 5 lb (2)', 'Chopped Meat (3 family packages)',
        'Chicken Wings - Erev Shabbos (3 trays)',
        'Chicken Bottoms for Soup (3 trays)', 'Chicken Cutlets (6 bags)',
        'Meat for Yapchik (6 lb)', 'Gefilte Fish (6 rolls)',
        'Tuna Steaks (8)', 'Chicken Nuggets', 'Chopped Liver',
        'Corned Beef 5 lb (deckle or second cut brisket)',
        'Hamburgers', 'Hot Dogs',
        'Short Ribs for Seder Night', 'Skirt Steak', 'Strip Steak',
        'Tilapia/Moroccan Salmon'
    ],
    spices: [
        'Balsamic Vinegar', 'Cayenne', 'Cinnamon', 'Cumin', 'Garlic Powder',
        'Onion Powder', 'Paprika', 'Pepper', 'Salt', 'Spices (assorted)',
        'Vanilla Extract', 'Vanilla Sugar', 'White Vinegar'
    ],
    beverages: [
        'Orange Juice', 'Grape Juice', 'Dr. Browns Soda', 'Seltzer',
        'Cases of Water Bottles (large and small)',
        'Water Bottles - NOT KIRKLAND',
        'Wine', 'Tequila/Vodka'
    ],
    seder: [
        'Afikomen Bag', 'Bechers', 'Benchers', 'Havdalah Candle',
        'Kittel', 'Matches', 'Matzoh Cover', 'Scissors', 'Seder Plate',
        'Shabbos Lights', 'Sharpie Markers', 'Tape',
        'Hard Plastic - Amazon', 'Yahrzeit Candles'
    ],
    household: [
        'Advil', 'Allergy Meds', 'Aluminum Foil', 'Aluminum Pans',
        'Body Wash', 'Broom', 'Clorox Wipes',
        'Cold Cups with Lids (for Zaidy and Iced Coffee)',
        'Dish Soap', 'Disposable Tablecloths', 'Epipen', 'Games',
        'Garbage Bags', 'Gloves', 'Hot Cups with Lids', 'Laundry Detergent',
        'Listerine', 'Mop', 'Multi-purpose Liquid Cleaner',
        'Neigel Vasser Cups', 'Parchment Paper', 'Plastic Cutlery',
        'Plastic Plates, Bowls, Serving Pieces', 'Q-tips',
        'Shabbos Sponges', 'Shabbos Napkins', 'Shampoo', 'Straws',
        'Suntan Lotion', 'Tea Lights', 'Tissues', 'Toilet Paper',
        'Toothbrushes', 'Toothpaste', 'Tylenol', 'Vaseline', 'Windex'
    ]
};

// ---- State ----
let currentYear = new Date().getFullYear();
let allData = {}; // { year: { categoryId: [ { name, bought, additional, leftover, notes } ] } }
let firebaseDb = null;
let firebaseListener = null;
let syncCode = null;
let ignoreNextFirebaseUpdate = false;

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    loadCategories();
    loadFromStorage();
    initYearSelector();
    initCategoryDropdowns();
    loadYearData();
    tryAutoConnectSync();
});

function loadFromStorage() {
    const saved = localStorage.getItem('pesachTracker');
    if (saved) {
        allData = JSON.parse(saved);
    }
}

function saveToStorage() {
    localStorage.setItem('pesachTracker', JSON.stringify(allData));
    pushToFirebase();
}

function initYearSelector() {
    const sel = document.getElementById('yearSelect');
    const thisYear = new Date().getFullYear();
    for (let y = thisYear + 1; y >= thisYear - 5; y--) {
        const opt = document.createElement('option');
        opt.value = y;
        opt.textContent = y;
        if (y === thisYear) opt.selected = true;
        sel.appendChild(opt);
    }
    currentYear = thisYear;
}

function initCategoryDropdowns() {
    refreshCategoryDropdowns();
}

function refreshCategoryDropdowns() {
    const catFilter = document.getElementById('categoryFilter');
    const catAdd = document.getElementById('newItemCategory');

    // Preserve current selection
    const filterVal = catFilter.value;
    const addVal = catAdd.value;

    // Clear existing options (keep "All" in filter)
    while (catFilter.options.length > 1) catFilter.remove(1);
    catAdd.innerHTML = '';

    CATEGORIES.forEach(cat => {
        const opt1 = document.createElement('option');
        opt1.value = cat.id;
        opt1.textContent = cat.label;
        catFilter.appendChild(opt1);

        const opt2 = document.createElement('option');
        opt2.value = cat.id;
        opt2.textContent = cat.label;
        catAdd.appendChild(opt2);
    });

    // Restore selection
    if (filterVal) catFilter.value = filterVal;
    if (addVal) catAdd.value = addVal;
}

// ---- Category Management ----
let selectedColorIdx = 0;

function openAddCategoryModal() {
    document.getElementById('categoryModal').classList.add('open');
    document.getElementById('newCategoryName').value = '';
    selectedColorIdx = 0;
    renderColorPicker();
}

function closeCategoryModal(event) {
    if (event && event.target !== event.currentTarget) return;
    document.getElementById('categoryModal').classList.remove('open');
}

function renderColorPicker() {
    const picker = document.getElementById('colorPicker');
    picker.innerHTML = CATEGORY_COLORS.map((c, i) =>
        `<div class="color-swatch ${i === selectedColorIdx ? 'selected' : ''}"
              style="background:${c.bg}; border-color:${i === selectedColorIdx ? c.text : 'transparent'}"
              onclick="selectColor(${i})"></div>`
    ).join('');
}

function selectColor(idx) {
    selectedColorIdx = idx;
    renderColorPicker();
}

function addNewCategory() {
    const nameInput = document.getElementById('newCategoryName');
    const name = nameInput.value.trim();
    if (!name) {
        showToast('Please enter a category name', 'error');
        return;
    }

    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    if (CATEGORIES.some(c => c.id === id)) {
        showToast('A category with that name already exists', 'error');
        return;
    }

    const color = CATEGORY_COLORS[selectedColorIdx];
    CATEGORIES.push({
        id,
        label: name,
        color: color.bg,
        textColor: color.text
    });

    saveCategories();
    refreshCategoryDropdowns();
    render();
    closeCategoryModal();
    showToast(`Added category "${name}"`, 'success');
}

// ---- Data Management ----
function getYearData() {
    if (!allData[currentYear]) {
        allData[currentYear] = {};
    }
    // Fill in any missing categories (e.g. newly added ones)
    CATEGORIES.forEach(cat => {
        if (!allData[currentYear][cat.id]) {
            allData[currentYear][cat.id] = (DEFAULT_ITEMS[cat.id] || []).map(name => ({
                name,
                bought: 0,
                additional: 0,
                leftover: 0,
                notes: ''
            }));
        }
    });
    return allData[currentYear];
}

function loadYearData() {
    currentYear = parseInt(document.getElementById('yearSelect').value);
    render();
}

// ---- Rendering ----
function render() {
    const data = getYearData();
    const container = document.getElementById('categoriesContainer');
    container.innerHTML = '';

    const filterCat = document.getElementById('categoryFilter').value;
    const searchTerm = document.getElementById('searchBox').value.toLowerCase().trim();

    let totalItems = 0;
    let totalBought = 0;
    let totalTracked = 0;

    CATEGORIES.forEach(cat => {
        if (filterCat !== 'all' && filterCat !== cat.id) return;

        let items = data[cat.id] || [];
        if (searchTerm) {
            items = items.filter(item => item.name.toLowerCase().includes(searchTerm));
        }
        if (items.length === 0 && searchTerm) return;

        totalItems += items.length;
        items.forEach(item => {
            if (item.bought > 0 || item.additional > 0) totalBought++;
            if (item.leftover > 0 || item.bought > 0) totalTracked++;
        });

        const section = document.createElement('div');
        section.className = 'category-section';
        section.dataset.category = cat.id;

        const catColor = cat.color || '#f5f5f5';
        const catTextColor = cat.textColor || '#333';

        section.innerHTML = `
            <div class="category-header" style="background:${catColor};color:${catTextColor}" onclick="toggleCategory('${cat.id}')">
                <span>
                    ${cat.label}
                    <span class="item-count">(${items.length} items)</span>
                </span>
                <span class="toggle-icon" id="toggle-${cat.id}">▼</span>
            </div>
            <div class="category-body" id="body-${cat.id}">
                <table>
                    <thead>
                        <tr>
                            <th style="width:30px"></th>
                            <th>Item</th>
                            <th class="num-col">Bought</th>
                            <th class="num-col">Added Mid-Pesach</th>
                            <th class="num-col">Total</th>
                            <th class="num-col">Left Over</th>
                            <th class="num-col">Used</th>
                            <th>Notes</th>
                        </tr>
                    </thead>
                    <tbody id="items-${cat.id}">
                        ${items.map((item, idx) => renderItemRow(cat.id, item, idx)).join('')}
                    </tbody>
                </table>
            </div>
        `;
        container.appendChild(section);
    });

    updateSummary(totalItems, totalBought, totalTracked);
}

function renderItemRow(catId, item, idx) {
    const total = (item.bought || 0) + (item.additional || 0);
    const used = total - (item.leftover || 0);
    const leftoverClass = item.leftover > 0 ? 'leftover-positive' : (item.leftover === 0 && total > 0 ? 'leftover-zero' : '');

    return `
        <tr>
            <td>
                <button class="delete-btn" onclick="deleteItem('${catId}', ${idx})" title="Remove item">×</button>
            </td>
            <td class="item-name">${escapeHtml(item.name)}</td>
            <td class="num-cell">
                <input type="number" min="0" value="${item.bought || 0}"
                    onchange="updateField('${catId}', ${idx}, 'bought', this.value)">
            </td>
            <td class="num-cell">
                <input type="number" min="0" value="${item.additional || 0}"
                    onchange="updateField('${catId}', ${idx}, 'additional', this.value)">
            </td>
            <td class="calculated">${total}</td>
            <td class="num-cell">
                <input type="number" min="0" value="${item.leftover || 0}"
                    onchange="updateField('${catId}', ${idx}, 'leftover', this.value)">
            </td>
            <td class="calculated used">${total > 0 ? used : ''}</td>
            <td>
                <input type="text" class="notes-input" value="${escapeHtml(item.notes || '')}"
                    onchange="updateField('${catId}', ${idx}, 'notes', this.value)"
                    placeholder="notes...">
            </td>
        </tr>
    `;
}

function updateSummary(totalItems, totalBought, totalTracked) {
    const bar = document.getElementById('summaryBar');
    bar.innerHTML = `
        <div class="summary-item">
            <span class="summary-dot" style="background:#1a237e"></span>
            <strong>${totalItems}</strong> total items
        </div>
        <div class="summary-item">
            <span class="summary-dot" style="background:#4caf50"></span>
            <strong>${totalBought}</strong> items purchased
        </div>
        <div class="summary-item">
            <span class="summary-dot" style="background:#ff9800"></span>
            <strong>${totalItems - totalBought}</strong> still to buy
        </div>
    `;
}

// ---- Interactions ----
function updateField(catId, idx, field, value) {
    const data = getYearData();
    if (field === 'notes') {
        data[catId][idx][field] = value;
    } else {
        data[catId][idx][field] = Math.max(0, parseInt(value) || 0);
    }
    saveToStorage();

    // Update calculated cells in the same row without full re-render
    const item = data[catId][idx];
    const total = (item.bought || 0) + (item.additional || 0);
    const used = total - (item.leftover || 0);
    const tbody = document.getElementById(`items-${catId}`);
    if (tbody) {
        const row = tbody.rows[idx];
        if (row) {
            row.cells[4].textContent = total;
            row.cells[6].textContent = total > 0 ? used : '';
        }
    }

    showToast('Saved', 'success');
}

function toggleCategory(catId) {
    const body = document.getElementById(`body-${catId}`);
    const icon = document.getElementById(`toggle-${catId}`);
    body.classList.toggle('collapsed');
    icon.parentElement.classList.toggle('collapsed');
}

function filterCategory() {
    render();
}

function addNewItem() {
    const nameInput = document.getElementById('newItemName');
    const catSelect = document.getElementById('newItemCategory');
    const name = nameInput.value.trim();
    if (!name) {
        showToast('Please enter an item name', 'error');
        return;
    }

    const catId = catSelect.value;
    const data = getYearData();
    if (!data[catId]) data[catId] = [];

    // Check for duplicates
    if (data[catId].some(item => item.name.toLowerCase() === name.toLowerCase())) {
        showToast('Item already exists in this category', 'error');
        return;
    }

    data[catId].push({ name, bought: 0, additional: 0, leftover: 0, notes: '' });
    saveToStorage();
    nameInput.value = '';
    render();
    showToast(`Added "${name}" to ${CATEGORIES.find(c => c.id === catId).label}`, 'success');
}

function deleteItem(catId, idx) {
    const data = getYearData();
    const name = data[catId][idx].name;
    if (confirm(`Remove "${name}" from the list?`)) {
        data[catId].splice(idx, 1);
        saveToStorage();
        render();
        showToast(`Removed "${name}"`, 'success');
    }
}

function saveData() {
    saveToStorage();
    showToast('All data saved!', 'success');
}

function resetQuantities() {
    if (!confirm('Reset all quantities (bought, additional, leftover) to 0 for ' + currentYear + '? Item names will be kept.')) return;
    const data = getYearData();
    Object.keys(data).forEach(catId => {
        data[catId].forEach(item => {
            item.bought = 0;
            item.additional = 0;
            item.leftover = 0;
            item.notes = '';
        });
    });
    saveToStorage();
    render();
    showToast('Quantities reset', 'success');
}

// ---- Excel Export ----
function exportToExcel() {
    const data = getYearData();
    const wb = XLSX.utils.book_new();

    // Summary sheet
    const summaryRows = [
        ['Pesach Supplies Summary - ' + currentYear],
        [],
        ['Category', 'Item', 'Bought', 'Added Mid-Pesach', 'Total', 'Left Over', 'Used', 'Notes']
    ];

    CATEGORIES.forEach(cat => {
        const items = data[cat.id] || [];
        items.forEach(item => {
            const total = (item.bought || 0) + (item.additional || 0);
            const used = total - (item.leftover || 0);
            summaryRows.push([
                cat.label,
                item.name,
                item.bought || 0,
                item.additional || 0,
                total,
                item.leftover || 0,
                total > 0 ? used : 0,
                item.notes || ''
            ]);
        });
    });

    const ws = XLSX.utils.aoa_to_sheet(summaryRows);

    // Set column widths
    ws['!cols'] = [
        { wch: 30 }, // Category
        { wch: 40 }, // Item
        { wch: 10 }, // Bought
        { wch: 16 }, // Added
        { wch: 10 }, // Total
        { wch: 12 }, // Left Over
        { wch: 10 }, // Used
        { wch: 25 }, // Notes
    ];

    XLSX.utils.book_append_sheet(wb, ws, 'All Items');

    // Individual category sheets
    CATEGORIES.forEach(cat => {
        const items = data[cat.id] || [];
        if (items.length === 0) return;

        const rows = [
            [cat.label + ' - Pesach ' + currentYear],
            [],
            ['Item', 'Bought', 'Added Mid-Pesach', 'Total', 'Left Over', 'Used', 'Notes']
        ];

        items.forEach(item => {
            const total = (item.bought || 0) + (item.additional || 0);
            const used = total - (item.leftover || 0);
            rows.push([
                item.name,
                item.bought || 0,
                item.additional || 0,
                total,
                item.leftover || 0,
                total > 0 ? used : 0,
                item.notes || ''
            ]);
        });

        const catWs = XLSX.utils.aoa_to_sheet(rows);
        catWs['!cols'] = [
            { wch: 40 }, { wch: 10 }, { wch: 16 }, { wch: 10 }, { wch: 12 }, { wch: 10 }, { wch: 25 }
        ];
        XLSX.utils.book_append_sheet(wb, catWs, cat.label.substring(0, 31));
    });

    // Shopping list sheet (items with 0 bought)
    const shoppingRows = [
        ['Shopping List - Pesach ' + currentYear],
        [],
        ['Category', 'Item']
    ];
    CATEGORIES.forEach(cat => {
        const items = (data[cat.id] || []).filter(i => (i.bought || 0) === 0 && (i.additional || 0) === 0);
        items.forEach(item => {
            shoppingRows.push([cat.label, item.name]);
        });
    });
    const shopWs = XLSX.utils.aoa_to_sheet(shoppingRows);
    shopWs['!cols'] = [{ wch: 30 }, { wch: 40 }];
    XLSX.utils.book_append_sheet(wb, shopWs, 'Shopping List');

    XLSX.writeFile(wb, `Pesach_Supplies_${currentYear}.xlsx`);
    showToast('Excel file downloaded!', 'success');
}

// ---- Data Export/Import ----
function exportData() {
    const exportObj = {
        data: allData,
        categories: CATEGORIES
    };
    const json = JSON.stringify(exportObj);
    navigator.clipboard.writeText(json).then(() => {
        showToast('Data copied to clipboard! Paste it on your other device.', 'success');
    }).catch(() => {
        // Fallback: show in a prompt
        prompt('Copy this data:', json);
    });
}

function openImportModal() {
    document.getElementById('importModal').classList.add('open');
    document.getElementById('importDataInput').value = '';
}

function closeImportModal(event) {
    if (event && event.target !== event.currentTarget) return;
    document.getElementById('importModal').classList.remove('open');
}

function importData() {
    const raw = document.getElementById('importDataInput').value.trim();
    if (!raw) {
        showToast('Please paste data first', 'error');
        return;
    }
    try {
        const imported = JSON.parse(raw);
        if (imported.data) {
            allData = imported.data;
            localStorage.setItem('pesachTracker', JSON.stringify(allData));
        }
        if (imported.categories && Array.isArray(imported.categories)) {
            CATEGORIES = imported.categories;
            saveCategories();
            refreshCategoryDropdowns();
        }
        render();
        saveToStorage();
        closeImportModal();
        showToast('Data imported successfully!', 'success');
    } catch (e) {
        // Try as raw pesachTracker data (backwards compatible)
        try {
            allData = JSON.parse(raw);
            localStorage.setItem('pesachTracker', JSON.stringify(allData));
            render();
            saveToStorage();
            closeImportModal();
            showToast('Data imported successfully!', 'success');
        } catch (e2) {
            showToast('Invalid data format', 'error');
        }
    }
}

// ---- Utilities ----
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function showToast(msg, type) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = 'toast show ' + (type || '');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.className = 'toast';
    }, 2000);
}

// ============================================================
// Firebase Sync
// ============================================================

function parseFirebaseConfig(raw) {
    try {
        // Try JSON parse first
        return JSON.parse(raw);
    } catch (e) {
        // Handle JS object format (unquoted keys)
        try {
            const cleaned = raw
                .replace(/\/\/.*$/gm, '')     // remove comments
                .replace(/,\s*}/g, '}')       // remove trailing commas
                .replace(/(\w+)\s*:/g, '"$1":') // quote keys
                .replace(/'/g, '"');           // single to double quotes
            return JSON.parse(cleaned);
        } catch (e2) {
            return null;
        }
    }
}

function getSyncRef(path) {
    if (!firebaseDb || !syncCode) return null;
    return firebaseDb.ref('pesach/' + syncCode + (path ? '/' + path : ''));
}

function pushToFirebase() {
    const ref = getSyncRef('data');
    if (!ref) return;
    ignoreNextFirebaseUpdate = true;
    ref.set(allData).then(() => {
        ignoreNextFirebaseUpdate = false;
    }).catch(err => {
        ignoreNextFirebaseUpdate = false;
        console.error('Firebase push error:', err);
    });
}

function pushCategoriesToFirebase() {
    const ref = getSyncRef('categories');
    if (!ref) return;
    ref.set(CATEGORIES).catch(err => {
        console.error('Firebase categories push error:', err);
    });
}

function updateSyncStatus(connected) {
    const el = document.getElementById('syncStatus');
    if (connected) {
        el.className = 'sync-status connected';
        el.querySelector('.sync-label').textContent = 'Synced';
    } else {
        el.className = 'sync-status disconnected';
        el.querySelector('.sync-label').textContent = 'Offline';
    }
}

function connectToFirebase(config, code) {
    // Disconnect existing
    disconnectFirebase();

    try {
        const app = firebase.initializeApp(config, 'pesachSync');
        firebaseDb = firebase.database(app);
        syncCode = code.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');

        // Save config for auto-reconnect
        localStorage.setItem('pesachFirebaseConfig', JSON.stringify(config));
        localStorage.setItem('pesachSyncCode', syncCode);

        // Listen for data changes
        const dataRef = getSyncRef('data');
        firebaseListener = dataRef.on('value', snapshot => {
            if (ignoreNextFirebaseUpdate) return;
            const remoteData = snapshot.val();
            if (remoteData) {
                allData = remoteData;
                localStorage.setItem('pesachTracker', JSON.stringify(allData));
                render();
            }
        });

        // Listen for category changes
        const catRef = getSyncRef('categories');
        catRef.on('value', snapshot => {
            const remoteCats = snapshot.val();
            if (remoteCats && Array.isArray(remoteCats)) {
                CATEGORIES = remoteCats;
                localStorage.setItem('pesachCategories', JSON.stringify(CATEGORIES));
                refreshCategoryDropdowns();
                render();
            }
        });

        // Migrate old data format (stored at root instead of /data)
        const rootRef = getSyncRef();
        rootRef.once('value', snapshot => {
            const rootData = snapshot.val();
            if (rootData && !rootData.data && !rootData.categories) {
                // Old format: year data at root level — migrate to /data
                console.log('Migrating old Firebase data format...');
                allData = rootData;
                localStorage.setItem('pesachTracker', JSON.stringify(allData));
                // Move to new structure
                rootRef.set({ data: rootData, categories: CATEGORIES }).then(() => {
                    console.log('Migration complete');
                    render();
                });
            }
        });

        // Push current data if remote is empty
        dataRef.once('value', snapshot => {
            if (!snapshot.val() && Object.keys(allData).length > 0) {
                pushToFirebase();
            }
        });
        catRef.once('value', snapshot => {
            if (!snapshot.val() && CATEGORIES.length > 0) {
                pushCategoriesToFirebase();
            }
        });

        updateSyncStatus(true);
        return true;
    } catch (err) {
        console.error('Firebase connect error:', err);
        return false;
    }
}

function disconnectFirebase() {
    if (firebaseListener && getSyncRef('data')) {
        getSyncRef('data').off('value', firebaseListener);
    }
    if (getSyncRef('categories')) {
        getSyncRef('categories').off('value');
    }
    firebaseListener = null;

    // Delete the Firebase app instance if it exists
    try {
        const app = firebase.app('pesachSync');
        app.delete();
    } catch (e) {
        // App doesn't exist, that's fine
    }

    firebaseDb = null;
    syncCode = null;
    updateSyncStatus(false);
}

function tryAutoConnectSync() {
    const savedConfig = localStorage.getItem('pesachFirebaseConfig');
    const savedCode = localStorage.getItem('pesachSyncCode');
    if (savedConfig && savedCode) {
        try {
            const config = JSON.parse(savedConfig);
            connectToFirebase(config, savedCode);
        } catch (e) {
            console.error('Auto-connect failed:', e);
        }
    }
}

// ---- Sync Modal UI ----

function openSyncModal() {
    const modal = document.getElementById('syncModal');
    modal.classList.add('open');

    if (firebaseDb && syncCode) {
        document.getElementById('syncSetupView').style.display = 'none';
        document.getElementById('syncConnectedView').style.display = 'block';
        document.getElementById('connectedSyncCode').textContent = syncCode;
    } else {
        document.getElementById('syncSetupView').style.display = 'block';
        document.getElementById('syncConnectedView').style.display = 'none';

        // Pre-fill if saved
        const savedConfig = localStorage.getItem('pesachFirebaseConfig');
        const savedCode = localStorage.getItem('pesachSyncCode');
        if (savedConfig) {
            document.getElementById('firebaseConfigInput').value = savedConfig;
        }
        if (savedCode) {
            document.getElementById('syncCodeInput').value = savedCode;
        }
    }
}

function closeSyncModal(event) {
    if (event && event.target !== event.currentTarget) return;
    document.getElementById('syncModal').classList.remove('open');
}

function connectSync() {
    const configRaw = document.getElementById('firebaseConfigInput').value.trim();
    const code = document.getElementById('syncCodeInput').value.trim();

    if (!configRaw) {
        showToast('Please paste your Firebase config', 'error');
        return;
    }
    if (!code) {
        showToast('Please enter a sync code', 'error');
        return;
    }

    const config = parseFirebaseConfig(configRaw);
    if (!config || !config.databaseURL) {
        showToast('Invalid config - make sure it includes databaseURL', 'error');
        return;
    }

    const success = connectToFirebase(config, code);
    if (success) {
        showToast('Connected! Syncing data...', 'success');
        closeSyncModal();
    } else {
        showToast('Failed to connect - check your config', 'error');
    }
}

function disconnectSync() {
    disconnectFirebase();
    localStorage.removeItem('pesachFirebaseConfig');
    localStorage.removeItem('pesachSyncCode');
    showToast('Disconnected from sync', 'success');
    closeSyncModal();
}
