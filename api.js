import { API_BASE } from "./config.js";

export async function fetchJSON(url) {
    const res = await fetch(url);
    return res.json();
}

export async function fetchTopAiring() {
    return fetchJSON(`${API_BASE}/top/anime?filter=airing&limit=12`);
}

export async function fetchHero() {
    return fetchJSON(`${API_BASE}/top/anime?filter=airing&limit=1`);
}

export async function fetchByGenreAPI(genreId) {
    if(!genreId) {
        return fetchTopAiring();
    }
    return fetchJSON(`${API_BASE}/anime?genres=${genreId}&order_by=score&sort=desc&limit=12`);
}

export async function searchAnimeAPI(query) {
    return fetchJSON(`${API_BASE}/anime?q=${query}&limit=12`);
}