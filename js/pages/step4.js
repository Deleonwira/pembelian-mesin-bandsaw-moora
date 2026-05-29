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
        html += '<h1>Langkah 4 — Optimasi Multi-Objektif</h1>';
        html += '<p>Menghitung nilai optimasi (Yi) berdasarkan selisih total benefit dan total cost.</p>';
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
        html += '<span class="formula-label">Rumus Nilai Optimasi</span>';
        html += '<div class="formula-content">y<sub>i</sub> = Σ y<sub>ij</sub> <span style="color:var(--benefit);">(benefit)</span> − Σ y<sub>ij</sub> <span style="color:var(--cost);">(cost)</span></div>';
        html += '<div class="formula-explanation">Nilai Yi didapat dengan menjumlahkan seluruh kriteria bertipe Benefit, lalu dikurangi penjumlahan seluruh kriteria bertipe Cost.</div>';
        html += '</div>';

        // Criteria Grouping
        html += '<div class="criteria-groups">';

        // Benefit group
        html += '<div class="criteria-group">';
        html += '<h4><span class="badge badge-benefit">Benefit</span> Maksimasi</h4>';
        html += '<ul>';
        for (var b = 0; b < criteria.length; b++) {
            if (criteria[b].type === 'benefit') {
                html += '<li>' + criteria[b].code + ' — ' + Utils.escapeHtml(criteria[b].name) + '</li>';
            }
        }
        html += '</ul></div>';

        // Cost group
        html += '<div class="criteria-group">';
        html += '<h4><span class="badge badge-cost">Cost</span> Minimasi</h4>';
        html += '<ul>';
        for (var c = 0; c < criteria.length; c++) {
            if (criteria[c].type === 'cost') {
                html += '<li>' + criteria[c].code + ' — ' + Utils.escapeHtml(criteria[c].name) + '</li>';
            }
        }
        html += '</ul></div>';
        html += '</div>';

        // Per-Alternative Breakdown
        html += '<div class="section-title">Perhitungan Per Alternatif</div>';
        html += '<div class="section-subtitle">Rincian penjumlahan benefit dan cost untuk setiap alternatif</div>';

        for (var i = 0; i < alternatives.length; i++) {
            html += '<div class="card breakdown-card">';
            html += '<div class="card-header">' + Utils.escapeHtml(alternatives[i].name) + '</div>';
            html += '<div class="card-body">';

            // Benefit row
            var benefitParts = [];
            for (var j = 0; j < criteria.length; j++) {
                if (criteria[j].type === 'benefit') {
                    benefitParts.push(Utils.formatNumber(result.weighted[i][j], 4));
                }
            }
            html += '<div class="breakdown-row">';
            html += '<span class="label text-benefit">Total Benefit</span>';
            html += '<span class="calc">' + benefitParts.join(' + ') + ' = <strong class="text-benefit">' + Utils.formatNumber(result.yi[i].benefitSum, 4) + '</strong></span>';
            html += '</div>';

            // Cost row
            var costParts = [];
            for (var k = 0; k < criteria.length; k++) {
                if (criteria[k].type === 'cost') {
                    costParts.push(Utils.formatNumber(result.weighted[i][k], 4));
                }
            }
            html += '<div class="breakdown-row">';
            html += '<span class="label text-cost">Total Cost</span>';
            html += '<span class="calc">' + costParts.join(' + ') + ' = <strong class="text-cost">' + Utils.formatNumber(result.yi[i].costSum, 4) + '</strong></span>';
            html += '</div>';

            // Yi row
            html += '<div class="breakdown-row">';
            html += '<span class="label" style="font-weight:500;">Nilai Yi</span>';
            html += '<span class="calc">' + Utils.formatNumber(result.yi[i].benefitSum, 4) + ' − ' + Utils.formatNumber(result.yi[i].costSum, 4) + ' = <strong>' + Utils.formatNumber(result.yi[i].yi, 4) + '</strong></span>';
            html += '</div>';

            html += '</div></div>';
        }

        // Summary Table
        html += '<div class="section-title" style="margin-top:var(--space-xl);">Ringkasan Nilai Optimasi</div>';
        html += '<div class="section-subtitle">Perbandingan nilai Yi seluruh alternatif</div>';
        html += '<div class="table-wrap">';
        html += '<table class="data-table">';
        html += '<thead><tr>';
        html += '<th>Alternatif</th><th>Total Benefit</th><th>Total Cost</th><th>Nilai Yi</th>';
        html += '</tr></thead>';
        html += '<tbody>';
        for (var s = 0; s < alternatives.length; s++) {
            html += '<tr>';
            html += '<td>' + Utils.escapeHtml(alternatives[s].name) + '</td>';
            html += '<td class="mono text-benefit">' + Utils.formatNumber(result.yi[s].benefitSum, 4) + '</td>';
            html += '<td class="mono text-cost">' + Utils.formatNumber(result.yi[s].costSum, 4) + '</td>';
            html += '<td class="mono" style="font-weight:600;">' + Utils.formatNumber(result.yi[s].yi, 4) + '</td>';
            html += '</tr>';
        }
        html += '</tbody></table></div>';

        // Navigation
        html += '<div class="step-nav">';
        html += '<button class="btn btn-outline" onclick="window.location.hash=\'#step3\'">← Matriks Terbobot</button>';
        html += '<button class="btn btn-primary" onclick="window.location.hash=\'#step5\'">Perankingan →</button>';
        html += '</div>';

        html += '</div>';
        container.innerHTML = html;
    }

    window.MOORA.pages.step4 = { render: render };
})();
