
document.addEventListener("DOMContentLoaded", () => {
    const calendarEl = document.getElementById("calendar");
    const popup = document.getElementById("popup");
    const popupContent = document.getElementById("popupContent");

    const daysInMonth = 31;
    for (let i = 1; i <= daysInMonth; i++) {
        const dayEl = document.createElement("div");
        dayEl.textContent = i;
        dayEl.onclick = () => showPopup(i);
        calendarEl.appendChild(dayEl);
    }

    window.closePopup = () => {
        popup.classList.add("hidden");
    };

    function showPopup(day) {
        const asociados = [
            { login: "bricafon", turno: "DB", procesos: ["Pick", "Dock"], color: "Azul" },
            { login: "islrica", turno: "D5", procesos: ["Pick", "Dock"], color: "Verde" },
            { login: "anorvpma", turno: "DX", procesos: ["Pick", "Dock"], color: "Rojo" }
        ];
        let html = `<h3>Día ${day}</h3><ul>`;
        asociados.forEach(a => {
            html += `<li style="color:${a.color.toLowerCase()}">🔹 <strong>${a.login}</strong> — Turno: ${a.turno}<br>Procesos: ${a.procesos.join(", ")}</li>`;
        });
        html += "</ul>";
        popupContent.innerHTML = html;
        popup.classList.remove("hidden");
    }
});
