export function escapeHtml(text) {
    return text ? text.replace(/'/g, "&apos;").replace(/"/g, "&quot;") : "";
}

export function showToast(msg, isError = false) {
    const t = document.getElementById('toast');
    document.getElementById('toast-msg').innerText = msg;
    document.getElementById('toast-icon').innerHTML =
        isError
        ? '<i class="fa-solid fa-circle-exclamation text-red-500"></i>'
        : '<i class="fa-solid fa-circle-check text-green-500"></i>';

    t.classList.remove('translate-x-64');
    setTimeout(() => t.classList.add('translate-x-64'), 3000);
}