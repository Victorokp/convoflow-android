# ConvoFlow for Android

This repository wraps the supplied, self-contained ConvoFlow HTML app in a native Android shell using Capacitor.

## What is included

- `www/index.html` — the original offline-first ConvoFlow app.
- `capacitor.config.json` — Android app identity and local web asset configuration.
- `.github/workflows/build-apk.yml` — GitHub Actions workflow that builds a debug APK.
- `scripts/enable-microphone.js` — adds Android's microphone permission to the generated manifest for the voice-note feature.

## Build the APK on GitHub (no computer required)

1. Upload the contents of this ZIP to the root of your empty GitHub repository. Keep the `.github` folder; GitHub may hide it in some mobile upload screens, so verify that `.github/workflows/build-apk.yml` is present after upload.
2. Open the repository on GitHub and select **Actions**.
3. Open **Build ConvoFlow APK**. If the workflow has not run automatically, choose **Run workflow**.
4. Wait for the run to finish successfully.
5. Open the completed run and download the **ConvoFlow-debug-APK** artifact. Extract the downloaded artifact ZIP to get `app-debug.apk`.
6. Open the APK on your Android phone and allow installation from that source if Android asks.

A debug APK is suitable for personal testing and direct installation. It is not a Play Store release; publishing requires a signed release build and a protected signing key.

## Local build (optional)

Requirements: Node.js 20, JDK 17, Android SDK, and Android build tools.

```bash
npm install
npx cap add android
node scripts/enable-microphone.js
npx cap sync android
cd android
./gradlew assembleDebug
```

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Important behavior and limitations

- ConvoFlow's conversation content and coaching logic are scripted and run locally. This package does not turn it into an AI chatbot and does not require an AI API key.
- App data is stored locally by the Android WebView. Clearing app storage or uninstalling the app can erase profiles, saved sessions, and other local data.
- Voice recording and speech features depend on Android WebView support and device speech services. The app requests microphone permission for voice-note recording; availability can vary by device.
- The original HTML's service-worker registration is only attempted on HTTP(S). The Capacitor app loads bundled local assets, so offline operation does not depend on that service worker.

## App identity

- Display name: ConvoFlow
- Android application ID: `com.pharmvic.convoflow`
