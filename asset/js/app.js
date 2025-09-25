import { fetchJson } from './api.js';
import { renderInto } from './render.js';

document.addEventListener('DOMContentLoaded', async () => {
    document.querySelectorAll('.media-rail[data-feed], .gallery[data-feed]').forEach(async (rail) => {
        const feed = rail.getAttribute('data-feed');
        const type = rail.getAttribute('data-type');
        try {
            const { results } = await getFeed(feed, type);
            renderInto(rail, results.slice(0, 18), type);
        } catch (err) {
            rail.setAttribute('aria-live', 'polite');
            rail.innerHTML = placeholderCards(12);
            console.error(err);
        }
    });
});

async function getFeed(feed, type) {
    switch (feed) {
        case 'trending':
            return fetchJson(`/trending/${type}/week`);
        case 'popular':
            return fetchJson(`/${type}/popular`);
        case 'now_playing':
            return fetchJson(`/movie/now_playing`);
        case 'top_rated':
            return fetchJson(`/${type}/top_rated`);
        case 'upcoming':
            return fetchJson(`/movie/upcoming`);
        case 'on_the_air':
            return fetchJson(`/tv/on_the_air`);
        case 'airing_today':
            return fetchJson(`/tv/airing_today`);
        default:
            return { results: [] };
    }
}

function placeholderCards(n) {
    return Array.from({ length: n }).map(() => '<article class="card"></article>').join('');
}

