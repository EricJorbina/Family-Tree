// Paste your Firebase web app config here (Firebase console > Project settings > Your apps).
// These values are NOT secrets. Your data is protected by firestore.rules, not by hiding this file.
// This file is not loaded yet. It is used in the next step, when the pages are connected to Firebase.
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};
// Do NOT put your tree id (the secret in the share link) in this file or anywhere in GitHub.
// The family page reads it from the address (/t/<id>), and the admin page looks it up after you sign in.
