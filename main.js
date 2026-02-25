import { fetchHero, fetchByGenreAPI, searchAnimeAPI } from "./api.js";
import { updateLibraryCount, renderHero, renderGrid, renderLibrary } from "./ui.js";
import { setFilter } from "./state.js";

/* =========================
   INITIAL LOAD
========================= */
document.addEventListener("DOMContentLoaded", async () => {
    updateLibraryCount();

    const heroData = await fetchHero();
    renderHero(heroData);

    const topData = await fetchByGenreAPI(null);
    renderGrid(topData);

    renderLibrary();
});

/* =========================
   SEARCH
========================= */
document
    .getElementById("searchInput")
    .addEventListener("keypress", async (e) => {
        if (e.key === "Enter") {
            const data = await searchAnimeAPI(e.target.value);
            renderGrid(data);
        }
    });

/* =========================
   GLOBAL FUNCTIONS (IMPORTANT)
   Karena HTML pakai onclick=""
========================= */

window.fetchByGenre = async function (genreId, btn) {
    const data = await fetchByGenreAPI(genreId);
    renderGrid(data);

    document
        .querySelectorAll(".genre-btn")
        .forEach((b) => b.classList.remove("active"));

    if (btn) btn.classList.add("active");
};

window.switchTab = function (tab) {
    const discover = document.getElementById("view-discover");
    const library = document.getElementById("view-library");

    discover.classList.toggle("hidden", tab !== "discover");
    library.classList.toggle("hidden", tab !== "library");

    if (tab === "library") {
        renderLibrary();
    }
};

window.filterLibrary = function (status) {
    setFilter(status);

    document.querySelectorAll(".lib-filter").forEach((btn) => {
        const isActive = btn.textContent.trim() === status;
        btn.classList.toggle("bg-gray-700", isActive);
        btn.classList.toggle("text-white", isActive);
        btn.classList.toggle("text-gray-400", !isActive);
    });

    renderLibrary();
};

window.closeVideo = function () {
    const modal = document.getElementById("video-modal");
    const frame = document.getElementById("video-frame");
    const noMsg = document.getElementById("no-video-msg");
    modal.classList.add("hidden");
    if (frame) frame.src = "";
    if (noMsg) noMsg.classList.add("hidden");
};
