(function() {
    'use strict';
    window.MOORA = window.MOORA || {};
    window.MOORA.pages = window.MOORA.pages || {};

    function getRankLabel(rank) {
        switch (rank) {
            case 1: return 'Rekomendasi Utama';
            case 2: return 'Alternatif Kedua';
            case 3: return 'Alternatif Ketiga';
            default: return 'Peringkat ' + rank;
        }
    }

    function render(container) {
        var DataStore = window.MOORA.DataStore;
        var Engine = window.MOORA.Engine;
        var Utils = window.MOORA.Utils;
        var criteria = DataStore.getCriteria();
        var alternatives = DataStore.getAlternatives();

        var html = '<div class="page">';
        html += '<div class="page-header">';
        html += '<h1>Langkah 5 — Hasil Perankingan</h1>';
        html += '<p>Peringkat akhir alternatif berdasarkan nilai Yi tertinggi.</p>';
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
        var ranking = result.ranking;

        // Explanation
        html += '<div class="card" style="margin-bottom:var(--space-lg);">';
        html += '<div class="card-body">';
        html += '<p>Peringkat ditentukan berdasarkan nilai Yi dari yang tertinggi ke terendah. Alternatif dengan nilai Yi tertinggi merupakan pilihan paling optimal berdasarkan seluruh kriteria yang telah dievaluasi.</p>';
        html += '</div></div>';

        // Ranking List
        html += '<div class="ranking-list">';
        for (var r = 0; r < ranking.length; r++) {
            var item = ranking[r];
            var rankClass = item.rank <= 3 ? ' rank-' + item.rank : '';
            html += '<div class="ranking-item' + rankClass + '">';
            html += '<div class="ranking-number">' + item.rank + '</div>';
            html += '<div class="ranking-details">';
            html += '<div class="rank-name">' + Utils.escapeHtml(item.name) + '</div>';
            html += '<div class="yi-value">' + Utils.formatNumber(item.yi, 4) + '</div>';
            html += '</div>';
            html += '<div class="ranking-label">' + getRankLabel(item.rank) + '</div>';
            html += '</div>';
        }
        html += '</div>';

        // Ranking Table
        html += '<div class="section-title">Tabel Perankingan Lengkap</div>';
        html += '<div class="section-subtitle">Data perankingan dalam format tabel</div>';
        html += '<div class="table-wrap">';
        html += '<table class="data-table">';
        html += '<thead><tr>';
        html += '<th>Peringkat</th><th>Alternatif</th><th>Nilai Yi</th><th>Keterangan</th>';
        html += '</tr></thead>';
        html += '<tbody>';
        for (var t = 0; t < ranking.length; t++) {
            var ri = ranking[t];
            var rowStyle = ri.rank === 1 ? ' style="background-color:rgba(59,130,246,0.05);"' : '';
            html += '<tr' + rowStyle + '>';
            html += '<td class="mono" style="font-weight:600;">' + ri.rank + '</td>';
            html += '<td>' + Utils.escapeHtml(ri.name) + '</td>';
            html += '<td class="mono">' + Utils.formatNumber(ri.yi, 4) + '</td>';
            html += '<td>' + getRankLabel(ri.rank) + '</td>';
            html += '</tr>';
        }
        html += '</tbody></table></div>';

        // Recommendation Card
        if (ranking.length > 0) {
            html += '<div class="card recommendation-card" style="margin-top:var(--space-xl);">';
            html += '<div class="card-header">Rekomendasi</div>';
            html += '<div class="card-body">';
            html += '<p>Berdasarkan analisis menggunakan metode MOORA, <strong>' + Utils.escapeHtml(ranking[0].name) + '</strong> merupakan pilihan terbaik dengan nilai optimasi Yi sebesar <strong class="mono">' + Utils.formatNumber(ranking[0].yi, 4) + '</strong>.</p>';
            html += '</div></div>';
        }

        // Navigation
        html += '<div class="step-nav">';
        html += '<button class="btn btn-outline" onclick="window.location.hash=\'#step4\'">← Optimasi Yi</button>';
        html += '<button class="btn btn-primary" onclick="window.location.hash=\'#landing\'">Kembali ke Beranda →</button>';
        html += '</div>';

        html += '</div>';
        container.innerHTML = html;
    }

    window.MOORA.pages.step5 = { render: render };
})();
