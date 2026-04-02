'use strict';

/* ── Back to top ──────────────────────────────── */
const btnTop = document.getElementById('backToTop');
if (btnTop) {
  window.addEventListener('scroll', () => btnTop.classList.toggle('tampil', window.scrollY > 300));
  btnTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Dropdown user ────────────────────────────── */
document.querySelectorAll('.dropdown-wrap').forEach(wrap => {
  const trigger = wrap.querySelector('.user-avatar');
  const box     = wrap.querySelector('.dropdown-box');
  if (!trigger || !box) return;
  trigger.addEventListener('click', e => { e.stopPropagation(); box.classList.toggle('terbuka'); });
  document.addEventListener('click', () => box.classList.remove('terbuka'));
});

/* ── Auto dismiss alert ───────────────────────── */
document.querySelectorAll('.alert[data-auto]').forEach(el => {
  setTimeout(() => {
    el.style.transition = 'opacity .5s';
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 500);
  }, 3800);
});

/* ── Qty control (cart) ───────────────────────── */
function hitungTotal() {
  let sub = 0;
  document.querySelectorAll('.cart-item[data-harga]').forEach(row => {
    const qty   = parseInt(row.querySelector('.qty-num')?.value || 1);
    const harga = parseFloat(row.dataset.harga || 0);
    sub += harga * qty;
  });
  const el = document.getElementById('cartTotal');
  if (el) el.textContent = 'Rp ' + Math.round(sub).toLocaleString('id-ID');
}

document.querySelectorAll('.qty-wrap').forEach(wrap => {
  const minus = wrap.querySelector('[data-qty="minus"]');
  const plus  = wrap.querySelector('[data-qty="plus"]');
  const input = wrap.querySelector('.qty-num');
  if (!input) return;

  const min = () => parseInt(input.dataset.min) || 1;
  const max = () => parseInt(input.dataset.max) || 99;

  minus?.addEventListener('click', () => {
    const v = parseInt(input.value) || min();
    if (v > min()) { input.value = v - 1; hitungTotal(); }
  });
  plus?.addEventListener('click', () => {
    const v = parseInt(input.value) || min();
    if (v < max()) { input.value = v + 1; hitungTotal(); }
  });
  input.addEventListener('change', () => {
    let v = parseInt(input.value) || min();
    if (v < min()) v = min();
    if (v > max()) v = max();
    input.value = v;
    hitungTotal();
  });
});

/* ── Pilih pembayaran ─────────────────────────── */
document.querySelectorAll('.pay-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.pay-opt').forEach(o => o.classList.remove('terpilih'));
    opt.classList.add('terpilih');
    const r = opt.querySelector('input[type="radio"]');
    if (r) r.checked = true;
  });
});

/* ── Password show/hide ───────────────────────── */
document.querySelectorAll('[data-lihat-pwd]').forEach(btn => {
  btn.addEventListener('click', () => {
    const inp = document.getElementById(btn.dataset.lihatPwd);
    if (!inp) return;
    inp.type = inp.type === 'password' ? 'text' : 'password';
    const ico = btn.querySelector('i');
    if (ico) ico.className = inp.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
  });
});

/* ── Kekuatan password ────────────────────────── */
const pwdEl = document.getElementById('inputPassword');
const bars  = document.querySelectorAll('.strength-bar');
const pwdLbl= document.getElementById('pwdKekuatan');
if (pwdEl && bars.length) {
  pwdEl.addEventListener('input', () => {
    const v = pwdEl.value; let s = 0;
    if (v.length >= 6)  s++;
    if (v.length >= 10) s++;
    if (/[A-Z]/.test(v) && /[0-9]/.test(v)) s++;
    if (/[^a-zA-Z0-9]/.test(v)) s++;
    bars.forEach((b, i) => {
      b.className = 'strength-bar';
      if (i < s) b.classList.add(s <= 1 ? 'lemah' : s <= 2 ? 'sedang' : 'kuat');
    });
    if (pwdLbl) {
      pwdLbl.textContent = s <= 1 ? 'Lemah' : s <= 2 ? 'Sedang' : 'Kuat';
      pwdLbl.style.color = s <= 1 ? '#E24B4A' : s <= 2 ? '#B7791F' : '#2D6A4F';
    }
  });
}

/* ── Cocokkan konfirmasi password ─────────────── */
const konfirmPwd = document.getElementById('inputKonfirmPassword');
if (konfirmPwd && pwdEl) {
  konfirmPwd.addEventListener('input', function () {
    const cocok = this.value === pwdEl.value;
    this.style.borderColor = this.value ? (cocok ? '#2D6A4F' : '#E24B4A') : '';
  });
}

/* ── Validasi form dasar ──────────────────────── */
document.querySelectorAll('form[data-validasi]').forEach(form => {
  form.addEventListener('submit', e => {
    let ok = true;
    form.querySelectorAll('[required]').forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#E24B4A';
        ok = false;
      }
    });
    const emailEl = form.querySelector('input[type="email"]');
    if (emailEl && emailEl.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
      emailEl.style.borderColor = '#E24B4A';
      ok = false;
    }
    if (!ok) e.preventDefault();
  });
});

/* ── Filter kategori sidebar ──────────────────── */
document.querySelectorAll('.filter-opt[data-kat]').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.filter-opt[data-kat]').forEach(o => o.classList.remove('aktif'));
    opt.classList.add('aktif');
  });
});

/* ── Sort chip ────────────────────────────────── */
document.querySelectorAll('.sort-chip').forEach(c => {
  c.addEventListener('click', () => {
    document.querySelectorAll('.sort-chip').forEach(x => x.classList.remove('aktif'));
    c.classList.add('aktif');
  });
});

/* ── Cat chip beranda ─────────────────────────── */
document.querySelectorAll('.cat-chip').forEach(c => {
  c.addEventListener('click', () => {
    document.querySelectorAll('.cat-chip').forEach(x => x.classList.remove('aktif'));
    c.classList.add('aktif');
  });
});

/* ── Konfirmasi hapus ─────────────────────────── */
document.querySelectorAll('[data-konfirmasi]').forEach(el => {
  el.addEventListener('click', e => {
    if (!confirm(el.dataset.konfirmasi || 'Yakin ingin menghapus?')) e.preventDefault();
  });
});

/* ── Admin sidebar mobile ─────────────────────── */
const toggleSb = document.getElementById('sidebarToggle');
const adminSb  = document.querySelector('.admin-sidebar');
if (toggleSb && adminSb) {
  toggleSb.addEventListener('click', () => adminSb.classList.toggle('buka'));
  document.addEventListener('click', e => {
    if (!adminSb.contains(e.target) && !toggleSb.contains(e.target))
      adminSb.classList.remove('buka');
  });
}
