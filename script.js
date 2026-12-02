/* ================================================
   TIBHESH LAMICHHANE — SHARED JAVASCRIPT
   ================================================ */

const PROJECTS = [
  {
    id: '7up-bangladesh',
    motionBeforeLastPhotos: 3,
    title: '7Up Bangladesh',
    subtitle: 'Ramadan Campaign',
    category: 'Commercial',
    filter: 'commercial',
    client: '7Up Bangladesh',
    role: 'Lead Photographer',
    description: `A vibrant Ramadan campaign for 7Up Bangladesh celebrating culture, music and community.
    Shot in Dhaka, the campaign features traditional dress, musical instruments and festive energy —
    capturing the spirit of togetherness during the holy month.`,
    heroImage: '',
    thumbImage: '',
    thumbBg: '#c8e6c8',
    heroBg: '#c8e6c8',
    motion: [
      { src: 'media/7upx.mp4', poster: 'media/7upx-poster.jpg', title: '7Up — Motion 01' },
      { src: 'media/7upy.mp4', poster: 'media/7upy-poster.jpg', title: '7Up — Motion 02' }
    ],
    photos: [
    { src: 'images/7up-10.png', wide: true },
    { src: 'images/7up-1.jpg' },
    { src: 'images/7up-3.png' },
    { src: 'images/7up-2.jpg' },
    { src: 'images/7up-4.jpg' },
    { src: 'images/7up-5.jpg' },
    { src: 'images/7up-6.jpg' },
    { src: 'images/7up-7.jpg' },
    { src: 'images/7up-8.jpg' },
    { src: 'images/7up-9.jpg' },
    ]
  },
  {
    id: 'pepsi-nepal',
    motionBeforeLastPhotos: 1,
    title: 'Pepsi Nepal',
    subtitle: 'More Fizz Campaign',
    category: 'Commercial',
    filter: 'commercial',
    client: 'Pepsi Nepal',
    role: 'Lead Photographer',
    description: `Bold, energetic commercial campaign for Pepsi Nepal's More Fizz campaign.
    Featuring Nepal's youth in vibrant settings — the work captures spontaneity, fun and the
    everyday energy of life with Pepsi.`,
    heroImage: 'images/pepsi-thumb.jpg',
    thumbImage: 'images/pepsi-thumb.jpg',
    thumbBg: '#c8cce8',
    heroBg: '#c8cce8',
    motion: [
      { src: 'media/pepsix.mp4', poster: 'media/pepsix-poster.jpg', title: 'Pepsi — Motion 01' },
      { src: 'media/pepsiz.mp4', poster: 'media/pepsiz-poster.jpg', title: 'Pepsi — Motion 02' }
    ],
    photos: [
    { src: 'images/pepsi-4.jpg' , wide: true },
    { src: 'images/pepsi-1.jpg' },
    { src: 'images/pepsi-2.jpg' },
    { src: 'images/pepsi-3.jpg' },
    { src: 'images/pepsi-6.jpg' , wide: true },
    { src: 'images/pepsi-5.jpg' , wide: true  },
    { src: 'media/pepsi-holi.webp', wide: true },
    ]
  },
  {
    id: 'babari',
    title: 'Babari',
    subtitle: '',
    category: 'Commercial',
    filter: 'commercial',
    description: 'Commercial photography for Babari, featuring product-led portraits and campaign imagery.',
    heroImage: 'media/babari-02.webp',
    thumbImage: 'media/babari-campaign.webp',
    heroBg: '#dce5da',
    photos: [
      { src: 'media/babari-campaign.webp' },
      { src: 'media/babari-02.webp' },
      { src: 'media/babari-03.webp' },
      { src: 'media/commercial-babari-1-1600.webp' },
      { src: 'media/commercial-babari-2-1600.webp' },
      { src: 'media/commercial-babari-3-1600.webp' },
      { src: 'media/commercial-babari-4-1600.webp', wide: true },
      { src: 'media/commercial-babari-5-1600.webp', wide: true }
    ]
  },
  {
    id: 'drawn-by-four',
    title: 'Drawn by Four',
    subtitle: 'Product Photography & Product Design',
    category: 'Commercial',
    filter: 'commercial',
    client: 'Drawn by Four',
    role: 'Product Photography & Product Design',
    description: 'Product photography and product design for Drawn by Four. Featuring Color, Dhaka, and Lines — a study of playing cards and packaging, bringing colour, pattern, and tactile detail into focus through light and composition.',
    heroImage: 'media/drawn-by-four/05.webp',
    thumbImage: 'media/drawn-by-four/cover-dhaka.webp',
    photos: [
      { src: 'media/drawn-by-four/11.webp' },
      { src: 'media/drawn-by-four/09.webp' },
      { src: 'media/drawn-by-four/10.webp' },
      { src: 'media/drawn-by-four/08.webp', wide: true },
      { src: 'media/drawn-by-four/03.webp' },
      { src: 'media/drawn-by-four/05.webp' },
      { src: 'media/drawn-by-four/06.webp' },
      { src: 'media/drawn-by-four/04.webp', wide: true },
      { src: 'media/drawn-by-four/01.webp' },
      { src: 'media/drawn-by-four/02.webp' },
      { src: 'media/drawn-by-four/07.webp' }
    ]
  },
  {
    id: 'never-enough',
    title: 'Never Enough',
    subtitle: 'Fashion Editorial',
    category: 'Editorial',
    filter: 'editorial',
    client: 'Personal Project',
    role: 'Photographer & Creative Director',
    description: `A fashion editorial exploring the tension between desire and excess.
    The series uses bold visual metaphors — a model atop a mountain of clothes, figures
    multiplied and inverted — to question consumer culture and the endless pursuit of more.`,
    heroImage: 'images/never-enough-hero.jpg',
    thumbImage: 'images/never-enough-thumb.jpg',
    thumbBg: '#b8dde0',
    heroBg: '#b8dde0',
    photos: [
      { src: 'images/never-enough-04.jpg' },
      { src: 'images/never-enough-09.jpg' },
      { src: 'images/never-enough-01.jpg' },
      { src: 'images/never-enough-02.jpg' },
      { src: 'images/never-enough-05.jpg' },
      { src: 'images/never-enough-08.jpg' },
      { src: 'images/never-enough-07.jpg' },
      { src: 'images/never-enough-03.jpg' },
      { src: 'images/never-enough-06.jpg' }
    ]
  },
  {
    id: 'sunsilk',
    title: 'Sunsilk',
    subtitle: 'Gang of Girls',
    category: 'Commercial',
    filter: 'commercial',
    client: 'Sunsilk Nepal',
    role: 'Lead Photographer',
    description: `An empowering commercial campaign for Sunsilk Nepal's Gang of Girls series,
    celebrating feminine confidence and bold self-expression. Shot against dynamic backdrops,
    the images pair energy with elegance.`,
    heroImage: '',
    thumbImage: '',
    thumbBg: '#e8c8dc',
    heroBg: '#e8c8dc',
    photos: [
    { src: 'images/sunsilk-1.png', wide:true },
    { src: 'images/sunsilk-2.jpg' },
    { src: 'images/sunsilk-3.jpg' },
    { src: 'images/sunsilk-4.jpg' },
    ]
  },
  {
    id: 'surakshya',
    title: 'Rhino Leathers',
    subtitle: 'Personal Series',
    category: 'Editorial',
    filter: 'editorial',
    client: 'Personal Project',
    role: 'Photographer',
    description: `An fashion-portrait series — intimate, raw studies of character, beauty and
    emotion. Shot in studio with careful attention to light and mood.`,
    heroImage: '',
    thumbImage: '',
    thumbBg: '#e8dcb8',
    heroBg: '#e8dcb8',
    photos: [
    { src: 'images/surakshya-1.jpg' },
    { src: 'images/surakshya-2.jpg' },
    { src: 'images/surakshya-3.jpg' },
    { src: 'images/surakshya-4.jpg' },
    { src: 'images/surakshya-5.jpg' },
    { src: 'images/surakshya-6.jpg' },
    { src: 'images/surakshya-7.jpg' },
    { src: 'images/surakshya-8.jpg' },
    { src: 'images/surakshya-9.jpg' },
    ]
  },
  {
    id: 'alice-group',
    title: 'Alice Restaurant Group',
    subtitle: 'Brand Campaign',
    category: 'Commercial',
    filter: 'commercial',
    client: 'Alice Restaurant Group',
    role: 'Lead Photographer',
    description: `A lifestyle and brand campaign for Alice Restaurant Group, capturing the
    warmth, atmosphere and culinary experience that defines the brand across multiple
    restaurant locations in Kathmandu.`,
    heroImage: '',
    thumbImage: 'images/alice-group-02.jpg',
    thumbBg: '#e0d0c4',
    heroBg: '#e0d0c4',
    photos: [
      { src: 'images/alice-group-02.jpg' },
      { src: 'images/alice-group-03.jpg' },
      { src: 'images/alice-group-04.jpg' },
      { src: 'images/alice-group-05.jpg' },
      { src: 'images/alice-group-06.jpg' },
      { src: 'images/alice-group-07.jpg' },
      { src: 'images/alice-group-08.jpg' },
      { src: 'images/alice-group-09.jpg' },
      { src: 'images/alice-group-10.jpg' },
      { src: 'images/alice-group-11.jpg' },
      { src: 'images/alice-group-12.jpg' },
      { src: 'images/alice-group-13.jpg' },
      { src: 'images/alice-group-14.jpg' },
      { src: 'images/alice-group-15.jpg' },
      { src: 'images/alice-group-16.jpg' },
      { src: 'images/alice-group-01.jpg', wide: true },
    ]
  },
  {
    id: 'swastima-khadka',
    title: 'Swastima Khadka',
    subtitle: '',
    category: 'Editorial',
    filter: 'editorial',
    client: 'Swastima Khadka Official',
    role: 'Photographer',
    description: `Two years of photography work for Swastima Khadka's
    personal brand — planning, shooting and editing photo content that grew the
    audience through authentic, visually compelling captures.`,
    heroImage: '',
    thumbImage: '',
    thumbBg: '#d8e0d0',
    heroBg: '#d8e0d0',
    photos: [
    { src: 'images/swas-1.jpg' },
    { src: 'images/swas-2.jpg' },
    { src: 'images/swas-3.jpg' },
    { src: 'images/swas-4.jpg' },
    { src: 'images/swas-5.jpg' },
    { src: 'images/swas-6.jpg' },
    { src: 'images/swas-7.jpg' },
    { src: 'images/swas-8.jpg' },
    { src: 'images/swas-9.jpg' },
    { src: 'images/swas-12.jpg' },
    { src: 'images/swas-11.jpg' },
    { src: 'images/swas-10.jpg' },
    ]
  },
  {
    id: 'nepal',
    title: 'Where I live',
    subtitle: '',
    category: 'Documentary',
    filter: 'documentary',
    client: 'Personal',
    role: 'Photographer',
    description: `Documentary photography of own culture carries a particular responsibility — to resist both the nostalgic gaze
     that fossilises tradition and the critical gaze that reduces it to problem. These images attempt something harder: to simply
      be present,the knowledge that what is being photographed is also photographing back.`,
    heroImage: '',
    thumbImage: '',
    thumbBg: '#dcd0e0',
    heroBg: '#dcd0e0',
    photos: [
    { src: 'images/nepal-1.jpg' },
    { src: 'images/nepal-2.jpg' },
    { src: 'images/nepal-3.jpg' },
    { src: 'images/nepal-4.jpg' },
    { src: 'images/nepal-5.jpg' },
    { src: 'images/nepal-6.jpg' },
    { src: 'images/nepal-7.jpg' },
    { src: 'images/nepal-8.jpg' },
    { src: 'images/nepal-9.jpg' },
    ]
  }
];

/* ---- EXPOSE for use in any page ---- */
window.PROJECTS = PROJECTS;


/* ---- NAV ACTIVE STATE ---- */
(function initArtistNavigation() {
  const page = location.pathname.split('/').pop() || 'index.html';
  const categoryLinks = [...document.querySelectorAll('[data-project-filter]')];
  const cards = [...document.querySelectorAll('.grid-item')];
  const setFilter = (filter, animate = false) => {
    categoryLinks.forEach(link => {
      if (link.dataset.projectFilter === filter) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    cards.forEach((card, index) => {
      const visible = filter === 'all' || card.dataset.filter === filter;
      card.classList.toggle('hidden', !visible);
      if (visible && animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        card.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 420, delay: index * 20, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      }
    });
  };
  if (cards.length) {
    const readFilter = () => {
      const filter = new URLSearchParams(location.search).get('filter') || 'all';
      setFilter(categoryLinks.some(link => link.dataset.projectFilter === filter) ? filter : 'all');
    };
    readFilter();
    categoryLinks.forEach(link => link.addEventListener('click', event => {
      if (link.dataset.projectFilter === 'documentary' || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.pushState({}, '', link.href);
      setFilter(link.dataset.projectFilter, true);
    }));
    addEventListener('popstate', readFilter);
  } else if (page === 'project.html') {
    const project = PROJECTS.find(p => p.id === new URLSearchParams(location.search).get('id'));
    if (project) setFilter(project.filter);
  }
  if (page === 'about.html' || page === 'contact.html') {
    document.querySelector('.info-link')?.setAttribute('aria-current', 'page');
  }
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.artist-nav a:not([target])').forEach(link => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reducedMotion.matches) return;
      const destination = new URL(link.href);
      if (destination.href === location.href) return;
      event.preventDefault();
      document.body.classList.add('nav-departing');
      setTimeout(() => location.assign(destination.href), 200);
    });
  });
  addEventListener('pageshow', () => document.body.classList.remove('nav-departing'));
})();

/* ---- SCROLL REVEAL ---- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el, i) => {
    el.style.transitionDelay = (i * 0.06) + 's';
    io.observe(el);
  });
}
initReveal();

// Keep the copyright year current on every page.
document.querySelectorAll('[data-copyright-year]').forEach(element => {
  element.textContent = String(new Date().getFullYear());
});

// Roll the large Info text into view, word by word, without duplicating accessible text.
(() => {
  const blocks = document.querySelectorAll('.info-intro h1, .info-intro > p');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('text-rolled');
      observer.unobserve(entry.target);
    });
  }, { threshold: .15 });
  blocks.forEach(block => {
    let index = 0;
    [...block.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).forEach(node => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(word => {
        if (!word.trim()) { fragment.append(document.createTextNode(word)); return; }
        const window = document.createElement('span');
        window.className = 'text-roll-word';
        const inner = document.createElement('span');
        inner.textContent = word;
        inner.style.setProperty('--word-delay', `${Math.min(index++ * 28, 500)}ms`);
        window.append(inner);
        fragment.append(window);
      });
      node.replaceWith(fragment);
    });
    observer.observe(block);
  });
})();
