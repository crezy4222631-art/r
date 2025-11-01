// بسم الله الرحمن الرحيم

// Salla Configuration
window.salla = window.Salla = window.Salla || {};

Salla.onReady = Salla.onReady || function (callback) {
    return new Promise(function(resolve) {
        return Salla.status == 'ready'
            ? resolve(callback ? callback(salla.config.all()) : salla.config.all())
            : window.addEventListener('twilight::initiated', function(config) { 
                resolve(callback ? callback(config.detail) : config.detail);
            }, {once: true});
    });
};

// Base URL Configuration
window.baseUrl = 'https://daralamirat.com.sa/ar/';
window.is_rtl = true;
window.locale = 'ar';

