# ProSub app
1. Upload everything in this folder to a GitHub repo (keep `.github`, `native` and `prosub-release.p12`).
2. Repo > Actions > "Build ProSub APK" runs on every push (or press Run workflow).
3. Get the APK from the run's Artifacts (a zip) or, as the plain APK file, from the Releases page.
Change `version` in package.json to bump the app version. The build number is added automatically.
