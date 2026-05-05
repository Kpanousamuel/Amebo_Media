// Admin Dashboard - Firebase App

// DOM Elements
const logoutBtn = document.getElementById('logoutBtn');
const adminEmail = document.getElementById('adminEmail');
const refreshBtn = document.getElementById('refreshBtn');
const pendingGrid = document.getElementById('pendingGrid');
const approvedGrid = document.getElementById('approvedGrid');
const totalCount = document.getElementById('totalCount');
const approvedCount = document.getElementById('approvedCount');
const pendingCount = document.getElementById('pendingCount');
const rejectedCount = document.getElementById('rejectedCount');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  auth.onAuthStateChanged((user) => {
    if (!user) {
      alert('Not authenticated. Redirecting to login...');
      window.location.href = 'firebase-index.html';
    } else {
      adminEmail.textContent = user.email;
      loadDashboardData();
    }
  });

  logoutBtn.addEventListener('click', handleLogout);
  refreshBtn.addEventListener('click', loadDashboardData);
});

// Logout
function handleLogout() {
  auth.signOut().then(() => {
    alert('Logged out. Redirecting...');
    window.location.href = 'firebase-index.html';
  });
}

// Load Dashboard Data
function loadDashboardData() {
  loadStats();
  loadPendingPosts();
  loadApprovedPosts();
}

// Load Statistics
function loadStats() {
  // Total posts
  db.collection('posts')
    .get()
    .then((snapshot) => {
      totalCount.textContent = snapshot.size;
    });

  // Approved posts
  db.collection('posts')
    .where('approved', '==', true)
    .get()
    .then((snapshot) => {
      approvedCount.textContent = snapshot.size;
    });

  // Pending posts
  db.collection('posts')
    .where('approved', '==', false)
    .get()
    .then((snapshot) => {
      pendingCount.textContent = snapshot.size;
    });
}

// Load Pending Posts
function loadPendingPosts() {
  db.collection('posts')
    .where('approved', '==', false)
    .orderBy('timestamp', 'desc')
    .onSnapshot(
      (snapshot) => {
        if (snapshot.empty) {
          pendingGrid.innerHTML = '<div class="col-span-full text-center text-slate-400 py-8">No pending posts!</div>';
          return;
        }

        pendingGrid.innerHTML = snapshot.docs
          .map((doc) => createPendingCard(doc.id, doc.data()))
          .join('');

        // Attach event listeners
        document.querySelectorAll('.approve-btn').forEach((btn) => {
          btn.addEventListener('click', () => approvePost(btn.dataset.postId));
        });

        document.querySelectorAll('.reject-btn').forEach((btn) => {
          btn.addEventListener('click', () => rejectPost(btn.dataset.postId));
        });
      },
      (error) => {
        console.error('Error loading pending posts:', error);
        pendingGrid.innerHTML = `<div class="text-red-400">Error: ${error.message}</div>`;
      }
    );
}

// Load Approved Posts
function loadApprovedPosts() {
  db.collection('posts')
    .where('approved', '==', true)
    .orderBy('timestamp', 'desc')
    .limit(10)
    .onSnapshot(
      (snapshot) => {
        if (snapshot.empty) {
          approvedGrid.innerHTML = '<div class="col-span-full text-center text-slate-400 py-8">No approved posts yet.</div>';
          return;
        }

        approvedGrid.innerHTML = snapshot.docs
          .map((doc) => createApprovedCard(doc.id, doc.data()))
          .join('');

        // Attach delete listeners
        document.querySelectorAll('.delete-btn').forEach((btn) => {
          btn.addEventListener('click', () => deletePost(btn.dataset.postId));
        });
      },
      (error) => {
        console.error('Error loading approved posts:', error);
        approvedGrid.innerHTML = `<div class="text-red-400">Error: ${error.message}</div>`;
      }
    );
}

// Create Pending Card
function createPendingCard(postId, data) {
  const timestamp = data.timestamp ? new Date(data.timestamp.toDate()).toLocaleDateString() : 'Unknown';

  return `
    <div class="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-lg shadow-black/20">
      <div class="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
        <div class="overflow-hidden rounded-2xl h-40 md:h-auto">
          <img src="${data.imageUrl}" alt="${data.title}" class="w-full h-full object-cover" />
        </div>
        <div>
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="inline-block rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-200 mb-3">${data.category}</span>
              <h3 class="text-lg font-semibold text-white">${data.title}</h3>
              <p class="mt-2 text-sm text-slate-400">${data.description.substring(0, 150)}...</p>
              <p class="mt-3 text-xs text-slate-500"><i class="fas fa-clock mr-2"></i>${timestamp}</p>
            </div>
          </div>
          <div class="mt-4 flex flex-wrap gap-3">
            <button class="approve-btn btn-glow rounded-full bg-emerald-500/20 px-5 py-2 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/30" data-post-id="${postId}">
              <i class="fas fa-check mr-2"></i>Approve
            </button>
            <button class="reject-btn btn-glow rounded-full bg-red-500/20 px-5 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/30" data-post-id="${postId}">
              <i class="fas fa-trash mr-2"></i>Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Create Approved Card
function createApprovedCard(postId, data) {
  const timestamp = data.timestamp ? new Date(data.timestamp.toDate()).toLocaleDateString() : 'Unknown';

  return `
    <div class="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-lg shadow-black/20">
      <div class="overflow-hidden rounded-2xl mb-4 h-40">
        <img src="${data.imageUrl}" alt="${data.title}" class="w-full h-full object-cover" />
      </div>
      <div class="space-y-3">
        <span class="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">${data.category}</span>
        <h3 class="text-lg font-semibold text-white line-clamp-2">${data.title}</h3>
        <p class="text-sm text-slate-400 line-clamp-2">${data.description}</p>
        <div class="flex items-center justify-between pt-3 border-t border-white/5">
          <span class="text-xs text-slate-500"><i class="fas fa-heart mr-2 text-violet-400"></i>${data.likes || 0}</span>
          <button class="delete-btn btn-glow text-xs text-red-400 transition hover:text-red-300" data-post-id="${postId}">
            <i class="fas fa-trash mr-1"></i>Remove
          </button>
        </div>
      </div>
    </div>
  `;
}

// Approve Post
function approvePost(postId) {
  if (!confirm('Approve this post?')) return;

  const btn = event.target.closest('.approve-btn');
  btn.disabled = true;
  btn.innerHTML = '<span class="loading-spinner inline-block mr-2"></span>Approving...';

  db.collection('posts')
    .doc(postId)
    .update({ approved: true })
    .then(() => {
      alert('Post approved!');
      loadDashboardData();
    })
    .catch((error) => {
      alert('Error: ' + error.message);
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-check mr-2"></i>Approve';
    });
}

// Reject Post
function rejectPost(postId) {
  if (!confirm('Delete this post? This cannot be undone.')) return;

  deletePost(postId);
}

// Delete Post
function deletePost(postId) {
  const btn = event.target.closest('.delete-btn, .reject-btn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span class="loading-spinner inline-block mr-2"></span>';
  }

  // Get the post to delete its image
  db.collection('posts')
    .doc(postId)
    .get()
    .then((doc) => {
      if (doc.exists) {
        const imageUrl = doc.data().imageUrl;
        // Delete image from Storage
        if (imageUrl) {
          const imageRef = firebase.storage().refFromURL(imageUrl);
          imageRef.delete().catch((err) => console.log('Image already deleted:', err.message));
        }
      }
      // Delete post from Firestore
      return db.collection('posts').doc(postId).delete();
    })
    .then(() => {
      alert('Post deleted successfully!');
      loadDashboardData();
    })
    .catch((error) => {
      alert('Error: ' + error.message);
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = btn.classList.contains('delete-btn') ? '<i class="fas fa-trash mr-1"></i>Remove' : '<i class="fas fa-trash mr-2"></i>Reject';
      }
    });
}
