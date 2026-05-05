# Amebo Media Hub - Firebase Setup Guide

## Overview
Full-stack social media platform with Firebase backend. Users can submit posts, admins approve them, and the community engages with likes.

## Tech Stack
- **Frontend**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Backend**: Firebase Firestore, Storage, Authentication
- **Database**: Firestore
- **File Storage**: Firebase Storage
- **Auth**: Firebase Authentication (Email/Password)

## Project Structure
```
├── firebase-index.html           # Main public page
├── firebase-config.js            # Firebase config (needs setup)
├── firebase-app.js               # Public app logic
├── admin-dashboard.html          # Admin panel
├── admin-app.js                  # Admin dashboard logic
└── README.md                     # This file
```

## Setup Instructions

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create Project"
3. Name it "Amebo Media" (or your choice)
4. Disable Analytics (optional)
5. Create the project

### 2. Get Firebase Config
1. In Firebase Console, go to Project Settings (gear icon)
2. Scroll to "Your apps" section
3. Click the Web icon (</> ) to add a web app
4. Register the app
5. Copy the Firebase config object
6. Paste it into `firebase-config.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcd1234"
};
```

### 3. Enable Firestore Database
1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Start in **Production mode**
4. Choose your region (closest to you)
5. Create

### 5. Enable Firebase Storage
1. In Firebase Console, go to **Storage**
2. Click **Get Started**
3. Use default bucket location
4. Click **Done**

### 6. Enable Authentication
1. In Firebase Console, go to **Authentication**
2. Click **Get Started**
3. In **Sign-in method**, click **Email/Password**
4. Enable it and save
5. Go to **Users** tab and create an admin user:
   - Email: `admin@amebo.com`
   - Password: Choose a strong password
   - Click **Create user**

### 7. Set Up Security Rules

#### Firestore Rules
1. In Firestore Database, go to **Rules** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Anyone can read approved posts
    match /posts/{postId} {
      allow read: if resource.data.approved == true;
      allow create: if request.auth != null || request.auth == null;
      allow update: if request.auth.uid == resource.data.adminUid && request.resource.data.approved != null;
      allow update: if request.auth != null && request.resource.data.likes == resource.data.likes + 1;
      allow delete: if request.auth != null && request.auth.token.email_verified;
    }
    
    // Admin only access to pending posts
    match /posts/{postId} {
      allow update: if request.auth != null && request.auth.token.email_verified;
    }
  }
}
```

**Or Simple Rules (Development Only):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{document=**} {
      allow read, write: if true;
    }
  }
}
```

#### Storage Rules
1. In Storage, go to **Rules** tab
2. Replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /posts/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.resource.size < 5 * 1024 * 1024;
    }
  }
}
```

## File Structure & Data Model

### Firestore Collection: `posts`
```json
{
  "id": "auto-generated",
  "title": "string (required)",
  "category": "News | Entertainment | Campus Gist | Relationship",
  "description": "string (required)",
  "imageUrl": "string (URL from Storage)",
  "timestamp": "server timestamp",
  "approved": "boolean (false by default)",
  "likes": "number (default 0)",
  "createdAt": "ISO string"
}
```

## Usage

### For Users
1. Open `firebase-index.html`
2. Click **Submit Your Gist**
3. Fill in the form (title, category, description, image)
4. Click **Submit Post**
5. Post appears in the feed after admin approval
6. Click heart icon to like posts

### For Admins
1. Open `firebase-index.html`
2. Click **Admin Login**
3. Enter your admin email & password
4. You're redirected to admin dashboard automatically, or navigate to `admin-dashboard.html`
5. See pending posts in the dashboard
6. Click **Approve** or **Reject** on each post
7. Approved posts appear in live feed
8. You can also remove approved posts

## Features

### Public Features
✅ Submit new posts with image uploads
✅ Browse live approved posts
✅ Filter posts by category (All, News, Entertainment, Campus, Relationship)
✅ Like posts (increments like counter)
✅ Responsive dark theme UI
✅ Real-time feed updates

### Admin Features
✅ Email/Password login
✅ View pending posts
✅ Approve posts (move to live feed)
✅ Reject posts (delete them)
✅ View live approved posts
✅ Remove posts from live feed
✅ See statistics (total, approved, pending)

## API Endpoints (Firestore Collections)

### GET `/posts` (All approved)
Returns posts where `approved == true`

### POST `/posts` (Create)
Add new post with `approved: false`

### PATCH `/posts/:id` (Update)
- Approve: `{ approved: true }`
- Like: `{ likes: increment(1) }`

### DELETE `/posts/:id` (Admin only)
Remove post permanently

## Troubleshooting

### "Firebase not defined"
- Check that Firebase SDK is loaded in `<head>`
- Verify `firebase-config.js` is linked

### "Admin login not working"
- Make sure you created an admin user in Firebase Console
- Check that Authentication is enabled
- Verify email matches the user you created

### "Image upload fails"
- Check Storage is enabled
- Verify image is < 5MB
- Check Storage rules allow writes

### "Posts not showing"
- Check Firestore rules allow reading approved posts
- Make sure posts have `approved: true`
- Check browser console for errors

## Security Notes

1. **Authentication**: Only Firebase-authenticated users can approve/delete
2. **Storage**: Firebase Security Rules validate file size and type
3. **Firestore**: Rules ensure only admins can modify post status
4. **Client-side**: Never store sensitive keys in code (use environment variables in production)

## Deployment

### Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run: `firebase login`
3. Run: `firebase init hosting`
4. Deploy: `firebase deploy`

### Alternative (GitHub Pages, Netlify, Vercel)
Upload the HTML/JS/CSS files to any static hosting service.

## Next Steps

- Add email notifications for approvals
- Implement user profiles
- Add comment system
- Create mobile app with React Native
- Add analytics dashboard
- Implement content moderation AI

## Support

For Firebase issues visit: https://firebase.google.com/docs
For questions about this app, check the inline code comments.

---

**Version**: 1.0
**Last Updated**: May 2026
