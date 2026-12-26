/* =====================================
   language.js
   Unified Trilingual (EN / CN / FR) System
   Default language: English ('en')
===================================== */

let currentLanguage = "en";

function changeLanguage(language) {
    const valid = ["en", "cn", "fr"];
    const lang = valid.includes(language) ? language : "en";

    const elements = document.querySelectorAll("[data-en], [data-cn], [data-fr]");
    elements.forEach((element) => {
        const translation = element.dataset[lang] || element.dataset.en;
        if (!translation) return;
        if (element.tagName.toLowerCase() === "title") {
            document.title = translation;
        } else {
            element.innerHTML = translation;
        }
    });

    const htmlLangMap = { cn: "zh-CN", en: "en-US", fr: "fr-FR" };
    document.documentElement.lang = htmlLangMap[lang] || "en-US";

    currentLanguage = lang;
    try {
        localStorage.setItem("preferredLanguage", lang);
    } catch (_) {
        // Ignore storage errors in restricted contexts
    }

    updateActiveButton(lang);
}

function updateActiveButton(language) {
    const buttons = document.querySelectorAll(".language-switch button");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        const handler = btn.getAttribute("onclick") || "";
        const isActive = handler.includes(`'${language}'`);
        btn.classList.toggle("active-lang", isActive);
    });
}

function initLanguage() {
    let saved = null;
    try {
        saved = localStorage.getItem("preferredLanguage");
    } catch (_) {
        saved = null;
    }
    // Always default to English ('en') unless the user explicitly switched languages
    changeLanguage(saved || "en");
}

document.addEventListener("DOMContentLoaded", initLanguage);
