(function() {
    'use strict';
    window.MOORA = window.MOORA || {};
    window.MOORA.pages = window.MOORA.pages || {};

    function render(container) {
        var DataStore = window.MOORA.DataStore;
        var Engine = window.MOORA.Engine;
        var Utils = window.MOORA.Utils;
        var criteria = DataStore.getCriteria();
        var alternatives = DataStore.getAlternatives();

        var html = '<div class="page">';
        html += '<div class="page-header">';
        html += '<h1>Langkah 3 — Matriks Terbobot</h1>';
        html += '<p>Mengalikan nilai ternormalisasi dengan bobot kepentingan masing-masing kriteria.</p>';
        html += '</div>';

        if (alternatives.length < 2) {
            html += '<div class="empty-state">';
            html += '<p>Diperlukan minimal 2 alternatif untuk melakukan perhitungan.</p>';
            html += '<button class="btn btn-outline" onclick="window.location.hash=\'#landing\'">← Kembali ke Beranda</button>';
            html += '</div></div>';
            container.innerHTML = html;
            return;
        }

        var result = Engine.runFull(alternatives, criteria);

        // Formula
        html += '<div class="formula-box">';
        html += '<span class="formula-label">Rumus Pembobotan</span>';
        html += '<div class="formula-content">y<sub>ij</sub> = x*<sub>ij</sub> × w<sub>j</sub></div>';
        html += '<div class="formula-explanation">Setiap nilai pada matriks ternormalisasi dikalikan dengan bobot kriteria yang bersesuaian.</div>';
        html += '</div>';

        // Weights Reference
        html += '<div class="card" style="margin-bottom:var(--space-lg);">';
        html += '<div class="card-header">Bobot Kriteria</div>';
        html += '<div class="card-body">';
        html += '<div class="table-wrap">';
        html += '<table class="data-table"><thead><tr>';
        for (var w = 0; w < criteria.length; w++) {
            html += '<th>' + criteria[w].code + '</th>';
        }
        html += '</tr></thead><tbody><tr>';
        for (var w2 = 0; w2 < criteria.length; w2++) {
            html += '<td class="mono">' + criteria[w2].weight.toFixed(2) + '</td>';
        }
        html += '</tr></tbody></table></div>';
        html += '</div></div>';

        // Example Calculation
        html += '<div class="card" style="margin-bottom:var(--space-lg);">';
        html += '<div class="card-header">Contoh Perhitungan — ' + Utils.escapeHtml(alternatives[0].name) + '</div>';
        html += '<div class="card-body">';
        var exCount = Math.min(3, criteria.length);
        for (var e = 0; e < exCount; e++) {
            html += '<div class="breakdown-row">';
            html += '<span class="label">y<sub>' + (1) + ',' + (e + 1) + '</sub> (' + criteria[e].code + ')</span>';
            html += '<span class="calc">' + Utils.formatNumber(result.normalized[0][e], 4) + ' × ' + criteria[e].weight.toFixed(2) + ' = ' + Utils.formatNumber(result.weighted[0][e], 4) + '</span>';
            html += '</div>';
        }
        html += '</div></div>';

        // Weighted Matrix
        html += '<div class="section-title" style="margin-top:var(--space-xl);">Matriks Terbobot (Y)</div>';
        html += '<div class="section-subtitle">Nilai ternormalisasi yang telah dikalikan dengan bobot</div>';
        html += '<div class="table-wrap">';
        html += '<table class="data-table">';
        html += '<thead><tr><th>Alternatif</th>';
        for (var j = 0; j < criteria.length; j++) {
            var hlClass = criteria[j].type === 'cost' ? ' highlight-cost' : ' highlight-benefit';
            html += '<th class="' + hlClass + '">' + criteria[j].code + '</th>';
        }
        html += '</tr></thead>';
        html += '<tbody>';
        for (var i = 0; i < alternatives.length; i++) {
            html += '<tr>';
            html += '<td>' + Utils.escapeHtml(alternatives[i].name) + '</td>';
            for (var j2 = 0; j2 < criteria.length; j2++) {
                var cellClass = criteria[j2].type === 'cost' ? 'mono highlight-cost' : 'mono highlight-benefit';
                html += '<td class="' + cellClass + '">' + Utils.formatNumber(result.weighted[i][j2], 4) + '</td>';
            }
            html += '</tr>';
        }
        html += '</tbody></table></div>';

        // Navigation
        html += '<div class="step-nav">';
        html += '<button class="btn btn-outline" onclick="window.location.hash=\'#step2\'">← Normalisasi</button>';
        html += '<button class="btn btn-primary" onclick="window.location.hash=\'#step4\'">Optimasi Yi →</button>';
        html += '</div>';

        html += '</div>';
        container.innerHTML = html;
    }

    window.MOORA.pages.step3 = { render: render };
})();
