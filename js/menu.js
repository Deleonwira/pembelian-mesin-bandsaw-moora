(function() {
    'use strict';
    window.MOORA = window.MOORA || {};

    var sidebar, overlay, hamburger;

    var Menu = {
        init: function() {
            sidebar = document.getElementById('sidebar');
            overlay = document.getElementById('sidebar-overlay');
            hamburger = document.getElementById('hamburger');

            if (hamburger) {
                hamburger.addEventListener('click', function() {
                    Menu.toggle();
                });
            }

            if (overlay) {
                overlay.addEventListener('click', function() {
                    Menu.close();
                });
            }

            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    Menu.close();
                }
            });

            var items = document.querySelectorAll('.sidebar-item');
            for (var i = 0; i < items.length; i++) {
                (function(item) {
                    item.addEventListener('click', function(e) {
                        e.preventDefault();
                        var page = item.getAttribute('data-page');
                        Menu.close();
                        if (page) {
                            window.location.hash = '#' + page;
                        }
                    });
                })(items[i]);
            }
        },

        open: function() {
            if (sidebar) sidebar.classList.add('open');
            if (overlay) overlay.classList.add('active');
            if (hamburger) hamburger.classList.add('active');
        },

        close: function() {
            if (sidebar) sidebar.classList.remove('open');
            if (overlay) overlay.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        },

        toggle: function() {
            if (sidebar && sidebar.classList.contains('open')) {
                Menu.close();
            } else {
                Menu.open();
            }
        },

        setActive: function(pageName) {
            var items = document.querySelectorAll('.sidebar-item');
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                if (item.getAttribute('data-page') === pageName) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            }
        }
    };

    window.MOORA.Menu = Menu;
})();
