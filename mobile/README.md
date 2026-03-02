# CritiCast Mobile (Expo Go)

React Native app for CritiCast — runs in **Expo Go**.

## Run in Expo Go

1. Install **Expo Go** on your phone: [iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent).

2. From this folder, start the dev server:

   **If you get "The request timed out"** (phone can’t reach your computer), use **tunnel** mode:
   ```bash
   npm run start:tunnel
   ```
   or `npx expo start --tunnel`. Then scan the new QR code. Tunnel works even when your phone is on cellular or a different Wi‑Fi.

   **Otherwise** (phone and computer on the same Wi‑Fi):
   ```bash
   npm start
   ```
   or `npx expo start`.

3. Scan the QR code:
   - **iOS:** Camera app → tap the banner to open in Expo Go
   - **Android:** Expo Go app → “Scan QR code”

### Troubleshooting "The request timed out"

| Fix | What to do |
|-----|------------|
| **Use tunnel** | Run `npm run start:tunnel` and scan the **new** QR code. Easiest fix when LAN doesn’t work. |
| **Same Wi‑Fi** | Put your phone and computer on the **same** Wi‑Fi network (not guest / isolated). |
| **Firewall** | Allow Node / “Metro” / port **8081** on your computer’s firewall for private networks. |
| **Manual URL** | In Expo Go, choose “Enter URL manually” and type the URL shown in the terminal (e.g. `exp://192.168.x.x:8081` for LAN or the `exp://...` URL when using tunnel). |

## Scripts

- `npm start` — start Expo (LAN; same Wi‑Fi)
- `npm run start:tunnel` — start with tunnel (use this if scanning QR gives “request timed out”)
- `npm run ios` — open in iOS simulator (Mac only)
- `npm run android` — open in Android emulator

## Theme

Sky blue palette matching the CritiCast web frontend (`#0ea5e9` primary, light backgrounds).
