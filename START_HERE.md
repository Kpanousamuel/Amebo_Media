# 🚀 Amebo Media Hub - Full Stack Firebase Edition

Your project has been successfully upgraded to a full-stack Firebase application!

## 📦 What You Got

### Firebase Version (Ready to Deploy)
- ✅ `firebase-index.html` - Main public website (live feed, submissions, ads)
- ✅ `firebase-app.js` - Core app logic (feed, submissions, likes, real-time updates)
- ✅ `firebase-config.js` - Firebase SDK setup (YOUR CONFIG GOES HERE)
- ✅ `admin-dashboard.html` - Admin panel for post approval
- ✅ `admin-app.js` - Admin authentication & moderation logic

### Documentation & Setup
- 📖 `README.md` - Quick start guide
- 📖 `FIREBASE_SETUP.md` - Complete step-by-step setup instructions
- 🔒 `FIRESTORE_RULES.txt` - Copy-paste security rules for Firestore
- 🔒 `STORAGE_RULES.txt` - Copy-paste security rules for Storage

### Original Static Version (Archive)
- `index.html` - Original static demo (still works)
- `script.js` - Original demo JavaScript

## 🎯 Next Steps (5 minutes to live!)

### 1. Create Firebase Project
Go to https://console.firebase.google.com and:
1. Click "Create a new project"
2. Name it "Amebo Media" 
3. Enable Firestore, Storage, Authentication
4. Get your Firebase config from Project Settings

### 2. Update Configuration
1. Open `firebase-config.js`
2. Replace the placeholder values with your Firebase config:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Create Admin User
In Firebase Console → Authentication → Users:
1. Click "Add User"
2. Email: `admin@amebo.com`
3. Password: Your choice (make it strong!)
4. Click "Create User"

### 4. Set Security Rules
In Firebase Console:

**For Firestore** → Copy `FIRESTORE_RULES.txt` content into Rules tab

**For Storage** → Copy `STORAGE_RULES.txt` content into Rules tab

### 5. Test It!
1. Open `firebase-index.html` in your browser
2. Test submit: Click "Submit Your Gist" → Fill form → Upload image
3. Check Firestore: Post should appear with `approved: false`
4. Test admin: Click "Admin Login" → Use admin@amebo.com credentials
5. Admin dashboard: Should show pending post → Click "Approve"
6. Back to main feed: Approved post should appear live!

## ✨ Key Features

### For Users
- ✅ Real-time live feed (approved posts only)
- ✅ Submit posts with image upload
- ✅ Filter posts by category
- ✅ Like posts (real-time counter)
- ✅ Dark theme UI with animations
- ✅ Responsive mobile design

### For Admins
- ✅ Email/password authentication
- ✅ Dashboard showing pending posts
- ✅ One-click approve/reject
- ✅ Delete approved posts
- ✅ View live statistics
- ✅ Real-time updates

### Technical
- ✅ Firebase Firestore for database
- ✅ Firebase Storage for images
- ✅ Firebase Auth for admin access
- ✅ Real-time listeners (no polling)
- ✅ Security rules for data protection
- ✅ Smooth animations & transitions

## 📊 Database Structure

Posts Collection:
```json
{
  "title": "string",
  "category": "News|Entertainment|Campus Gist|Relationship",
  "description": "string",
  "imageUrl": "URL from Storage",
  "timestamp": "server timestamp",
  "approved": false,
  "likes": 0
}
```

## 🔐 Security Highlights

- Only admins can approve/delete posts
- Anyone can submit posts & like them
- Approved posts visible to all
- Image uploads limited to 5MB
- Only JPG, PNG, WebP formats
- Storage rules enforce file validation

## 🎨 UI/UX Features

- Dark theme with purple/orange accents
- Smooth hover effects & transitions
- Loading spinners during operations
- Real-time feed updates
- Responsive grid layouts
- Glass-morphism cards
- Animated section reveals

## 📱 File Sizes

- HTML files: ~15KB each
- JS files: ~8-12KB each
- No build step needed!
- Works in any modern browser

## 🚀 Deployment Options

### Option 1: Firebase Hosting (Recommended)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Option 2: GitHub Pages / Netlify / Vercel
Simply push your files and done!

### Option 3: Any Static Host
Upload the 5 files and it works!

## 📞 Support

If you get stuck:
1. Check browser console for errors (F12)
2. Verify Firebase config is correct
3. Check that Firestore/Storage/Auth are enabled
4. Read `FIREBASE_SETUP.md` for detailed walkthrough
5. Test with simple rules first, then add security

## 🎓 Learning Resources

- Firebase Docs: https://firebase.google.com/docs
- Firestore: https://firebase.google.com/docs/firestore
- Storage: https://firebase.google.com/docs/storage
- Auth: https://firebase.google.com/docs/auth
- Security Rules: https://firebase.google.com/docs/rules

## ✅ Checklist Before Going Live

- [ ] Firebase project created
- [ ] `firebase-config.js` updated with real credentials
- [ ] Firestore enabled (production mode)
- [ ] Firestore rules set
- [ ] Storage enabled
- [ ] Storage rules set
- [ ] Auth enabled (Email/Password)
- [ ] Admin user created
- [ ] Local testing passed
- [ ] Deployed to hosting

## 🎉 You're All Set!

Your Amebo Media Hub Firebase app is ready to rumble! 

**Start with:** `firebase-index.html`
**Admin panel:** `admin-dashboard.html` (after login)
**Setup help:** `FIREBASE_SETUP.md`

Need to adjust something? All code is fully commented and easy to modify!

---

**Version:** 2.0 (Firebase Edition)
**Updated:** May 2026
**Status:** Production Ready ✅
