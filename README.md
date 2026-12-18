# ProSub app
1. Upload everything in this folder to a GitHub repo (keep `.github`, `native` and `prosub-release.p12`).
2. Repo > Actions > "Build ProSub APK" runs on every push (or press Run workflow).
3. Get the APK from the Releases page (plain APK file) or from the run's Artifacts (a zip).
4. The version number is automatic: 1.2.<build number>. Nothing to bump by hand.
5. Your subtitle font: put it anywhere in the repo (for example www/fonts/). The build finds it and the Release note names it.
6. In-app updates: the app checks this repo's latest Release (the repo must be public).
