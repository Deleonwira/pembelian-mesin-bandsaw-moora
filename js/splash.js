(function() {
    'use strict';
    window.MOORA = window.MOORA || {};

    var TOTAL_SLIDES = 3;
    var current = 0;
    var isAnimating = false;

    // ——— Build the splash HTML ———
    function buildSplashHTML() {
        var html = '';

        // Background decoration
        html += '<div class="splash-bg-grid"></div>';
        html += '<div class="splash-particles">';
        for (var p = 0; p < 8; p++) {
            html += '<div class="splash-particle"></div>';
        }
        html += '</div>';
        html += '<div class="splash-orbit"></div>';
        html += '<div class="splash-orbit splash-orbit-2"></div>';

        // Skip button
        html += '<button class="splash-btn-skip" id="splash-skip">Lewati ✕</button>';

        // Slides container
        html += '<div class="splash-content">';

        // ===== SLIDE 0: Welcome / App Purpose =====
        html += '<div class="splash-slide active" data-slide="0">';
        html += '<div class="splash-icon">⚙️</div>';
        html += '<h1 class="splash-title">Sistem Pendukung <span class="accent">Keputusan</span></h1>';
        html += '<p class="splash-subtitle">Aplikasi ini dirancang untuk membantu pengambilan keputusan dalam <strong>pemilihan mesin industri terbaik</strong> secara objektif dan terstruktur menggunakan metode analisis multi-kriteria.</p>';
        html += '<div class="splash-info-grid">';
        html += '<div class="splash-info-card"><span class="splash-info-icon">🏭</span><div class="splash-info-label">Tujuan</div><div class="splash-info-value">Pemilihan Mesin Industri</div></div>';
        html += '<div class="splash-info-card"><span class="splash-info-icon">📊</span><div class="splash-info-label">Metode</div><div class="splash-info-value">MOORA Ratio System</div></div>';
        html += '<div class="splash-info-card"><span class="splash-info-icon">📋</span><div class="splash-info-label">Kriteria</div><div class="splash-info-value">10 Kriteria Evaluasi</div></div>';
        html += '<div class="splash-info-card"><span class="splash-info-icon">🎯</span><div class="splash-info-label">Output</div><div class="splash-info-value">Ranking & Rekomendasi</div></div>';
        html += '</div>';
        html += '</div>';

        // ===== SLIDE 1: What is MOORA =====
        html += '<div class="splash-slide" data-slide="1">';
        html += '<div class="splash-icon">📐</div>';
        html += '<h1 class="splash-title">Metode <span class="accent">MOORA</span></h1>';
        html += '<p class="splash-subtitle">MOORA (<em>Multi-Objective Optimization on the basis of Ratio Analysis</em>) adalah metode pengambilan keputusan multi-kriteria yang mengoptimalkan dua atau lebih atribut yang saling bertentangan secara bersamaan.</p>';
        html += '<div class="splash-formula">';
        html += '<div class="splash-formula-label">Konsep Inti</div>';
        html += '<div class="splash-formula-content">';
        html += 'y<sub>i</sub> = Σ (Benefit) − Σ (Cost)';
        html += '</div>';
        html += '</div>';
        html += '<div class="splash-info-grid" style="margin-top:var(--space-md);">';
        html += '<div class="splash-info-card">';
        html += '<span class="splash-tag splash-tag-benefit">BENEFIT</span>';
        html += '<div class="splash-info-value" style="margin-top:8px;">Maximize</div>';
        html += '<div class="splash-info-label">Semakin tinggi → semakin baik</div>';
        html += '</div>';
        html += '<div class="splash-info-card">';
        html += '<span class="splash-tag splash-tag-cost">COST</span>';
        html += '<div class="splash-info-value" style="margin-top:8px;">Minimize</div>';
        html += '<div class="splash-info-label">Semakin rendah → semakin baik</div>';
        html += '</div>';
        html += '</div>';
        html += '</div>';

        // ===== SLIDE 2: MOORA Steps =====
        html += '<div class="splash-slide" data-slide="2">';
        html += '<div class="splash-icon">🧮</div>';
        html += '<h1 class="splash-title">Langkah <span class="accent">Perhitungan</span></h1>';
        html += '<p class="splash-subtitle">Metode MOORA menghitung perankingan melalui 5 tahapan sistematis:</p>';
        html += '<div class="splash-steps">';

        html += '<div class="splash-step-item">';
        html += '<div class="splash-step-num">1</div>';
        html += '<div class="splash-step-text">';
        html += '<div class="splash-step-title">Matriks Keputusan</div>';
        html += '<div class="splash-step-desc">Input data alternatif dan nilai setiap kriteria</div>';
        html += '</div></div>';

        html += '<div class="splash-step-item">';
        html += '<div class="splash-step-num">2</div>';
        html += '<div class="splash-step-text">';
        html += '<div class="splash-step-title">Normalisasi Matriks</div>';
        html += '<div class="splash-step-desc">x*<sub>ij</sub> = x<sub>ij</sub> / √(Σ x<sub>ij</sub>²) — menyamakan skala</div>';
        html += '</div></div>';

        html += '<div class="splash-step-item">';
        html += '<div class="splash-step-num">3</div>';
        html += '<div class="splash-step-text">';
        html += '<div class="splash-step-title">Matriks Terbobot</div>';
        html += '<div class="splash-step-desc">y<sub>ij</sub> = x*<sub>ij</sub> × w<sub>j</sub> — mengalikan bobot kepentingan</div>';
        html += '</div></div>';

        html += '<div class="splash-step-item">';
        html += '<div class="splash-step-num">4</div>';
        html += '<div class="splash-step-text">';
        html += '<div class="splash-step-title">Optimasi Nilai Yi</div>';
        html += '<div class="splash-step-desc">y<sub>i</sub> = Σ(benefit) − Σ(cost) — selisih benefit dan cost</div>';
        html += '</div></div>';

        html += '<div class="splash-step-item">';
        html += '<div class="splash-step-num">5</div>';
        html += '<div class="splash-step-text">';
        html += '<div class="splash-step-title">Perankingan Akhir</div>';
        html += '<div class="splash-step-desc">Urutkan Yi tertinggi → alternatif terbaik</div>';
        html += '</div></div>';

        html += '</div>';
        html += '</div>';

        html += '</div>'; // .splash-content

        // Bottom controls
        html += '<div class="splash-controls">';
        html += '<div class="splash-dots" id="splash-dots">';
        for (var d = 0; d < TOTAL_SLIDES; d++) {
            html += '<button class="splash-dot' + (d === 0 ? ' active' : '') + '" data-dot="' + d + '"></button>';
        }
        html += '</div>';
        html += '<div style="display:flex;gap:var(--space-sm);">';
        html += '<button class="splash-btn" id="splash-prev" style="display:none;">← Kembali</button>';
        html += '<button class="splash-btn splash-btn-primary" id="splash-next">Lanjut →</button>';
        html += '</div>';
        html += '</div>';

        return html;
    }

    // ——— Switch slide ———
    function goToSlide(index) {
        if (isAnimating || index < 0 || index >= TOTAL_SLIDES || index === current) return;
        isAnimating = true;

        var slides = document.querySelectorAll('.splash-slide');
        var dots = document.querySelectorAll('.splash-dot');
        var prevBtn = document.getElementById('splash-prev');
        var nextBtn = document.getElementById('splash-next');

        // Exit current
        slides[current].classList.remove('active');
        slides[current].classList.add('exit');

        var oldIndex = current;
        current = index;

        setTimeout(function() {
            slides[oldIndex].classList.remove('exit');

            // Enter new
            slides[current].classList.add('active');

            // Update dots
            for (var i = 0; i < dots.length; i++) {
                dots[i].classList.toggle('active', i === current);
            }

            // Update buttons
            if (prevBtn) prevBtn.style.display = current === 0 ? 'none' : '';
            if (nextBtn) {
                if (current === TOTAL_SLIDES - 1) {
                    nextBtn.textContent = 'Mulai Aplikasi →';
                } else {
                    nextBtn.textContent = 'Lanjut →';
                }
            }

            isAnimating = false;
        }, 400);
    }

    // ——— Close splash ———
    function closeSplash() {
        var overlay = document.getElementById('splash-screen');
        if (!overlay) return;

        overlay.classList.add('closing');
        setTimeout(function() {
            overlay.classList.add('hidden');
            overlay.remove();

            // Show the app shell
            var appShell = document.querySelector('.app-shell');
            if (appShell) appShell.style.display = '';

            // Mark splash as seen this session
            try { sessionStorage.setItem('moora_splash_seen', '1'); } catch(e) {}
        }, 600);
    }

    // ——— Init ———
    function init() {
        // If already seen this session, skip
        try {
            if (sessionStorage.getItem('moora_splash_seen') === '1') return;
        } catch(e) {}

        // Hide app shell initially
        var appShell = document.querySelector('.app-shell');
        if (appShell) appShell.style.display = 'none';

        // Create overlay
        var overlay = document.createElement('div');
        overlay.className = 'splash-overlay';
        overlay.id = 'splash-screen';
        overlay.innerHTML = buildSplashHTML();
        document.body.prepend(overlay);

        // Bind events
        var nextBtn = document.getElementById('splash-next');
        var prevBtn = document.getElementById('splash-prev');
        var skipBtn = document.getElementById('splash-skip');
        var dots = document.querySelectorAll('.splash-dot');

        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                if (current === TOTAL_SLIDES - 1) {
                    closeSplash();
                } else {
                    goToSlide(current + 1);
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                goToSlide(current - 1);
            });
        }

        if (skipBtn) {
            skipBtn.addEventListener('click', closeSplash);
        }

        for (var d = 0; d < dots.length; d++) {
            dots[d].addEventListener('click', function() {
                var target = parseInt(this.getAttribute('data-dot'), 10);
                goToSlide(target);
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (!document.getElementById('splash-screen')) return;
            if (e.key === 'ArrowRight' || e.key === 'Enter') {
                if (current === TOTAL_SLIDES - 1) closeSplash();
                else goToSlide(current + 1);
            } else if (e.key === 'ArrowLeft') {
                goToSlide(current - 1);
            } else if (e.key === 'Escape') {
                closeSplash();
            }
        });
    }

    window.MOORA.Splash = { init: init };
})();
