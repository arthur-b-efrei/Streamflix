import { posterUrl } from './api.js';

export function renderCard(item, mediaType) {
    const title = item.title || item.name || 'Sans titre';
    const path = item.poster_path || item.backdrop_path || '';
    const src342 = posterUrl(path, 'w342');
    const src185 = posterUrl(path, 'w185');
    const src500 = posterUrl(path, 'w500');
    const alt = `${title} - affiche`;
    const imgTag = path
        ? `<img src="${src342}" srcset="${src185} 185w, ${src342} 342w, ${src500} 500w" sizes="(max-width: 479px) 50vw, (max-width: 767px) 33vw, (max-width: 1023px) 25vw, (max-width: 1279px) 20vw, 16vw" alt="${escapeHtml(alt)}" loading="lazy" style="width:100%;height:100%;object-fit:cover" />`
        : `<div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg,#2a2f3a,#1a1f28)"></div>`;

    return `
    <article class="card" role="listitem" tabindex="0" aria-label="${escapeHtml(title)}">
        ${imgTag}
    </article>`;
}

export function renderInto(container, items, mediaType) {
    container.innerHTML = items.map(i => renderCard(i, mediaType)).join('');
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

