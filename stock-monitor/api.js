import { Product } from './product.js';

const BASE_URL = 'https://services.odata.org/V4/Northwind/Northwind.svc/';

export async function fetchProducts() {
    let url = BASE_URL + 'Products?$expand=Category,Supplier';
    const items = [];

    while (url) {
        const response = await fetch(url, { signal: AbortSignal.timeout(10000) });

        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }

        const data = await response.json();

        items.push(...data.value);

        const nextLink = data['@odata.nextLink'];
        url = nextLink ? new URL(nextLink, BASE_URL).href : null;
    }

    return items.map((item) => new Product(item));
}
