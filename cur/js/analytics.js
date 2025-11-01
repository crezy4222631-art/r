// بسم الله الرحمن الرحيم

// Google Tag Manager Configuration
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    "page": {
        "fingerprint": "f65ed3d7839cdc257df8837616013932586f7a3b",
        "pageName": "home",
        "mobileApp": 0,
        "referrer": "https://daralamirat.com.sa/?srsltid=AfmBOood9VKAd2zNARETpTAUwr7VIUqIq45rRWVqGDd6MCKj9xUubmLq",
        "theme": "1723506348"
    },
    "store": {
        "store": "daralamirat",
        "facebook_pixel_id": null,
        "google_analytics_id": null,
        "snapchat_pixel_id": null
    },
    "customer": {
        "isGuest": true
    }
});

// Initialize GTM
(function(w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
    var f = d.getElementsByTagName(s)[0],
        j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', 'GTM-TGFC6FV');

// Create a Proxy to watch for changes in the dataLayer
window.dataLayer = new Proxy(window.dataLayer, {
    set(target, property, value) {
        target[property] = value;
        if (typeof value === 'object') {
            ['form_data', 'data', 'gateway', 'config', 'request', 'headers']
                .forEach(data => {
                    value.hasOwnProperty(data) && delete value[data];
                });
        }
        return true;
    }
});

// Second GTM Container
(function(w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
    var f = d.getElementsByTagName(s)[0],
        j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', 'GTM-PMVRCQCX');

// Cookie Management
var ignoreKeys = ["__said", "__ssid", "_fbp", "_scid", "cf_", "XSRF-TOKEN", "_gac", "_ga", "_twitter_sess", "personalization_id", "_hjid", "intercom-session-"];

function checkAndCleanCookies() {
    if (new TextEncoder().encode(document.cookie).length < 16000) {
        return;
    }
    
    document.cookie.split("; ").forEach(function(cookie) {
        var cookieItem = cookie.split("=");
        if(cookieItem[0].trim() === "__said"){
            ignoreKeys.push(cookieItem[1]);
        }
    });
    
    document.cookie.split("; ").forEach(function (cookie) {
        if (!ignoreKeys.includes(cookie.split("=")[0].trim())) {
            document.cookie = key + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        }
    });
}

setInterval(checkAndCleanCookies, 10000);

// Sift Science Configuration
var _user_id = '';
var _session_id = 'Ac76ZHptevC7gYzU8pCMg6EqM8lUdQ1ETnfZ3BCN';

var _sift = window._sift = window._sift || [];
_sift.push(['_setAccount', '42e2369b33']);
_sift.push(['_setUserId', _user_id]);
_sift.push(['_setSessionId', _session_id]);
_sift.push(['_trackPageview']);

(function() {
    function ls() {
        var e = document.createElement('script');
        e.src = 'https://cdn.sift.com/s.js';
        document.body.appendChild(e);
    }
    if (window.attachEvent) {
        window.attachEvent('onload', ls);
    } else {
        window.addEventListener('load', ls, false);
    }
})();

// Heatmap Analytics
(function(h, e, a, t, m, p) {
    m = e.createElement(a);
    m.async = !0;
    m.src = t;
    p = e.getElementsByTagName(a)[0];
    p.parentNode.insertBefore(m, p);
})(window, document, 'script', 'https://u.heatmap.it/log.js');

