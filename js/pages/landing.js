(function() {
    'use strict';
    window.MOORA = window.MOORA || {};
    window.MOORA.pages = window.MOORA.pages || {};

    var editId = null;
    var deleteId = null;

    var dummyData = [
        { name: 'Mesin A', values: [50, 1500, 300, 50, 1200, 8, 2, 7, 8, 5] },
        { name: 'Mesin B', values: [60, 2000, 350, 60, 1500, 9, 3, 8, 7, 6] },
        { name: 'Mesin C', values: [45, 1200, 250, 45, 1000, 7, 1, 6, 9, 4] },
        { name: 'Mesin D', values: [55, 1800, 320, 55, 1300, 8, 3, 7, 9, 7] },
        { name: 'Mesin E', values: [48, 1600, 280, 48, 1100, 9, 2, 8, 8, 6] }
    ];

    function render(container) {
        var DataStore = window.MOORA.DataStore;
        var Utils = window.MOORA.Utils;
        var criteria = DataStore.getCriteria();
        var alternatives = DataStore.getAlternatives();
        var altCount = alternatives.length;

        var html = '<div class="page">';

        // Hero
        html += '<div class="hero">';
        html += '<h1 class="hero-title">Sistem Pendukung Keputusan</h1>';
        html += '<p class="hero-subtitle">Pemilihan Mesin Industri Terbaik dengan Metode MOORA</p>';
        html += '<p class="hero-meta">Multi-Objective Optimization on the basis of Ratio Analysis</p>';
        html += '</div>';

        // Team Section
        html += '<div class="section-title">Anggota Kelompok</div>';
        html += '<div class="section-subtitle">Tim pengembang sistem pendukung keputusan</div>';
        html += '<div class="team-grid">';
        var members = [
            { name: 'Hamza Deleon Wiradarma', npm: '2407412004' },
            { name: 'Nur Nabila Amalia', npm: '2407412015' },
            { name: 'Aurellia Sagita Sandjaya', npm: '2407412027' },
            { name: 'Reynard Radithya Aydin', npm: '2407412008' }
        ];
        for (var m = 0; m < members.length; m++) {
            html += '<div class="team-card">';
            html += '<div class="team-card-name">' + Utils.escapeHtml(members[m].name) + '</div>';
            html += '<div class="team-card-npm">' + members[m].npm + '</div>';
            html += '</div>';
        }
        html += '</div>';

        html += '<div class="divider"></div>';

        // Criteria Section
        html += '<div class="criteria-section">';
        html += '<div class="section-title">Kriteria Penilaian</div>';
        html += '<div class="section-subtitle">10 kriteria yang digunakan dalam evaluasi mesin industri</div>';
        html += '<div class="table-wrap">';
        html += '<table class="data-table">';
        html += '<thead><tr>';
        html += '<th>No</th><th>Kode</th><th>Kriteria</th><th>Tipe</th><th>Bobot</th><th>Satuan</th>';
        html += '</tr></thead>';
        html += '<tbody>';
        for (var c = 0; c < criteria.length; c++) {
            var cr = criteria[c];
            var typeBadge = cr.type === 'benefit'
                ? '<span class="badge badge-benefit">Benefit</span>'
                : '<span class="badge badge-cost">Cost</span>';
            html += '<tr>';
            html += '<td>' + (c + 1) + '</td>';
            html += '<td><span class="tag">' + cr.code + '</span></td>';
            html += '<td>' + Utils.escapeHtml(cr.name) + '</td>';
            html += '<td>' + typeBadge + '</td>';
            html += '<td class="mono">' + cr.weight.toFixed(2) + '</td>';
            html += '<td class="text-muted">' + Utils.escapeHtml(cr.unit) + '</td>';
            html += '</tr>';
        }
        html += '</tbody>';
        html += '<tfoot><tr>';
        html += '<td colspan="4" style="text-align:right;font-weight:500;">Total Bobot</td>';
        html += '<td class="mono" style="font-weight:600;">1.00</td>';
        html += '<td></td>';
        html += '</tr></tfoot>';
        html += '</table>';
        html += '</div>';
        html += '</div>';

        html += '<div class="divider"></div>';

        // Alternatives CRUD Section
        html += '<div class="crud-section">';
        html += '<div class="section-title">Data Alternatif</div>';
        html += '<div class="section-subtitle">Kelola data mesin yang akan dievaluasi</div>';
        html += '<div class="crud-toolbar">';
        if (altCount === 0) {
            html += '<span class="count-text">0 alternatif — Belum ada data</span>';
        } else {
            html += '<span class="count-text">' + altCount + ' alternatif terdaftar</span>';
        }
        html += '<button class="btn btn-primary" id="add-alt-btn">+ Tambah Alternatif</button>';
        html += '</div>';

        if (altCount === 0) {
            html += '<div class="empty-state">';
            html += '<p>Belum ada data alternatif. Klik "Tambah Alternatif" untuk memulai.</p>';
            html += '</div>';
        } else {
            html += '<div class="table-wrap">';
            html += '<table class="data-table">';
            html += '<thead><tr>';
            html += '<th>No</th><th>Nama</th>';
            for (var ci = 0; ci < criteria.length; ci++) {
                var hlClass = criteria[ci].type === 'cost' ? ' highlight-cost' : ' highlight-benefit';
                html += '<th class="' + hlClass + '">' + criteria[ci].code + '</th>';
            }
            html += '<th>Aksi</th>';
            html += '</tr></thead>';
            html += '<tbody>';
            for (var a = 0; a < alternatives.length; a++) {
                var alt = alternatives[a];
                html += '<tr>';
                html += '<td>' + (a + 1) + '</td>';
                html += '<td>' + Utils.escapeHtml(alt.name) + '</td>';
                for (var v = 0; v < alt.values.length; v++) {
                    var cellClass = criteria[v].type === 'cost' ? 'mono highlight-cost' : 'mono highlight-benefit';
                    html += '<td class="' + cellClass + '">' + alt.values[v] + '</td>';
                }
                html += '<td>';
                html += '<div class="action-cell">';
                html += '<button class="btn btn-sm btn-outline edit-btn" data-id="' + alt.id + '" title="Edit">✎</button>';
                html += '<button class="btn btn-sm btn-danger delete-btn" data-id="' + alt.id + '" title="Hapus">✕</button>';
                html += '</div>';
                html += '</td>';
                html += '</tr>';
            }
            html += '</tbody>';
            html += '</table>';
            html += '</div>';
        }
        html += '</div>';

        html += '<div class="divider"></div>';

        // CTA
        html += '<div class="cta-section">';
        if (altCount >= 2) {
            html += '<button class="btn btn-primary" id="start-calc-btn" style="padding:12px 32px;font-size:var(--text-base);">Mulai Perhitungan →</button>';
        } else {
            html += '<p class="cta-message">Tambahkan minimal 2 alternatif untuk memulai perhitungan.</p>';
        }
        html += '</div>';

        // Add/Edit Modal
        html += '<div class="modal" id="alt-modal">';
        html += '<div class="modal-overlay" id="alt-modal-overlay"></div>';
        html += '<div class="modal-content">';
        html += '<div class="modal-header">';
        html += '<h3 id="modal-title">Tambah Alternatif</h3>';
        html += '<button class="modal-close" id="modal-close-btn">✕</button>';
        html += '</div>';
        html += '<div class="modal-body">';
        html += '<div class="input-group" id="dummy-select-group">';
        html += '<label for="dummy-select">Pilih Data Contoh (Opsional)</label>';
        html += '<select id="dummy-select" style="display:block;width:100%;padding:8px 12px;background-color:var(--bg-surface-2);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-primary);font-family:var(--font-primary);font-size:var(--text-sm);">';
        html += '<option value="">— Isi manual —</option>';
        for (var di = 0; di < dummyData.length; di++) {
            html += '<option value="' + di + '">' + Utils.escapeHtml(dummyData[di].name) + ' (C1:' + dummyData[di].values[0] + ', C2:' + dummyData[di].values[1] + ', ...)</option>';
        }
        html += '</select>';
        html += '</div>';
        html += '<div class="input-group">';
        html += '<label for="alt-name">Nama Alternatif</label>';
        html += '<input type="text" id="alt-name" placeholder="Contoh: Mesin CNC-A1">';
        html += '</div>';
        html += '<div class="input-grid">';
        for (var ci2 = 0; ci2 < criteria.length; ci2++) {
            var cr2 = criteria[ci2];
            html += '<div class="input-group">';
            html += '<label for="alt-c' + (ci2 + 1) + '">' + cr2.code + ' — ' + Utils.escapeHtml(cr2.name) + ' (' + Utils.escapeHtml(cr2.unit) + ')</label>';
            html += '<input type="number" id="alt-c' + (ci2 + 1) + '" placeholder="0" min="0" step="any">';
            html += '</div>';
        }
        html += '</div>';
        html += '</div>';
        html += '<div class="modal-footer">';
        html += '<button class="btn" id="modal-cancel-btn">Batal</button>';
        html += '<button class="btn btn-primary" id="save-alt-btn">Simpan</button>';
        html += '</div>';
        html += '</div>';
        html += '</div>';

        // Delete Confirmation Modal
        html += '<div class="modal" id="delete-modal">';
        html += '<div class="modal-overlay" id="delete-modal-overlay"></div>';
        html += '<div class="modal-content modal-sm">';
        html += '<div class="modal-header">';
        html += '<h3>Konfirmasi Hapus</h3>';
        html += '<button class="modal-close" id="delete-close-btn">✕</button>';
        html += '</div>';
        html += '<div class="modal-body">';
        html += '<p style="color:var(--text-secondary);">Apakah Anda yakin ingin menghapus alternatif ini? Tindakan ini tidak dapat dibatalkan.</p>';
        html += '</div>';
        html += '<div class="modal-footer">';
        html += '<button class="btn" id="delete-cancel-btn">Batal</button>';
        html += '<button class="btn btn-danger" id="confirm-delete-btn">Hapus</button>';
        html += '</div>';
        html += '</div>';
        html += '</div>';

        html += '</div>';

        container.innerHTML = html;
        bindEvents(container);
    }

    function openModal(mode, altData) {
        var modal = document.getElementById('alt-modal');
        var title = document.getElementById('modal-title');
        var nameInput = document.getElementById('alt-name');
        var dummyGroup = document.getElementById('dummy-select-group');
        var dummySelect = document.getElementById('dummy-select');

        if (mode === 'edit' && altData) {
            editId = altData.id;
            title.textContent = 'Edit Alternatif';
            nameInput.value = altData.name;
            for (var i = 0; i < altData.values.length; i++) {
                var input = document.getElementById('alt-c' + (i + 1));
                if (input) input.value = altData.values[i];
            }
            if (dummyGroup) dummyGroup.style.display = 'none';
        } else {
            editId = null;
            title.textContent = 'Tambah Alternatif';
            nameInput.value = '';
            for (var j = 1; j <= 10; j++) {
                var inp = document.getElementById('alt-c' + j);
                if (inp) inp.value = '';
            }
            if (dummyGroup) dummyGroup.style.display = '';
            if (dummySelect) dummySelect.value = '';
        }

        modal.classList.add('active');
        nameInput.focus();
    }

    function closeModal() {
        var modal = document.getElementById('alt-modal');
        if (modal) modal.classList.remove('active');
        editId = null;
    }

    function openDeleteModal(id) {
        deleteId = id;
        var modal = document.getElementById('delete-modal');
        if (modal) modal.classList.add('active');
    }

    function closeDeleteModal() {
        var modal = document.getElementById('delete-modal');
        if (modal) modal.classList.remove('active');
        deleteId = null;
    }

    function getFormValues() {
        var Utils = window.MOORA.Utils;
        var name = (document.getElementById('alt-name').value || '').trim();
        if (!name) return { error: 'Nama alternatif tidak boleh kosong.' };

        var values = [];
        for (var i = 1; i <= 10; i++) {
            var input = document.getElementById('alt-c' + i);
            var val = parseFloat(input.value);
            if (isNaN(val) || val <= 0) {
                var criteria = window.MOORA.DataStore.getCriteria();
                return { error: 'Nilai ' + criteria[i - 1].code + ' (' + criteria[i - 1].name + ') harus berupa angka positif.' };
            }
            values.push(val);
        }

        return { name: name, values: values };
    }

    function bindEvents(container) {
        var DataStore = window.MOORA.DataStore;
        var Utils = window.MOORA.Utils;

        // Add button
        var addBtn = container.querySelector('#add-alt-btn');
        if (addBtn) {
            addBtn.addEventListener('click', function() {
                openModal('add');
            });
        }

        // Dummy data selector
        var dummySelect = container.querySelector('#dummy-select');
        if (dummySelect) {
            dummySelect.addEventListener('change', function() {
                var idx = this.value;
                if (idx === '') return;
                var preset = dummyData[parseInt(idx, 10)];
                if (!preset) return;
                var nameInput = document.getElementById('alt-name');
                if (nameInput) nameInput.value = preset.name;
                for (var k = 0; k < preset.values.length; k++) {
                    var inp = document.getElementById('alt-c' + (k + 1));
                    if (inp) inp.value = preset.values[k];
                }
            });
        }

        // Edit/Delete delegation
        container.addEventListener('click', function(e) {
            var editBtn = e.target.closest('.edit-btn');
            if (editBtn) {
                var id = editBtn.getAttribute('data-id');
                var alts = DataStore.getAlternatives();
                var found = null;
                for (var i = 0; i < alts.length; i++) {
                    if (alts[i].id === id) { found = alts[i]; break; }
                }
                if (found) openModal('edit', found);
                return;
            }

            var delBtn = e.target.closest('.delete-btn');
            if (delBtn) {
                openDeleteModal(delBtn.getAttribute('data-id'));
                return;
            }
        });

        // Modal close buttons
        var closeBtn = container.querySelector('#modal-close-btn');
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        var cancelBtn = container.querySelector('#modal-cancel-btn');
        if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
        var overlayBtn = container.querySelector('#alt-modal-overlay');
        if (overlayBtn) overlayBtn.addEventListener('click', closeModal);

        // Save
        var saveBtn = container.querySelector('#save-alt-btn');
        if (saveBtn) {
            saveBtn.addEventListener('click', function() {
                var result = getFormValues();
                if (result.error) {
                    Utils.showToast(result.error, 'error');
                    return;
                }

                if (editId) {
                    DataStore.updateAlternative(editId, result.name, result.values);
                    Utils.showToast('Alternatif berhasil diperbarui.', 'success');
                } else {
                    DataStore.addAlternative(result.name, result.values);
                    Utils.showToast('Alternatif berhasil ditambahkan.', 'success');
                }

                closeModal();
                render(document.getElementById('content'));
            });
        }

        // Delete modal
        var deleteCloseBtn = container.querySelector('#delete-close-btn');
        if (deleteCloseBtn) deleteCloseBtn.addEventListener('click', closeDeleteModal);
        var deleteCancelBtn = container.querySelector('#delete-cancel-btn');
        if (deleteCancelBtn) deleteCancelBtn.addEventListener('click', closeDeleteModal);
        var deleteOverlay = container.querySelector('#delete-modal-overlay');
        if (deleteOverlay) deleteOverlay.addEventListener('click', closeDeleteModal);

        var confirmDeleteBtn = container.querySelector('#confirm-delete-btn');
        if (confirmDeleteBtn) {
            confirmDeleteBtn.addEventListener('click', function() {
                if (deleteId) {
                    DataStore.deleteAlternative(deleteId);
                    Utils.showToast('Alternatif berhasil dihapus.', 'success');
                }
                closeDeleteModal();
                render(document.getElementById('content'));
            });
        }

        // Start calculation
        var startBtn = container.querySelector('#start-calc-btn');
        if (startBtn) {
            startBtn.addEventListener('click', function() {
                window.location.hash = '#step1';
            });
        }
    }

    window.MOORA.pages.landing = { render: render };
})();
