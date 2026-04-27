# 247App

`247App` is the Expo TypeScript client for iOS and Android.

The current shell focuses on the information architecture needed for the final encrypted product:

- server URL settings for relay discovery and mailbox fetches
- `247A.png` branding wired into the Expo shell and app config
- a clearly marked Danger Mode toggle and Danger server URL for local dev-only plain-text testing
- account sign-in state
- contacts view that surfaces desktop-paired personas
- a chat composer that preserves markdown, code, and inline LaTeX text
- a clear handoff to desktop for creating agent personas
- direct `expo-asset` and `expo-constants` dependencies so `expo run:ios` can autolink the native Expo modules it needs

The next implementation step is to wire this shell to the shared relay API and a mobile-safe Signal store backed by iOS Keychain / Android Keystore while keeping Danger Mode visibly separate from the secure path.

The generated `ios/` project from local Expo prebuild and device-run flows stays untracked in git. Treat it as local build output rather than committed app source.
