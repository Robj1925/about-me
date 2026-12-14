// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  const isOpen = mobileMenu.classList.contains('open');
  document.body.style.overflow = isOpen ? 'hidden' : '';
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', false);
    mobileMenu.setAttribute('aria-hidden', true);
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== EMAIL OBFUSCATION =====
// ===== EMAIL OBFUSCATION =====
// The email is injected securely during the GitHub Actions build step
(function () {
  const email = '___CONTACT_EMAIL___';
  const displayEmail = (email && email !== '___CONTACT_EMAIL___') ? email : 'partnerships@automatewithrobby.fyi';
  
  // Create toast container dynamically
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = `
    <div class="toast-header">
      <span>✉️</span> ${displayEmail} copied!
    </div>
    <div class="toast-body">Opening your mail client...</div>
  `;
  document.body.appendChild(toast);

  let toastTimeout;

  // Built from two parts so the address is not in the HTML source.
  const partnerEmail = ['partnerships', 'automatewithrobby.fyi'].join('@');
  const fallbackEmail = displayEmail;

  const links = document.querySelectorAll('[data-email]');
  links.forEach(el => {
    const displayEmail = el.dataset.email === 'partnerships' ? partnerEmail : fallbackEmail;
    if (el.tagName === 'A') {
      const isButton = el.classList.contains('btn');
      const isSocial = el.classList.contains('social-link');
      
      if (!isButton && !isSocial) {
        el.href = 'mailto:' + displayEmail;
        el.textContent = displayEmail;
      } else {
        el.removeAttribute('href'); // Remove href completely to bypass any native navigation thread
        el.style.cursor = 'pointer'; // Ensure it still maintains link pointer aesthetics
        
        if (isSocial) {
          el.innerHTML = `<div style="display:flex; flex-direction:column; gap:2px; text-align:left;">
            <span style="font-weight:600; color:var(--text)">Email Me 📧</span>
            <span style="font-size:0.75rem; color:var(--text-muted); font-family:var(--font-mono)">${displayEmail}</span>
          </div>`;
          el.style.padding = '12px 16px';
        }
      }
      
      // Clipboard copy + Toast trigger on click with 2.5s delay before launching client
      el.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Copy address
        navigator.clipboard.writeText(displayEmail).catch(() => {});
        
        // Show Toast
        const th = toast.querySelector('.toast-header');
        if (th) th.textContent = displayEmail + ' copied';
        toast.classList.add('show');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
          toast.classList.remove('show');
        }, 4000);
        
        // Controlled redirection delay
        setTimeout(() => {
          window.location.href = 'mailto:' + displayEmail;
        }, 2500);
      });
    } else {
      el.textContent = displayEmail;
    }
  });
})();

// ===== DYNAMIC BLOG CARDS =====
// Data is pre-loaded by blog/posts-data.js (sets window.BLOG_POSTS)
// This avoids fetch() path issues on GitHub Pages
(function renderBlogPosts() {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;

  const posts = window.BLOG_POSTS;

  if (!posts || posts.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:48px 0">No posts yet. Check back soon.</p>';
    return;
  }

  const latest = posts.slice(0, 3);

  grid.innerHTML = latest.map(p => {
    const tags = (p.tags || []).map(t => `<span class="blog-tag">${t}</span>`).join('');
    const thumb = p.thumbnail
      ? `<img src="${p.thumbnail}" alt="${p.title} thumbnail" class="blog-thumb" loading="lazy" />`
      : '';
    const date = new Date(p.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    return `
      <a href="blog/${p.slug}.html" class="blog-card blog-card-link" aria-label="Read: ${p.title}">
        ${thumb}
        <div class="blog-body">
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${tags}</div>
          <h3 class="blog-title">${p.title}</h3>
          <p class="blog-excerpt">${p.excerpt}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:12px">
            <span class="blog-date">${date}</span>
            <span class="more">Read guide →</span>
          </div>
        </div>
      </a>`;
  }).join('');
})();
