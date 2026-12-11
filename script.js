const API_KEY = 'c9eab53c';
const API_URL = 'https://www.omdbapi.com/';
const FALLBACK_POSTER = 'https://placehold.co/300x450/1e293b/94a3b8?text=Немає+постера';

const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('resultsContainer');
const statusMessage = document.getElementById('statusMessage');

let debounceTimer = null;
let abortController = null;

searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim();

    clearTimeout(debounceTimer);

    if (!query) {
        if (abortController) abortController.abort();
        resultsContainer.innerHTML = '';
        setStatus('');
        return;
    }

    debounceTimer = setTimeout(() => {
        fetchMovies(query);
    }, 400);
});

async function fetchMovies(query) {
    if (abortController) {
        abortController.abort();
    }
    abortController = new AbortController();

    setStatus('Пошук...');

    try {
        const url = `${API_URL}?s=${encodeURIComponent(query)}&apikey=${encodeURIComponent(API_KEY)}`;
        const response = await fetch(url, { signal: abortController.signal });

        if (!response.ok) {
            throw new Error(`Помилка сервера (HTTP ${response.status})`);
        }

        const data = await response.json();

        if (data.Response === 'False') {
            resultsContainer.innerHTML = '';
            setStatus(translateApiError(data.Error), true);
            return;
        }

        setStatus(`Знайдено результатів: ${data.totalResults}`);
        displayResults(data.Search);

    } catch (error) {
        if (error.name === 'AbortError') return;

        resultsContainer.innerHTML = '';
        setStatus(
            navigator.onLine 
                ? `Не вдалося завантажити дані: ${error.message}` 
                : 'Відсутнє підключення до інтернету.',
            true
        );
    }
}

function displayResults(results) {
    resultsContainer.innerHTML = '';
    const fragment = document.createDocumentFragment();

    results.forEach(movie => {
        const card = document.createElement('article');
        card.className = 'bg-slate-800 border border-slate-700 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40';

        const posterUrl = (movie.Poster && movie.Poster !== 'N/A') ? movie.Poster : FALLBACK_POSTER;

        card.innerHTML = `
            <div class="aspect-[2/3] bg-slate-950 overflow-hidden">
                <img 
                    src="${escapeHtml(posterUrl)}" 
                    alt="Постер: ${escapeHtml(movie.Title)}" 
                    loading="lazy"
                    class="w-full h-full object-cover block"
                >
            </div>
            <div class="p-4 flex flex-col gap-2 flex-grow">
                <h3 class="text-base font-semibold text-slate-100 line-clamp-2" title="${escapeHtml(movie.Title)}">
                    ${escapeHtml(movie.Title)}
                </h3>
                <div class="flex justify-between items-center mt-auto pt-2 text-xs text-slate-400">
                    <span>${escapeHtml(movie.Year)}</span>
                    <span class="bg-sky-400/15 text-sky-400 px-2 py-0.5 rounded-md capitalize font-medium">
                        ${escapeHtml(movie.Type)}
                    </span>
                </div>
            </div>
        `;

        const img = card.querySelector('img');
        img.addEventListener('error', () => {
            img.src = FALLBACK_POSTER;
        }, { once: true });

        fragment.appendChild(card);
    });

    resultsContainer.appendChild(fragment);
}

function setStatus(text, isError = false) {
    statusMessage.textContent = text;
    statusMessage.classList.toggle('text-red-400', isError);
    statusMessage.classList.toggle('text-slate-400', !isError);
}

function translateApiError(apiError) {
    const errorsMap = {
        'Movie not found!': 'За вашим запитом нічого не знайдено.',
        'Too many results.': 'Занадто короткий запит. Введіть більше символів.',
        'Invalid API key!': 'Помилка конфігурації: недійсний ключ API.'
    };
    return errorsMap[apiError] || `Помилка API: ${apiError}`;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
}