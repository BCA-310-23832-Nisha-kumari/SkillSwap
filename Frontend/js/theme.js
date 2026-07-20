const themes = {
    blue: {
        primary: "#2563eb",
        secondary: "#dbeafe",
        background: "#f8fafc",
        card: "#ffffff",
        text: "#0f172a",
        muted: "#64748b"
    },

    green: {
        primary: "#16a34a",
        secondary: "#dcfce7",
        background: "#f0fdf4",
        card: "#ffffff",
        text: "#14532d",
        muted: "#4b5563"
    },

    purple: {
        primary: "#7c3aed",
        secondary: "#ede9fe",
        background: "#faf5ff",
        card: "#ffffff",
        text: "#3b0764",
        muted: "#6b7280"
    },

    dark: {
        primary: "#1f2937",
        secondary: "#374151",
        background: "#111827",
        card: "#1f2937",
        text: "#f9fafb",
        muted: "#d1d5db"
    }
};

function applyTheme(themeName) {

    const theme = themes[themeName] || themes.blue;

    document.documentElement.style.setProperty("--primary-color", theme.primary);
    document.documentElement.style.setProperty("--secondary-color", theme.secondary);
    document.documentElement.style.setProperty("--background-color", theme.background);
    document.documentElement.style.setProperty("--card-bg", theme.card);
    document.documentElement.style.setProperty("--text-main", theme.text);
    document.documentElement.style.setProperty("--text-muted", theme.muted);

    localStorage.setItem("theme", themeName);
}

function loadTheme() {

    const savedTheme = localStorage.getItem("theme") || "blue";

    applyTheme(savedTheme);

    const selector = document.getElementById("themeSelector");

    if (selector) {
        selector.value = savedTheme;

        selector.addEventListener("change", function () {
            applyTheme(this.value);
        });
    }

}

document.addEventListener("DOMContentLoaded", loadTheme);