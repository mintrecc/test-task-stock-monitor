import { fetchProducts } from './api.js';

const searchInput = document.querySelector('#product-search');
const categorySelect = document.querySelector('#category-filter');
const sortSelect = document.querySelector('#product-sort');
const refreshButton = document.querySelector('#refresh-btn');
const retryButton = document.querySelector('#products-retry');
const resetButton = document.querySelector('#products-reset-filters');

const loadingBox = document.querySelector('#products-loading');
const errorBox = document.querySelector('#products-error');
const errorText = document.querySelector('#products-error-text');
const emptyBox = document.querySelector('#products-empty');

const table = document.querySelector('#products-table');
const tableBody = document.querySelector('#products-body');

const countElement = document.querySelector('#products-count');
const reorderElement = document.querySelector('#products-to-reorder');
const valueElement = document.querySelector('#stock-value');

let products = [];

async function loadProducts() {
    loadingBox.hidden = false;
    errorBox.hidden = true;
    emptyBox.hidden = true;
    table.hidden = true;
    refreshButton.disabled = true;
    showTotals(null);

    try {
        products = await fetchProducts();
        fillCategories();
        render();
    } catch (error) {
        console.error(error);
        errorText.textContent = 'Failed to load products. Check your connection and try again.';
        errorBox.hidden = false;
    } finally {
        loadingBox.hidden = true;
        refreshButton.disabled = false;
    }
}

function fillCategories() {
    const selected = categorySelect.value;
    const names = [...new Set(products.map((product) => product.category))].sort();

    categorySelect.replaceChildren(new Option('All categories', 'all'));
    for (const name of names) {
        categorySelect.add(new Option(name, name));
    }

    categorySelect.value = names.includes(selected) ? selected : 'all';
}

function getVisibleProducts() {
    const search = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;

    const result = products.filter((product) => {
        const matchesName = product.name.toLowerCase().includes(search);
        const matchesCategory = category === 'all' || product.category === category;
        return matchesName && matchesCategory;
    });

    if (sortSelect.value === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortSelect.value === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortSelect.value === 'stock-asc') result.sort((a, b) => a.stock - b.stock);
    if (sortSelect.value === 'stock-desc') result.sort((a, b) => b.stock - a.stock);

    return result;
}

function createRow(product) {
    const row = document.createElement('tr');

    if (product.needsReorder()) {
        row.classList.add('row-reorder');
    }

    let status = 'OK';
    if (product.needsReorder()) status = 'Needs reorder';
    else if (product.discontinued) status = 'Discontinued';

    const cells = [
        ['Name', product.name],
        ['Category', product.category],
        ['Supplier', product.supplier],
        ['Price', product.price.toFixed(2)],
        ['Stock', product.stock],
        ['Status', status],
    ];

    for (const [label, value] of cells) {
        const cell = document.createElement('td');
        cell.dataset.label = label;
        cell.textContent = value;
        row.append(cell);
    }

    return row;
}

function showTotals(list) {
    if (list === null) {
        countElement.textContent = '-';
        reorderElement.textContent = '-';
        valueElement.textContent = '-';
        return;
    }

    countElement.textContent = list.length;
    reorderElement.textContent = list.filter((product) => product.needsReorder()).length;

    const total = list.reduce((sum, product) => sum + product.stockValue, 0);
    valueElement.textContent = total.toFixed(2);
}

function render() {
    const visible = getVisibleProducts();

    tableBody.replaceChildren(...visible.map(createRow));
    showTotals(visible);

    table.hidden = visible.length === 0;
    emptyBox.hidden = visible.length > 0;
    resetButton.hidden = products.length === 0;
}

function resetFilters() {
    searchInput.value = '';
    categorySelect.value = 'all';
    sortSelect.value = 'default';
    render();
}

searchInput.addEventListener('input', render);
categorySelect.addEventListener('change', render);
sortSelect.addEventListener('change', render);
resetButton.addEventListener('click', resetFilters);
refreshButton.addEventListener('click', loadProducts);
retryButton.addEventListener('click', loadProducts);

loadProducts();
