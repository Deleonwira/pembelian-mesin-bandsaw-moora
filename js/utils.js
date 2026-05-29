(function() {
    'use strict';
    window.MOORA = window.MOORA || {};

    var toastTimeout = null;

    var Utils = {
        formatNumber: function(number, decimals) {
            if (decimals === undefined) decimals = 4;
            if (number === null || number === undefined || isNaN(number)) return '\u2014';
            return Number(number).toFixed(decimals);
        },

        generateId: function() {
            return 'alt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
        },

        escapeHtml: function(str) {
            if (!str) return '';
            var map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
            return String(str).replace(/[&<>"']/g, function(c) { return map[c]; });
        },

        showToast: function(message, type) {
            if (!type) type = 'info';
            var toast = document.getElementById('toast');
            if (!toast) return;

            if (toastTimeout) clearTimeout(toastTimeout);

            toast.textContent = message;
            toast.className = 'toast toast-' + type + ' show';

            toastTimeout = setTimeout(function() {
                Utils.hideToast();
            }, 3000);
        },

        hideToast: function() {
            var toast = document.getElementById('toast');
            if (!toast) return;
            toast.classList.remove('show');
            toastTimeout = null;
        }
    };

    window.MOORA.Utils = Utils;
})();
