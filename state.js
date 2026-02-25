import { STORAGE_KEY } from "./config.js";

/* =========================
   STATE
========================= */

let _library = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let _currentFilter = "All";

/* =========================
   GETTERS
========================= */

export function getLibrary() {
    return _library;
}

export function getFilter() {
    return _currentFilter;
}

/* =========================
   SETTERS
========================= */

export function setLibrary(newLib) {
    _library = newLib;
}

export function setFilter(filter) {
    _currentFilter = filter;
}

/* =========================
   SAVE
========================= */

export function saveLibrary() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_library));
}