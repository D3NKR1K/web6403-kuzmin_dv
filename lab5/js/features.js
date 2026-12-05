const FEATURES_API_URL = "http://localhost:8000/features";
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

const featuresBody = document.getElementById("features-body");
const featuresStatus = document.getElementById("features-status");

async function loadFeatures() {
    try {
        const response = await fetch(FEATURES_API_URL);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const { features } = await response.json();

        featuresBody.innerHTML = features.map((item) => `
            <tr class="table__row">
                <td class="table__cell table__cell_name">${item.name}</td>
                <td class="table__cell">${item.purpose}</td>
                <td class="table__cell table__cell_center">${item.example}</td>
                <td class="table__cell table__cell_right">${item.status}</td>
            </tr>
        `).join("");

        const time = new Date().toLocaleTimeString("ru-RU");
        featuresStatus.textContent = `Данные обновлены в ${time} (обновление каждые 5 минут)`;
        featuresStatus.className = "features-bar__status";
    } catch (error) {
        featuresStatus.textContent = `Ошибка загрузки данных: ${error.message}`;
        featuresStatus.className = "features-bar__status features-bar__status_error";
        featuresBody.innerHTML = `
            <tr class="table__row">
                <td class="table__cell table__cell_center" colspan="4">Не удалось загрузить данные с сервера.</td>
            </tr>
        `;
    }
}

loadFeatures();
setInterval(loadFeatures, REFRESH_INTERVAL_MS);