// Page Updater - Adds language support and enhancements to all pages
document.addEventListener('DOMContentLoaded', function() {
    // Update language selector if exists
    const langSelect = document.getElementById('languageSelectNav');
    if (langSelect) {
        const savedLang = localStorage.getItem('language') || 'en';
        langSelect.value = savedLang;
    }
    
    // Apply translations
    if (typeof setLanguage === 'function') {
        const savedLang = localStorage.getItem('language') || 'en';
        setLanguage(savedLang);
    }
});

function changeLanguage(lang) {
    if (typeof setLanguage === 'function') {
        setLanguage(lang);
        location.reload();
    }
}
