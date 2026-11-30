# Family Tree site: GitHub + Firebase setup

What is in this folder
- `public/index.html`  the family page (relatives)
- `public/admin.html`  the owner page
- `firestore.rules`    who can read and write what (the real security)
- `firebase.json`, `.firebaserc`   Firebase Hosting and Firestore settings
- `.github/workflows/deploy.yml`   deploys to Firebase when you push to GitHub
- `public/firebase-config.js`      where your Firebase keys go (used in the next step)

The pages are still the prototype (sample data, nothing saved). This setup gets the project, hosting,
database rules and deployment ready. The next step connects the pages to Firestore and Firebase sign-in.

## 1. Create the Firebase project
1. Go to https://console.firebase.google.com and click Add project. Analytics is optional.
2. Stay on the free Spark plan. This project does not need Cloud Storage (photos and backgrounds are
   stored as small images inside Firestore), and Cloud Storage now requires the paid Blaze plan.
3. Project settings > Your apps > Web (</>) > register an app. Copy the config into `public/firebase-config.js`.

## 2. Turn on the services
- Build > Authentication > Get started > Email/Password > Enable.
- Authentication > Users > Add user: your email and a strong password. This is your only login.
- Authentication > Settings > User actions: turn OFF "Enable create (sign-up)" if you see it,
  so nobody else can make an account.
- Build > Firestore Database > Create database > Production mode. Pick a region close to you
  (for example asia-southeast1, Singapore). You cannot change it later.
- Build > Hosting > Get started (or let the CLI do it in step 3).

## 3. Deploy from your computer the first time
```
npm install -g firebase-tools
firebase login
```
Edit `.firebaserc` and replace YOUR_PROJECT_ID. Then, from this folder:
```
firebase deploy --only firestore:rules,hosting
```
Your site is now at https://YOUR_PROJECT_ID.web.app (family page) and /admin (owner page).

## 4. Put it on GitHub
1. Create an empty repository on github.com (private is fine).
2. From this folder:
```
git init
git add .
git commit -m "Family tree site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## 5. Deploy automatically from GitHub
Easiest: run `firebase init hosting:github` in this folder and follow the prompts. It creates a service
account, stores it as a GitHub secret, and writes the workflow files for you. If you do that, delete
`.github/workflows/deploy.yml` so you do not have two workflows.

Manual option: use the included `deploy.yml`, create the service account secret in
GitHub (repo Settings > Secrets and variables > Actions), and make the secret name and `projectId` match.

After this, every push to `main` updates the live site, and every pull request gets a preview link.

## Important notes
- Security rules are NOT deployed by GitHub. Run `firebase deploy --only firestore:rules` yourself
  whenever you change `firestore.rules`.
- The keys in `firebase-config.js` are not secrets. Never commit a service account JSON file.
- The share link is `https://YOUR_SITE/t/<treeId>`. The treeId is the secret: make it long and random, never commit it to GitHub, and only send the link to family. Anyone who has the link can view the tree and can forward it.
- Relatives can only create pending suggestions. Only the signed-in owner can change the tree.
- Test the rules in the Firebase console (Firestore > Rules > Rules playground) before sharing the link.
- Optional later: turn on Firebase App Check to reduce spam on the suggestion form.

## Keeping it private
- Only give the link to family, and use a private GitHub repository.
- If a link leaks, make a new link in the admin page. This moves the tree to a new id and the old link stops working.
- Turn on "Hide details of living people" so birth years, photos and bios of living relatives stay hidden on the family page.
- Do not put phone numbers, home addresses or other sensitive details in bios.
- Stronger options if you need them: a family passcode on top of the link, or inviting people by email so you can remove one person at a time.
