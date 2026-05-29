(function() {
    'use strict';
    window.MOORA = window.MOORA || {};

    var routes = {
        '': 'landing',
        'landing': 'landing',
        'step1': 'step1',
        'step2': 'step2',
        'step3': 'step3',
        'step4': 'step4',
        'step5': 'step5'
    };

    var breadcrumbs = {
        'landing': 'Beranda',
        'step1': 'Langkah 1 \u2014 Matriks Keputusan',
        'step2': 'Langkah 2 \u2014 Normalisasi',
        'step3': 'Langkah 3 \u2014 Matriks Terbobot',
        'step4': 'Langkah 4 \u2014 Optimasi Yi',
        'step5': 'Langkah 5 \u2014 Perankingan'
    };

    var App = {
        init: function() {
            window.MOORA.Menu.init();
            window.addEventListener('hashchange', function() {
                App.renderCurrentPage();
            });
            App.renderCurrentPage();
        },

        getPageFromHash: function() {
            var hash = window.location.hash.replace('#', '').trim();
            return routes[hash] || 'landing';
        },

        renderCurrentPage: function() {
            var pageName = App.getPageFromHash();
            var page = window.MOORA.pages && window.MOORA.pages[pageName];
            var container = document.getElementById('content');

            if (!page || !container) {
                if (!page && container) {
                    pageName = 'landing';
                    page = window.MOORA.pages.landing;
                }
                if (!page || !container) return;
            }

            page.render(container);
            window.MOORA.Menu.setActive(pageName);

            var breadcrumb = document.querySelector('.breadcrumb-text');
            if (breadcrumb) {
                breadcrumb.textContent = breadcrumbs[pageName] || 'Beranda';
            }

            window.scrollTo(0, 0);
        },

        navigate: function(pageName) {
            window.location.hash = '#' + pageName;
        }
    };

    window.MOORA.App = App;

    document.addEventListener('DOMContentLoaded', function() {
        if (window.MOORA.Splash) {
            window.MOORA.Splash.init();
        }
        window.MOORA.App.init();
    });
})();
