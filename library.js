import { getLibrary, setLibrary, saveLibrary } from "./state.js";
import { showToast } from "./utils.js";
import { renderLibrary, updateLibraryCount } from "./ui.js";

/* =========================
   ADD
========================= */
export function addToLibrary(id, title, img, score) {
    const library = getLibrary();

    if (library.some(x => x.id == id)) {
        showToast("Already in library", true);
        return;
    }

    const newItem = {
        id,
        title,
        img,
        score,
        status: "Watching"
    };

    setLibrary([newItem, ...library]);
    saveLibrary();

    renderLibrary();
    updateLibraryCount();
    showToast("Added to library");
}

/* =========================
   REMOVE
========================= */
export function removeFromLibrary(id) {
    const library = getLibrary();
    const updated = library.filter(x => x.id != id);

    setLibrary(updated);
    saveLibrary();

    renderLibrary();
    updateLibraryCount();
    showToast("Removed", true);
}

/* =========================
   UPDATE STATUS
========================= */
export function updateStatus(id, newStatus) {
    const library = getLibrary();
    const item = library.find(x => x.id == id);

    if (!item) return;

    item.status = newStatus;

    setLibrary([...library]);
    saveLibrary();
    renderLibrary();
    showToast("Status updated");
}
