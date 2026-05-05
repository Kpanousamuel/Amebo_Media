// Amebo Media Hub - Firebase App

// DOM Elements
const feedGrid = document.getElementById('feedGrid');
const filterButtons = document.querySelectorAll('.category-filter');
const submissionModal = document.getElementById('submissionModal');
const adminLoginModal = document.getElementById('adminLoginModal');
const submissionForm = document.getElementById('submissionForm');
const adminLoginForm = document.getElementById('adminLoginForm');
const openSubmitBtn = document.getElementById('openSubmitBtn');
const homeSubmitBtn = document.getElementById('homeSubmitBtn');
const adminBtn = document.getElementById('adminBtn');
const logoutBtn = document.getElementById('logoutBtn');
const modalClose = document.getElementById('modalClose');
const loginModalClose = document.getElementById('loginModalClose');
const userStatus = document.getElementById('userStatus');
const postImage = document.getElementById('postImage');
const uploadStatus = document.getElementById('uploadStatus');
const submitBtn = document.getElementById('submitBtn');
const loginBtn = document.getElementById('loginBtn');
const loginError = document.getElementById('loginError');

// Global state
let currentUser = null;
let currentFilter = 'All';
let allPosts = [];
let isAdmin = false;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initEventListeners();
  observeRevealSections();
  loadFeed();
  updateDashboardStats();
  auth.onAuthStateChanged(handleAuthStateChanged);
});

// Event Listeners
function initEventListeners() {
  openSubmitBtn.addEventListener('click', () => submissionModal.classList.remove('hidden'));
  homeSubmitBtn.addEventListener('click', () => submissionModal.classList.remove('hidden'));
  adminBtn.addEventListener('click', () => adminLoginModal.classList.remove('hidden'));
  logoutBtn.addEventListener('click', handleLogout);
  modalClose.addEventListener('click', () => submissionModal.classList.add('hidden'));
  loginModalClose.addEventListener('click', () => adminLoginModal.classList.add('hidden'));

  submissionModal.addEventListener('click', (e) => {
    if (e.target === submissionModal) submissionModal.classList.add('hidden');
  });

  adminLoginModal.addEventListener('click', (e) => {
    if (e.target === adminLoginModal) adminLoginModal.classList.add('hidden');
  });

  submissionForm.addEventListener('submit', handleSubmitPost);
  adminLoginForm.addEventListener('submit', handleAdminLogin);

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      currentFilter = button.dataset.category;
      updateActiveFilter();
      displayFeed();
    });
  });

  postImage.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        uploadStatus.textContent = 'Image too large (max 5MB)';
        uploadStatus.classList.add('text-red-400');
        postImage.value = '';
      } else {
        uploadStatus.textContent = `Selected: ${file.name}`;
        uploadStatus.classList.remove('text-red-400');
      }
    }
  });
}

// Auth Handlers
function handleAuthStateChanged(user) {
  currentUser = user;
  if (user) {
    isAdmin = true;
    userStatus.classList.remove('hidden');
    adminBtn.classList.add('hidden');
    logoutBtn.classList.remove('hidden');
    console.log('Admin logged in:', user.email);
  } else {
    isAdmin = false;
    userStatus.classList.add('hidden');
    adminBtn.classList.remove('hidden');
    logoutBtn.classList.add('hidden');
  }
}

function handleAdminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('adminEmail').value;
  const password = document.getElementById('adminPassword').value;

  loginBtn.disabled = true;
  loginBtn.innerHTML = '<span class="loading-spinner inline-block mr-2"></span>Logging in...';

  auth
    .signInWithEmailAndPassword(email, password)
    .then(() => {
      adminLoginModal.classList.add('hidden');
      adminLoginForm.reset();
      loginError.classList.add('hidden');
      loginBtn.disabled = false;
      loginBtn.textContent = 'Login to Admin';
      alert('Admin login successful!');
    })
    .catch((error) => {
      loginError.classList.remove('hidden');
      loginError.textContent = error.message;
      loginBtn.disabled = false;
      loginBtn.textContent = 'Login to Admin';
    });
}

function handleLogout() {
  auth.signOut().then(() => {
    alert('Logged out successfully');
  });
}

// Submit Post
function handleSubmitPost(e) {
  e.preventDefault();

  const title = document.getElementById('postTitle').value.trim();
  const category = document.getElementById('postCategory').value;
  const description = document.getElementById('postDescription').value.trim();
  const file = postImage.files[0];

  if (!file) {
    uploadStatus.textContent = 'Please select an image';
    uploadStatus.classList.add('text-red-400');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="loading-spinner inline-block mr-2"></span>Uploading...';
  uploadStatus.textContent = 'Uploading image...';
  uploadStatus.classList.remove('text-red-400');

  // Upload image to Firebase Storage
  const storageRef = firebase.storage().ref(`posts/${Date.now()}_${file.name}`);
  storageRef
    .put(file)
    .then((snapshot) => {
      uploadStatus.textContent = 'Saving to database...';
      return snapshot.ref.getDownloadURL();
    })
    .then((downloadURL) => {
      // Save post to Firestore
      return db.collection('posts').add({
        title,
        category,
        description,
        imageUrl: downloadURL,
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        approved: false,
        likes: 0,
        createdAt: new Date().toISOString()
      });
    })
    .then(() => {
      uploadStatus.textContent = 'Post submitted successfully!';
      uploadStatus.classList.remove('text-red-400');
      submissionForm.reset();
      postImage.value = '';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Post';

      setTimeout(() => {
        submissionModal.classList.add('hidden');
        uploadStatus.textContent = '';
        updateDashboardStats();
      }, 1500);
    })
    .catch((error) => {
      console.error('Error submitting post:', error);
      uploadStatus.textContent = `Error: ${error.message}`;
      uploadStatus.classList.add('text-red-400');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Post';
    });
}

// Load Feed with Real-time Listener
function loadFeed() {
  // Fetch approved posts only
  db.collection('posts')
    .where('approved', '==', true)
    .orderBy('timestamp', 'desc')
    .limit(50)
    .onSnapshot(
      (snapshot) => {
        allPosts = [];
        snapshot.forEach((doc) => {
          allPosts.push({
            id: doc.id,
            ...doc.data()
          });
        });
        displayFeed();
      },
      (error) => {
        console.error('Error loading feed:', error);
        feedGrid.innerHTML = `<div class="col-span-full text-center text-red-400">Error loading posts: ${error.message}</div>`;
      }
    );
}

// Display Feed with Filter
function displayFeed() {
  let filtered = allPosts;

  if (currentFilter !== 'All') {
    filtered = allPosts.filter((post) => post.category === currentFilter);
  }

  if (filtered.length === 0) {
    feedGrid.innerHTML = `<div class="col-span-full text-center text-slate-400 py-12">No posts yet. Check back soon!</div>`;
    return;
  }

  feedGrid.innerHTML = filtered.map((post) => createPostCard(post)).join('');

  // Add like event listeners
  document.querySelectorAll('.like-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const postId = btn.dataset.postId;
      handleLike(postId, btn);
    });
  });
}

// Create Post Card
function createPostCard(post) {
  const timestamp = post.timestamp
    ? new Date(post.timestamp.toDate()).toLocaleDateString()
    : 'Recently';

  return `
    <article class="interactive-card group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/85 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30">
      <div class="relative overflow-hidden h-56">
        <img src="${post.imageUrl}" alt="${post.title}" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span class="absolute left-4 top-4 rounded-full bg-violet-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">${post.category}</span>
      </div>
      <div class="p-5">
        <h3 class="text-lg font-semibold text-white line-clamp-2">${post.title}</h3>
        <p class="mt-3 text-sm leading-6 text-slate-300 line-clamp-2">${post.description}</p>
        <div class="mt-4 flex items-center justify-between text-slate-400">
          <div class="flex items-center gap-4 text-sm">
            <button class="like-btn transition hover:text-violet-300 cursor-pointer" data-post-id="${post.id}">
              <i class="fas fa-heart"></i> <span class="like-count">${post.likes || 0}</span>
            </button>
            <span><i class="fas fa-calendar text-xs"></i> ${timestamp}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

// Like Post
function handleLike(postId, button) {
  if (!currentUser) {
    alert('Please enable JavaScript or refresh the page to like posts');
    return;
  }

  const postRef = db.collection('posts').doc(postId);
  postRef.update({
    likes: firebase.firestore.FieldValue.increment(1)
  });

  // Animate button
  button.style.transform = 'scale(1.2)';
  setTimeout(() => {
    button.style.transform = 'scale(1)';
  }, 200);
}

// Update Active Filter
function updateActiveFilter() {
  filterButtons.forEach((btn) => {
    if (btn.dataset.category === currentFilter) {
      btn.classList.add('border-violet-400', 'text-violet-300');
      btn.classList.remove('border-slate-700', 'text-slate-200');
    } else {
      btn.classList.remove('border-violet-400', 'text-violet-300');
      btn.classList.add('border-slate-700', 'text-slate-200');
    }
  });
}

// Update Dashboard Stats
function updateDashboardStats() {
  // Total submissions
  db.collection('posts')
    .get()
    .then((snapshot) => {
      document.getElementById('totalSubmissions').textContent = snapshot.size;
    });

  // Live posts count
  db.collection('posts')
    .where('approved', '==', true)
    .get()
    .then((snapshot) => {
      document.getElementById('liveCount').textContent = `${snapshot.size} Live`;
    });

  // Pending approvals
  db.collection('posts')
    .where('approved', '==', false)
    .get()
    .then((snapshot) => {
      document.getElementById('pendingApprovals').textContent = snapshot.size;
    });
}

// Scroll Reveal Observer
function observeRevealSections() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

// Initialize with default filter
updateActiveFilter();
