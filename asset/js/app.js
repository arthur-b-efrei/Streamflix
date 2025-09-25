import { fetchJson } from './api.js';
import { renderInto } from './render.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Rendu des sections alimentées par un feed prédéfini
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

    // Initialiser la recherche (formulaire entête + paramètre d'URL ?q=)
    setupSearch();
    const url = new URL(window.location.href);
    const q = (url.searchParams.get('q') || '').trim();
    if (q) {
        performSearch(q);
        const input = document.querySelector('.search-input');
        if (input) input.value = q;
    }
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

// --- Recherche ---
function setupSearch() {
    const form = document.querySelector('form.search');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('.search-input');
        const query = (input?.value || '').trim();
        if (!query) return;
        // Met à jour l'URL et lance la recherche
        const url = new URL(window.location.href);
        url.searchParams.set('q', query);
        history.replaceState({}, '', url);
        performSearch(query);
    });
}

async function performSearch(query) {
    const main = document.getElementById('main') || document.querySelector('main');
    if (!main) return;

    // Crée une section de résultats si absente
    let section = main.querySelector('#search-results');
    if (!section) {
        section = document.createElement('section');
        section.id = 'search-results';
        section.className = 'container stack mt-6';
        section.setAttribute('aria-labelledby', 'search-title');
        section.innerHTML = `
            <div class="section-header">
                <h2 id="search-title" class="section-title">Résultats de recherche</h2>
            </div>
            <div class="gallery" role="list" aria-label="Résultats"></div>
        `;
        // Insère en haut du main, avant les autres sections
        main.prepend(section);
    }

    const list = section.querySelector('.gallery');
    if (!list) return;

    // Feedback de chargement
    list.setAttribute('aria-live', 'polite');
    list.innerHTML = placeholderCards(12);

    try {
        const { results = [] } = await fetchJson('/search/multi', {
            query,
            include_adult: false,
            language: 'fr-FR',
            page: 1
        });

        // Filtrer éléments pertinents (films/séries avec image)
        const filtered = results.filter(r =>
            (r.media_type === 'movie' || r.media_type === 'tv') && (r.poster_path || r.backdrop_path)
        ).slice(0, 24);

        // Rendu
        if (filtered.length === 0) {
            list.innerHTML = '<p class="muted">Aucun résultat trouvé.</p>';
        } else {
            renderInto(list, filtered, 'movie');
        }

        // Mettre à jour le titre
        const title = section.querySelector('#search-title');
        if (title) title.textContent = `Résultats pour "${query}"`;
    } catch (err) {
        console.error(err);
        list.innerHTML = '<p class="muted">Une erreur est survenue lors de la recherche.</p>';
    }
}

