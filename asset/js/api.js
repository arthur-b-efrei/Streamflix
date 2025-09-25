import { BASE_URL, defaultHeaders, IMAGE_BASE_URL } from './config.js';

const handleResponse = async (res) => {
    if (!res.ok) {
        const info = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status} ${res.statusText} - ${info}`);
    }
    return res.json();
};

export async function fetchJson(path, params = {}) {
    const url = new URL(`${BASE_URL}${path}`);
    Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
    });
    const res = await fetch(url.toString(), { headers: defaultHeaders, cache: 'no-store' });
    return handleResponse(res);
}

export function posterUrl(path, size = 'w342') {
    if (!path) return '';
    return `${IMAGE_BASE_URL}/${size}${path}`;
}

