# Amebo Media Hub - Firebase Version Quick Reference

## 📁 Files Overview

### Main Application Files
| File | Purpose |
|------|---------|
| `firebase-index.html` | Main public website (live feed, submissions, ads) |
| `firebase-config.js` | Firebase SDK setup (⚠️ needs your credentials) |
| `firebase-app.js` | Core app logic (feed, submissions, likes, filtering) |

### Admin Panel Files
| File | Purpose |
|------|---------|
| `admin-dashboard.html` | Admin approval interface |
| `admin-app.js` | Admin logic (approve/reject, stats) |

### Documentation
| File | Purpose |
|------|---------|
| `FIREBASE_SETUP.md` | Complete setup guide |
| `README.md` | This file |

### Original Static Version (Still Available)
| File | Purpose |
|------|---------|
| `index.html` | Original static demo |
| `script.js` | Original demo logic |

## 🚀 Quick Start

### Step 1: Set Up Firebase
1. Create a Firebase project at https://console.firebase.google.com
2. Get your config by copying the snippet from Firebase Console
3. Paste it into `firebase-config.js` (replace placeholders)

### Step 2: Enable Services
- ✅ Firestore Database (Production mode)
- ✅ Storage (Cloud Storage)
- ✅ Authentication (Email/Password)

### Step 3: Create Admin User
1. Go to Firebase Console → Authentication → Users
2. Add new user:
   - Email: `admin@amebo.com`
   - Password: Your choice

### Step 4: Set Security Rules
Copy the Firestore & Storage rules from `FIREBASE_SETUP.md`

### Step 5: Run the App
1. Open `firebase-index.html` in your browser
2. Test submission form
3. Login as admin to approve posts
4. View live feed

## 🎯 Key Features

### For Users (firebase-index.html)
```
Home          → Hero, stats, call to action
Feed          → Live approved posts with filter & like
Submit        → Form to upload post & image
Advertise     → Pricing cards with WhatsApp CTA
```

### For Admins (admin-dashboard.html)
```
Pending       → Posts awaiting approval
Approved      → Live published posts
Stats         → Total, approved, pending count
Actions       → Approve, reject, or delete posts
```

## 💾 Database Structure

### `posts` Collection
```json
{
  "title": "Campus Election Drama",
  "category": "Campus Gist",
  "description": "A heated debate erupts...",
  "imageUrl": "https://storage.googleapis.com/...",
  "timestamp": "2026-05-05T10:30:00Z",
  "approved": false,
  "likes": 0
}
```

## 🔐 Authentication Flow

### User Submission
```
User Form → Image Upload (Storage) → Post Created (Firestore, approved=false)
           ↓
        Awaits Admin Review
```

### Admin Approval
```
Admin Login → View Pending → Click Approve → Update approved=true
           ↓
      Post appears in Live Feed
```

### Like System
```
User clicks Heart → Increment likes field → Real-time UI update
```

## 📱 Usage Examples

### Submit a Post (User)
1. Navigate to `firebase-index.html`
2. Click "Submit Your Gist"
3. Fill form with:
   - Title: "My Campus Story"
   - Category: "Campus Gist"
   - Description: "Here's what happened..."
   - Image: Select JPG/PNG (< 5MB)
4. Click "Submit Post"
5. Image uploads → Post saved with `approved: false`

### Approve Posts (Admin)
1. Navigate to `admin-dashboard.html`
2. Login with admin email/password
3. See "Pending Review" section
4. Click "Approve" to make post live
5. Post appears in feed immediately

### Like a Post (User)
1. View post in live feed
2. Click heart icon
3. Like count increments in real-time

### Filter Posts
1. In feed, see category buttons: All, News, Entertainment, Campus
2. Click filter button
3. Feed updates to show only selected category

## 🔌 Firebase SDK Integration

```html
<!-- Loaded in firebase-index.html & admin-dashboard.html -->
<script src="https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js"></script>
```

## ⚙️ Configuration Checklist

- [ ] Firebase project created
- [ ] `firebase-config.js` updated with your credentials
- [ ] Firestore enabled (Production mode)
- [ ] Storage enabled
- [ ] Authentication (Email/Password) enabled
- [ ] Admin user created (admin@amebo.com)
- [ ] Firestore Security Rules set
- [ ] Storage Security Rules set
- [ ] Browser tested with live data

## 🎨 Dark UI Features

- ✅ Gradient background (purple/black)
- ✅ Glass-morphism cards
- ✅ Smooth animations & transitions
- ✅ Responsive mobile-first design
- ✅ Icon support (FontAwesome)
- ✅ Loading spinners

## 📊 Real-Time Updates

All data syncs automatically:
- New post submissions appear instantly
- Approvals reflect in live feed immediately
- Like counts update in real-time
- Stats refresh without page reload

## ❌ Common Mistakes

1. **Not updating firebase-config.js** → "Firebase not initialized" error
2. **Forgetting to enable Firestore** → Database errors
3. **Wrong Security Rules** → "Permission denied" errors
4. **Not creating admin user** → Admin login fails
5. **Image > 5MB** → Upload fails

## 🆘 Debugging

### Check Browser Console
```javascript
// In DevTools Console:
firebase     // Should show Firebase object
db          // Should show Firestore reference
auth        // Should show Auth reference
```

### Check Firestore
```javascript
// View all posts:
db.collection('posts').get().then(snapshot => {
  snapshot.docs.forEach(doc => console.log(doc.data()));
});

// View approved only:
db.collection('posts').where('approved', '==', true).get()
  .then(snapshot => console.log(snapshot.docs));
```

## 📞 Support Resources

- Firebase Docs: https://firebase.google.com/docs
- Firestore Guide: https://firebase.google.com/docs/firestore
- Storage Guide: https://firebase.google.com/docs/storage
- Auth Guide: https://firebase.google.com/docs/auth
- Security Rules: https://firebase.google.com/docs/rules

---

**Ready to deploy? Check `FIREBASE_SETUP.md` for complete instructions!**
