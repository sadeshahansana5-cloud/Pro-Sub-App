# ProSub app
1. Upload everything in this folder to a GitHub repo (keep `.github`, `native` and `prosub-release.p12`).
2. Repo > Actions > "Build ProSub APK" runs on every push (or press Run workflow).
3. Get the APK from the Releases page (plain APK file) or from the run's Artifacts (a zip).
4. Change `version` in package.json to bump the app version. The build number is added automatically.
5. Your subtitle font: put it in www/fonts/ and name it subtitle.ttf (or .otf / .woff2).
6. In-app updates: the app checks this repo's latest Release. For a private repo add a GitHub token in Settings.
