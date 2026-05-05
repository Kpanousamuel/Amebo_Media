// Dummy post data for the Amebo Media Hub UI
const posts = [
  {
    id: 1,
    category: 'News',
    title: 'Local elections spark debate over new campus housing',
    description: 'A heated town hall meeting reveals student concerns about pricing and safety.',
    image: 'https://images.pexels.com/photos/1181395/pexels-photo-1181395.jpeg?auto=compress&cs=tinysrgb&w=800',
    likes: 328,
    comments: 58,
    shares: 41
  },
  {
    id: 2,
    category: 'Entertainment',
    title: 'New celebrity movie drops with viral dance challenge',
    description: 'Fans are already recreating the signature move across TikTok feeds.',
    image: 'https://images.pexels.com/photos/1443416/pexels-photo-1443416.jpeg?auto=compress&cs=tinysrgb&w=800',
    likes: 512,
    comments: 120,
    shares: 87
  },
  {
    id: 3,
    category: 'Campus Gist',
    title: 'Mystery study group spotted at midnight in library',
    description: 'Rumors say it’s a secret exam booster squad with free notes.',
    image: 'https://images.pexels.com/photos/356043/pexels-photo-356043.jpeg?auto=compress&cs=tinysrgb&w=800',
    likes: 289,
    comments: 34,
    shares: 18
  },
  {
    id: 4,
    category: 'Relationship',
    title: 'Couple goes viral after proposing on graduation stage',
    description: 'The romantic moment has captured hearts across the campus community.',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    likes: 640,
    comments: 174,
    shares: 203
  },
  {
    id: 5,
    category: 'News',
    title: 'Power outage hits popular food court area',
    description: 'Vendors scramble to serve customers while the generator backup kicks in.',
    image: 'https://images.pexels.com/photos/11695634/pexels-photo-11695634.jpeg?auto=compress&cs=tinysrgb&w=800',
    likes: 215,
    comments: 27,
    shares: 32
  }
];

const pendingPosts = [
  {
    id: 101,
    title: 'Student group launches late-night study snacks delivery',
    description: 'A pop-up food delivery service is opening at 11 PM with free welcome discounts.',
    category: 'Campus Gist'
  },
  {
    id: 102,
    title: 'Exclusive interview teaser with a rising music star',
    description: 'Fans are already sharing theories about the secret music drop.',
    category: 'Entertainment'
  },
  {
    id: 103,
    title: 'Campus safety walk starts this weekend',
    description: 'Organizers invite all students to join a peaceful security initiative.',
    category: 'News'
  }
];

const trendingGrid = document.getElementById('trendingGrid');
const entertainmentGrid = document.getElementById('entertainmentGrid');
const newsGrid = document.getElementById('newsGrid');
const feedGrid = document.getElementById('feedGrid');
const pendingList = document.getElementById('pendingList');
const filterButtons = document.querySelectorAll('.filter-btn');
const categoryButtons = document.querySelectorAll('.category-btn');
const modalOverlay = document.getElementById('modalOverlay');
const openSubmitBtn = document.getElementById('openSubmitBtn');
const openSubmitBtn2 = document.getElementById('openSubmitBtn2');
const modalClose = document.getElementById('modalClose');
const submissionForm = document.getElementById('submissionForm');
const businessForm = document.getElementById('businessForm');

function createCard(post) {
  return `
    <article class="interactive-card group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/85 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30">
      <div class="relative overflow-hidden">
        <img src="${post.image}" alt="${post.title}" class="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
        <span class="absolute left-4 top-4 rounded-full bg-violet-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">${post.category}</span>
      </div>
      <div class="p-5">
        <h3 class="text-xl font-semibold text-white">${post.title}</h3>
        <p class="mt-3 text-sm leading-6 text-slate-300">${post.description}</p>
        <div class="mt-5 flex items-center justify-between text-slate-400">
          <div class="flex items-center gap-4 text-sm">
            <span><i class="fas fa-heart"></i> ${post.likes}</span>
            <span><i class="fas fa-comment"></i> ${post.comments}</span>
            <span><i class="fas fa-share"></i> ${post.shares}</span>
          </div>
          <button class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-200 transition hover:border-violet-400 hover:text-violet-300">View</button>
        </div>
      </div>
    </article>
  `;
}

function renderSectionData() {
  trendingGrid.innerHTML = '';
  entertainmentGrid.innerHTML = '';
  newsGrid.innerHTML = '';
  feedGrid.innerHTML = '';

  const trendingPosts = posts.slice(0, 4);
  const entertainmentPosts = posts.filter(post => post.category === 'Entertainment');
  const newsPosts = posts.filter(post => post.category === 'News');

  trendingGrid.innerHTML = trendingPosts.map(createCard).join('');
  entertainmentGrid.innerHTML = entertainmentPosts.map(createCard).join('');
  newsGrid.innerHTML = newsPosts.map(createCard).join('');
  feedGrid.innerHTML = posts.map(post => createCard(post)).join('');
}

function renderPending() {
  pendingList.innerHTML = pendingPosts
    .map(
      item => `
        <div class="interactive-card rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg shadow-black/20">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-xs uppercase tracking-[0.3em] text-violet-300">${item.category}</p>
              <h4 class="mt-2 text-lg font-semibold text-white">${item.title}</h4>
              <p class="mt-2 text-sm text-slate-400">${item.description}</p>
            </div>
            <div class="flex shrink-0 flex-col gap-2">
              <button class="approve-btn rounded-full bg-emerald-500/15 px-4 py-2 text-sm text-emerald-200 transition hover:bg-emerald-500/25">Approve</button>
              <button class="reject-btn rounded-full bg-red-500/10 px-4 py-2 text-sm text-red-200 transition hover:bg-red-500/20">Reject</button>
            </div>
          </div>
        </div>
      `
    )
    .join('');
}

function setActiveFilter(buttons, targetCategory) {
  buttons.forEach(button => {
    button.classList.toggle('border-violet-400', button.dataset.category === targetCategory || button.dataset.filter === targetCategory);
  });
}

function filterPosts(category) {
  const filtered = category === 'All' ? posts : posts.filter(post => post.category === category);
  feedGrid.innerHTML = filtered.map(createCard).join('');
}

function openModal() {
  modalOverlay.classList.remove('hidden');
}

function closeModal() {
  modalOverlay.classList.add('hidden');
}

function initEvents() {
  openSubmitBtn.addEventListener('click', openModal);
  openSubmitBtn2.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', event => {
    if (event.target === modalOverlay) closeModal();
  });

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      const label = filter === 'all' ? 'All' : filter;
      setActiveFilter(filterButtons, filter);
      filterPosts(label);
    });
  });

  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.category;
      setActiveFilter(categoryButtons, category);
      filterPosts(category);
    });
  });

  submissionForm.addEventListener('submit', event => {
    event.preventDefault();
    const title = document.getElementById('postTitle').value.trim();
    const category = document.getElementById('postCategory').value;
    const description = document.getElementById('postDescription').value.trim();
    const image = document.getElementById('postImage').value.trim() || 'https://images.pexels.com/photos/3182749/pexels-photo-3182749.jpeg?auto=compress&cs=tinysrgb&w=800';
    const anonymous = document.getElementById('postAnonymous').checked;

    const newPost = {
      id: Date.now(),
      title: title || 'Untitled gist',
      category,
      description,
      image,
      likes: 0,
      comments: 0,
      shares: 0,
      anonymous
    };

    posts.unshift(newPost);
    renderSectionData();
    filterPosts('All');
    closeModal();
    submissionForm.reset();
    alert('Your gist has been added to the mock feed!');
  });

  businessForm.addEventListener('submit', event => {
    event.preventDefault();
    alert('Thanks! Your request has been received in this demo layout.');
    businessForm.reset();
  });
}

function observeRevealSections() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach(el => observer.observe(el));
}

// Test posts function for debugging
function addTestPost() {
  const testPost = {
    id: Date.now(),
    category: 'Campus Gist',
    title: '🧪 TEST POST - ' + new Date().toLocaleTimeString(),
    description: 'This is a test post added at ' + new Date().toLocaleString() + '. Click to remove this if needed.',
    image: 'https://images.pexels.com/photos/356043/pexels-photo-356043.jpeg?auto=compress&cs=tinysrgb&w=800',
    likes: Math.floor(Math.random() * 500),
    comments: Math.floor(Math.random() * 50),
    shares: Math.floor(Math.random() * 20)
  };

  posts.unshift(testPost);
  renderSectionData();
  filterPosts('All');
  alert('✅ Test post added! Check the feed below.');
}

function init() {
  renderSectionData();
  renderPending();
  initEvents();
  setActiveFilter(filterButtons, 'all');
  setActiveFilter(categoryButtons, 'All');
  filterPosts('All');
  observeRevealSections();
}

init();
