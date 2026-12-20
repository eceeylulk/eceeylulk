// Mobil menü aç / kapat
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  if (!header || !toggle) return;
  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.main-nav a').forEach(a =>
    a.addEventListener('click', () => header.classList.remove('nav-open'))
  );
});

// Firma / uygulama logoları: web adresi verilen kutularda logoyu yükle,
// yüklenemezse baş harfler görünmeye devam eder.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.logo-box[data-domain]').forEach(box => {
    const img = new Image();
    img.alt = '';
    img.onload = () => {
      if (img.naturalWidth > 16) { box.appendChild(img); box.classList.add('has-logo'); }
    };
    img.src = 'https://www.google.com/s2/favicons?sz=128&domain=' + box.dataset.domain;
  });
});

// Sertifika ve diploma görsellerini büyük açma
document.addEventListener('DOMContentLoaded', () => {
  const triggers = document.querySelectorAll('[data-full]');
  if (!triggers.length) return;
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<button class="lightbox-close" aria-label="Kapat">×</button><img alt=""><div class="lightbox-caption"></div>';
  document.body.appendChild(box);
  const img = box.querySelector('img'), cap = box.querySelector('.lightbox-caption');
  const close = () => { box.classList.remove('open'); document.body.style.overflow = ''; };
  triggers.forEach(t => t.addEventListener('click', () => {
    img.src = t.dataset.full; img.alt = t.dataset.caption || ''; cap.textContent = t.dataset.caption || '';
    box.classList.add('open'); document.body.style.overflow = 'hidden';
  }));
  box.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
});

// "İletişime Geç" penceresi
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('mail-modal');
  if (!modal) return;
  const open = () => { modal.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { modal.classList.remove('open'); document.body.style.overflow = ''; };
  document.querySelectorAll('[data-open-mail]').forEach(b => b.addEventListener('click', open));
  modal.querySelectorAll('[data-close-mail]').forEach(b => b.addEventListener('click', close));
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const copyBtn = modal.querySelector('[data-copy-mail]');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copyBtn.dataset.copyMail); copyBtn.textContent = 'Kopyalandı ✓'; }
    catch (e) { copyBtn.textContent = copyBtn.dataset.copyMail; }
    setTimeout(() => { copyBtn.textContent = 'Adresi Kopyala'; }, 2000);
  });
});
