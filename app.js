const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();

    const user = tg.initDataUnsafe?.user;
    if (user) {
        const badge = document.getElementById("user-badge");
        badge.textContent = user.first_name || user.username || "Пользователь";
    }
}

function switchTab(tabName, btnEl) {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));

    document.getElementById(`tab-${tabName}`).classList.add("active");
    btnEl.classList.add("active");
}

function sendAction(action, payload = {}) {
    const data = JSON.stringify({ action, ...payload });
    if (tg && tg.initData) {
        tg.sendData(data);
        tg.close();
    } else {
        alert(`Отправлено боту:\n${data}`);
    }
}

function submitChat() {
    const input = document.getElementById("chat-input");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    sendAction("chat", { text });
}

function submitDraw() {
    const prompt = document.getElementById("draw-prompt").value.trim();
    if (!prompt) {
        alert("Напиши, что нарисовать!");
        return;
    }
    sendAction("draw", { prompt });
}

function submitSlides() {
    const topic = document.getElementById("slides-topic").value.trim();
    if (!topic) {
        alert("Укажи тему презентации!");
        return;
    }
    sendAction("slides", { topic });
}

document.addEventListener("DOMContentLoaded", () => {
    const chatInput = document.getElementById("chat-input");
    if (chatInput) {
        chatInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") submitChat();
        });
    }
});
