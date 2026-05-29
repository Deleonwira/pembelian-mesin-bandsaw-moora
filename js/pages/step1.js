(function() {
    'use strict';
    window.MOORA = window.MOORA || {};
    window.MOORA.pages = window.MOORA.pages || {};

    function render(container) {
        var DataStore = window.MOORA.DataStore;
        var Utils = window.MOORA.Utils;
        var criteria = DataStore.getCriteria();
        var alternatives = DataStore.getAlternatives();

        var html = '<div class="page">';
        html += '<div class="page-header">';
        html += '<h1>Langkah 1 — Matriks Keputusan</h1>';
        html += '<p>Data awal yang akan digunakan dalam perhitungan MOORA.</p>';
        html += '</div>';

        if (alternatives.length < 2) {
            html += '<div class="empty-state">';
            html += '<p>Diperlukan minimal 2 alternatif untuk melakukan perhitungan.</p>';
            html += '<button class="btn btn-outline" onclick="window.location.hash=\'#landing\'">← Kembali ke Beranda</button>';
            html += '</div></div>';
            container.innerHTML = html;
            return;
        }

        // Explanation
        html += '<div class="card" style="margin-bottom:var(--space-lg);">';
        html += '<div class="card-body">';
        html += '<p>Matriks keputusan berisi data mentah dari setiap alternatif terhadap seluruh kriteria yang telah ditentukan. Data ini menjadi dasar untuk seluruh proses perhitungan selanjutnya.</p>';
        html += '</div></div>';

        // Decision Matrix Table
        html += '<div class="table-wrap">';
        html += '<table class="data-table">';
        html += '<thead><tr>';
        html += '<th>Alternatif</th>';
        for (var j = 0; j < criteria.length; j++) {
            var hlClass = criteria[j].type === 'cost' ? ' highlight-cost' : ' highlight-benefit';
            html += '<th class="' + hlClass + '">' + criteria[j].code + '<span class="th-sub">' + Utils.escapeHtml(criteria[j].name) + '</span></th>';
        }
        html += '</tr></thead>';

        html += '<tbody>';
        for (var i = 0; i < alternatives.length; i++) {
            var alt = alternatives[i];
            html += '<tr>';
            html += '<td>' + Utils.escapeHtml(alt.name) + '</td>';
            for (var v = 0; v < alt.values.length; v++) {
                var cellClass = criteria[v].type === 'cost' ? 'mono highlight-cost' : 'mono highlight-benefit';
                html += '<td class="' + cellClass + '">' + alt.values[v] + '</td>';
            }
            html += '</tr>';
        }
        html += '</tbody>';

        // Weights footer
        html += '<tfoot>';
        html += '<tr>';
        html += '<td style="font-weight:500;">Bobot (w<sub>j</sub>)</td>';
        for (var w = 0; w < criteria.length; w++) {
            html += '<td class="mono">' + criteria[w].weight.toFixed(2) + '</td>';
        }
        html += '</tr>';
        html += '<tr>';
        html += '<td style="font-weight:500;">Tipe</td>';
        for (var t = 0; t < criteria.length; t++) {
            var badge = criteria[t].type === 'benefit'
                ? '<span class="badge badge-benefit">Benefit</span>'
                : '<span class="badge badge-cost">Cost</span>';
            html += '<td>' + badge + '</td>';
        }
        html += '</tr>';
        html += '</tfoot>';
        html += '</table></div>';

        // Navigation
        html += '<div class="step-nav">';
        html += '<button class="btn btn-outline" onclick="window.location.hash=\'#landing\'">← Beranda</button>';
        html += '<button class="btn btn-primary" onclick="window.location.hash=\'#step2\'">Normalisasi →</button>';
        html += '</div>';

        html += '</div>';
        container.innerHTML = html;
    }

    window.MOORA.pages.step1 = { render: render };
})();
