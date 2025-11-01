// بسم الله الرحمن الرحيم

// Dispatch Salla Events
function dispatchSallaEvents() {
    salla.event.dispatchEvents({
        "twilight::init": {
            "store": {
                "id": 1945128061,
                "ray": 100,
                "logo": "https://cdn.salla.sa/cdn-cgi/image/fit=scale-down,width=400,height=400,onerror=redirect,format=auto/onqKZz/JtmC98Zcwk8ukrm1gTj8vypXk69QcSzKHv7fXzwN.png",
                "name": "دار الأميرات",
                "username": "daralamirat",
                "store_country": "SA",
                "url": "https://daralamirat.com.sa/ar/",
                // Store settings and configurations
                "contacts": {
                    "whatsapp": "920014688",
                    "phone": "+966920014688"
                },
                "social": {
                    "instagram": "https://www.instagram.com/daralamirat.sa",
                    "snapchat": "https://www.snapchat.com/add/daralamirat.sa",
                    "tiktok": "https://www.tiktok.com/@daralamirat.sa"
                },
                "description": "أكبر تجمع في المملكة لمنتجات التجميل والعناية والصالون",
                "features": ["loyalty-system", "conditional-offer", "custom-fields", "legacy-login-flow", "customer-wallet", "re-captcha-v3"]
            },
            "user": {
                "id": "Ac76ZHptevC7gYzU8pCMg6EqM8lUdQ1ETnfZ3BCN",
                "type": "guest",
                "email": null,
                "mobile": null,
                "language_code": "ar",
                "currency_code": "SAR",
                "country_code": "SA",
                "can_comment": true
            }
        },
        "services::tiktok_pixel.init": {
            "services": {
                "tiktok_pixel": {
                    "pixel_id": "CHKGT03C77U8RIVSRHDG"
                }
            }
        },
        "services::hotjar.init": {
            "services": {
                "hotjar": {
                    "hotjar_id": "3833969"
                }
            }
        },
        "services::facebook_pixel.init": {
            "services": {
                "facebook_pixel": {
                    "pixel_id": "400165616039486"
                }
            }
        },
        "services::snapchat_pixel.init": {
            "services": {
                "snapchat_pixel": {
                    "pixel_id": "36630c4c-ebcf-48c6-ba0e-e1082b44e6cc"
                }
            }
        },
        "services::google_analytics.init": {
            "services": {
                "google_analytics": {
                    "tracking_id": "G-PTNFGMXGV9"
                }
            }
        },
        "page.view": {
            "route": "store.home",
            "link": "https://daralamirat.com.sa/?srsltid=AfmBOood9VKAd2zNARETpTAUwr7VIUqIq45rRWVqGDd6MCKj9xUubmLq",
            "fingerprint": "85a4d9841bd02a777b14fe58cc5d63ebde55e81d"
        }
    });
}

if (window.Salla && Salla.status) {
    dispatchSallaEvents();
} else {
    window.addEventListener('salla::created', dispatchSallaEvents, {once: true});
}

