import { addToLibrary, removeFromLibrary, updateStatus } from "./library.js";
import { getLibrary, getFilter } from "./state.js";

/* =========================
   RENDER HERO
========================= */
export function renderHero(response) {
    if (!response?.data?.length) return;

    const hero = response.data[0];

    const title = document.getElementById("hero-title");
    const desc = document.getElementById("hero-desc");
    const img = document.getElementById("hero-img");
    const addBtn = document.getElementById("hero-add-btn");
    const playBtn = document.getElementById("hero-play-btn");

    title.textContent = hero.title;
    desc.textContent = hero.synopsis || "No description";
    img.src = hero.images.jpg.large_image_url;
    img.classList.remove("hidden");

    addBtn.onclick = () => {
        addToLibrary(
            hero.mal_id,
            hero.title,
            hero.images.jpg.image_url,
            hero.score
        );
    };

    playBtn.onclick = () => {
        const modal = document.getElementById("video-modal");
        const frame = document.getElementById("video-frame");
        const noMsg = document.getElementById("no-video-msg");
        const modalTitle = document.getElementById("modal-title");

        const embed =
            hero?.trailer?.embed_url ||
            (hero?.trailer?.youtube_id
                ? `https://www.youtube.com/embed/${hero.trailer.youtube_id}`
                : null);

        modalTitle.textContent = `${hero.title} - Trailer`;

        if (embed) {
            noMsg.classList.add("hidden");
            frame.src = embed.includes("?") ? `${embed}&autoplay=1` : `${embed}?autoplay=1`;
            modal.classList.remove("hidden");
        } else {
            frame.src = "";
            noMsg.classList.remove("hidden");
            modal.classList.remove("hidden");
        }
    };
}

/* =========================
   RENDER DISCOVER GRID
========================= */
export function renderGrid(response) {
    if (!response?.data) return;

    const grid = document.getElementById("discover-grid");
    grid.innerHTML = "";

    response.data.forEach(anime => {
        const card = document.createElement("div");
        card.className =
            "poster-card bg-[#15171e] rounded-xl overflow-hidden border border-gray-800 hover:border-gray-600 transition cursor-pointer";

        card.innerHTML = `
            <img src="${anime.images.jpg.image_url}" 
                 class="w-full h-56 object-cover">

            <div class="p-3">
                <h3 class="text-sm font-semibold text-white line-clamp-2 mb-2">
                    ${anime.title}
                </h3>

                <p class="text-xs text-gray-400 mb-3">
                    ⭐ ${anime.score ?? "N/A"}
                </p>

                <button class="add-btn w-full bg-blue-600 hover:bg-blue-700 text-white text-xs py-2 rounded-lg">
                    Add to Library
                </button>
            </div>
        `;

        card.addEventListener("click", (e) => {
            if (e.target.classList.contains("add-btn")) return;
            window.open(anime.url, "_blank");
        });

        card.querySelector(".add-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            addToLibrary(
                anime.mal_id,
                anime.title,
                anime.images.jpg.image_url,
                anime.score
            );
        });

        grid.appendChild(card);
    });
}

/* =========================
   RENDER LIBRARY (FIX FILTER)
========================= */
export function renderLibrary() {
    const grid = document.getElementById("library-grid");
    const empty = document.getElementById("empty-library");

    const library = getLibrary();
    const filter = getFilter();

    grid.innerHTML = "";

    let filtered = library;

    if (filter !== "All") {
        filtered = library.filter(item => item.status === filter);
    }

    if (filtered.length === 0) {
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className =
            "bg-[#15171e] rounded-xl overflow-hidden border border-gray-800";

        card.innerHTML = `
            <img src="${item.img}" class="w-full h-56 object-cover">

            <div class="p-3">
                <h3 class="text-sm font-semibold text-white mb-2">
                    ${item.title}
                </h3>

                <select class="status-select w-full mb-2 bg-gray-800 text-xs p-2 rounded">
                    <option value="Watching">Watching</option>
                    <option value="Completed">Completed</option>
                </select>

                <button class="remove-btn w-full bg-red-600 hover:bg-red-700 text-white text-xs py-2 rounded">
                    Remove
                </button>
            </div>
        `;

        const select = card.querySelector(".status-select");
        select.value = item.status;

        select.addEventListener("change", () => {
            updateStatus(item.id, select.value);
        });

        card.querySelector(".remove-btn")
            .addEventListener("click", () => {
                removeFromLibrary(item.id);
            });

        grid.appendChild(card);
    });
}

/* =========================
   UPDATE COUNT
========================= */
export function updateLibraryCount() {
    const count = getLibrary().length;

    const desktop = document.getElementById("lib-count");
    const mobile = document.getElementById("mobile-lib-count");

    if (desktop) desktop.textContent = count;
    if (mobile) mobile.textContent = count;
}
