document.addEventListener('DOMContentLoaded', () => {
    // Konfirmasi aksi penting (hapus, batal pesanan)
    document.querySelectorAll('[data-confirm]').forEach((el) => {
        el.addEventListener('click', (e) => {
            const msg = el.getAttribute('data-confirm') || 'Apakah Anda yakin?';
            if (!window.confirm(msg)) {
                e.preventDefault();
            }
        });
    });

    // Cegah double-submit pada form penting (checkout, upload pembayaran)
    document.querySelectorAll('form[data-prevent-double]').forEach((form) => {
        form.addEventListener('submit', () => {
            const btn = form.querySelector('button[type="submit"]');
            if (btn) {
                btn.disabled = true;
                btn.dataset.originalText = btn.innerHTML;
                btn.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span> Memproses...';
            }
        });
    });
});