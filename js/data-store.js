(function() {
    'use strict';
    window.MOORA = window.MOORA || {};

    var STORAGE_KEY = 'moora_dss_data';

    var criteria = [
        { code: 'C1',  name: 'Harga Mesin',            type: 'cost',    weight: 0.25, unit: 'Rupiah' },
        { code: 'C2',  name: 'Daya Motor',             type: 'benefit', weight: 0.15, unit: 'Watt/Hp' },
        { code: 'C3',  name: 'Kapasitas Potong',       type: 'benefit', weight: 0.15, unit: 'mm' },
        { code: 'C4',  name: 'Kecepatan Potong',       type: 'benefit', weight: 0.10, unit: 'm/min' },
        { code: 'C5',  name: 'Konsumsi Listrik',       type: 'cost',    weight: 0.10, unit: 'Watt/Hp' },
        { code: 'C6',  name: 'Tingkat Presisi',        type: 'benefit', weight: 0.08, unit: 'Skor 1-10' },
        { code: 'C7',  name: 'Garansi Produk',         type: 'benefit', weight: 0.05, unit: 'Tahun' },
        { code: 'C8',  name: 'Kemudahan Maintenance',  type: 'benefit', weight: 0.05, unit: 'Skor 1-10' },
        { code: 'C9',  name: 'Ketersediaan Sparepart', type: 'benefit', weight: 0.04, unit: 'Skor 1-10' },
        { code: 'C10', name: 'Umur Pakai Mesin',       type: 'benefit', weight: 0.03, unit: 'Tahun' }
    ];

    var alternatives = [];
    var listeners = [];

    function deepCopy(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function notify() {
        for (var i = 0; i < listeners.length; i++) {
            try { listeners[i](); } catch (e) { /* ignore */ }
        }
    }

    var DataStore = {
        getCriteria: function() {
            return deepCopy(criteria);
        },

        getAlternatives: function() {
            return deepCopy(alternatives);
        },

        getAlternativeCount: function() {
            return alternatives.length;
        },

        addAlternative: function(name, values) {
            var id = window.MOORA.Utils.generateId();
            alternatives.push({ id: id, name: name, values: values.slice() });
            DataStore.save();
            notify();
            return id;
        },

        updateAlternative: function(id, name, values) {
            for (var i = 0; i < alternatives.length; i++) {
                if (alternatives[i].id === id) {
                    alternatives[i].name = name;
                    alternatives[i].values = values.slice();
                    break;
                }
            }
            DataStore.save();
            notify();
        },

        deleteAlternative: function(id) {
            alternatives = alternatives.filter(function(a) { return a.id !== id; });
            DataStore.save();
            notify();
        },

        save: function() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(alternatives));
            } catch (e) { /* storage full or unavailable */ }
        },

        load: function() {
            try {
                var data = localStorage.getItem(STORAGE_KEY);
                if (data) {
                    var parsed = JSON.parse(data);
                    if (Array.isArray(parsed)) {
                        alternatives = parsed;
                        return;
                    }
                }
            } catch (e) { /* parse error */ }
            alternatives = [];
        },

        onChange: function(callback) {
            if (typeof callback === 'function') {
                listeners.push(callback);
            }
        },

        resetToDefaults: function() {
            alternatives = [];
            DataStore.save();
            notify();
        }
    };

    DataStore.load();
    window.MOORA.DataStore = DataStore;
})();
