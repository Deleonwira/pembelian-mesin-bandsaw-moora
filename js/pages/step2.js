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
        html += '<h1>Langkah 2 — Normalisasi Matriks</h1>';
        html += '<p>Menyatukan semua satuan ukuran yang berbeda menjadi nilai rasio yang sebanding.</p>';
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
        html += '<span class="formula-label">Rumus Normalisasi</span>';
        html += '<div class="formula-content">x*<sub>ij</sub> = x<sub>ij</sub> / √( Σ x<sub>ij</sub>² )</div>';
        html += '<div class="formula-explanation">Setiap nilai dibagi dengan akar kuadrat dari jumlah kuadrat seluruh nilai pada kolom yang sama.</div>';
        html += '</div>';

        // Denominator Calculations
        html += '<div class="card" style="margin-bottom:var(--space-lg);">';
        html += '<div class="card-header">Perhitungan Nilai Pembagi</div>';
        html += '<div class="card-body">';
        html += '<div class="table-wrap">';
        html += '<table class="data-table">';
        html += '<thead><tr><th>Kriteria</th><th>Perhitungan</th><th>Hasil</th></tr></thead>';
        html += '<tbody>';

        for (var j = 0; j < criteria.length; j++) {
            var squaredParts = [];
            var squaredValues = [];
            var sumOfSquares = 0;
            for (var i = 0; i < alternatives.length; i++) {
                var val = alternatives[i].values[j];
                squaredParts.push(val + '²');
                squaredValues.push(val * val);
                sumOfSquares += val * val;
            }
            var calcStr = '√(' + squaredParts.join(' + ') + ') = √(' + squaredValues.join(' + ') + ') = √(' + sumOfSquares + ')';

            html += '<tr>';
            html += '<td><span class="tag">' + criteria[j].code + '</span></td>';
            html += '<td class="mono" style="font-size:var(--text-xs);word-break:break-all;">' + calcStr + '</td>';
            html += '<td class="mono" style="font-weight:500;">' + Utils.formatNumber(result.denominators[j], 4) + '</td>';
            html += '</tr>';
        }

        html += '</tbody></table></div>';
        html += '</div></div>';

        // Normalized Matrix
        html += '<div class="section-title" style="margin-top:var(--space-xl);">Matriks Ternormalisasi (X*)</div>';
        html += '<div class="section-subtitle">Nilai setelah normalisasi menggunakan pembagi di atas</div>';
        html += '<div class="table-wrap">';
        html += '<table class="data-table">';
        html += '<thead><tr><th>Alternatif</th>';
        for (var j2 = 0; j2 < criteria.length; j2++) {
            var hlClass = criteria[j2].type === 'cost' ? ' highlight-cost' : ' highlight-benefit';
            html += '<th class="' + hlClass + '">' + criteria[j2].code + '</th>';
        }
        html += '</tr></thead>';
        html += '<tbody>';
        for (var i2 = 0; i2 < alternatives.length; i2++) {
            html += '<tr>';
            html += '<td>' + Utils.escapeHtml(alternatives[i2].name) + '</td>';
            for (var j3 = 0; j3 < criteria.length; j3++) {
                var cellClass = criteria[j3].type === 'cost' ? 'mono highlight-cost' : 'mono highlight-benefit';
                html += '<td class="' + cellClass + '">' + Utils.formatNumber(result.normalized[i2][j3], 4) + '</td>';
            }
            html += '</tr>';
        }
        html += '</tbody></table></div>';

        // Navigation
        html += '<div class="step-nav">';
        html += '<button class="btn btn-outline" onclick="window.location.hash=\'#step1\'">← Matriks Keputusan</button>';
        html += '<button class="btn btn-primary" onclick="window.location.hash=\'#step3\'">Matriks Terbobot →</button>';
        html += '</div>';

        html += '</div>';
        container.innerHTML = html;
    }

    window.MOORA.pages.step2 = { render: render };
})();
