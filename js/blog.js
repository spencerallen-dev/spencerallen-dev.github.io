// Blog: lists posts from posts.json, or shows one post when ?post=<id> is in the URL.
(() => {
  const container = document.getElementById('blog-posts');
  if (!container) return;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = d => new Date(d).toLocaleDateString('en-AU', { year: 'numeric', month: 'long', day: 'numeric' });
  const postId = new URLSearchParams(location.search).get('post');

  function show(html) { container.innerHTML = html; }

  fetch('posts.json', { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(posts => {
      if (!Array.isArray(posts) || posts.length === 0) {
        show('<div class="empty-state">No posts yet. Check back soon.</div>');
        return;
      }
      if (postId) {
        const post = posts.find(p => p.id === postId);
        if (!post) {
          show('<div class="error-message">Post not found.<br><br><a class="back-link" href="./">← Back to blog</a></div>');
          return;
        }
        document.title = post.title + ' – Spencer Allen';
        show(`<article class="blog-post"><h2 class="page-title">${esc(post.title)}</h2>
              <p class="post-date">${esc(fmt(post.date))}</p>
              <div class="post-content">${esc(post.content)}</div>
              <p><a class="back-link" href="./">← Back to blog</a></p></article>`);
        return;
      }
      posts.sort((a, b) => new Date(b.date) - new Date(a.date));
      show(posts.map(p => `
        <article class="blog-post">
          <h3>${esc(p.title)}</h3>
          <span class="post-date">${esc(fmt(p.date))}</span>
          <p class="post-excerpt">${esc(p.excerpt)}</p>
          <a class="read-more" href="?post=${encodeURIComponent(p.id)}">Read more →</a>
        </article>`).join(''));
    })
    .catch(err => {
      console.error('Blog load failed:', err);
      show('<div class="error-message">Couldn’t load posts right now. Please try again later.</div>');
    });
})();
