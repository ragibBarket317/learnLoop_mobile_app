# LearnLoop Mobile

The LearnLoop app for Android and iOS, built with React Native and Expo (SDK 58, Expo Router).
It has no backend of its own: it talks to the same `/api/v1` API as the web app in `../learnloop`.

## What it does

Everything the web app does:

- **Auth:** log in, sign up, forgot password, reset password (paste the link from the email)
- **Dashboard:** come-back banner, today's lesson + up next, module challenge, "beat last week" challenge,
  streak, daily goal and level, next badge, upcoming deadlines, active courses, books being read.
  The top bar shows streak, level and a notification bell with the unread count.
- **Courses:** status filter, add a course by pasting its outline (with preview, or save as draft),
  finish-date prediction, module deadlines, start/pause/draft/delete, lesson notes, edit modules and lessons,
  the module award with "Share image"
- **Books:** upload a PDF to your own Cloudinary (with progress), sections, add more PDF parts, delete,
  and a page reader with Light/Sepia/Dark/Night modes and zoom; the page is saved as you read
- **Plans:** create from an outline, focus card, "Copy for a new chat", milestones (edit, done, delete),
  tasks (done, doing, add, delete), context and the decision log
- **More:** Stats (6-month heatmap and weekly charts), Awards (share award images), Notifications,
  Settings (Profile, Notifications + Resend email, Claude connector + teaching style, Cloudinary, Security)

## Run it

The app talks to the live web app at **https://learn-loop-omega.vercel.app** by default, so no backend setup is needed.

1. Install packages:
   ```bash
   npm install
   ```
2. Start Expo and scan the QR code with the Expo Go app:
   ```bash
   npm start
   ```
3. Log in with your LearnLoop account (the same one as the website).

To test against the web app on your computer instead, copy `.env.example` to `.env` and set
`EXPO_PUBLIC_API_URL` to your computer's Wi-Fi IP (for example `http://192.168.0.105:3000`).
On a phone `localhost` means the phone itself. Restart `npm start` after changing `.env`.

## Commands

- `npm start`: dev server (Expo Go or a development build)
- `npm run lint`: ESLint
- `npm run typecheck`: TypeScript only
- `npx expo-doctor`: checks the Expo setup and package versions
- `npx expo install <package>`: add a package (picks the version that matches the SDK)

## Folder structure

```
src/
  app/                  Routes only (Expo Router). Each file is a screen and just renders a feature screen.
    _layout.tsx         Auth provider + Stack.Protected: login screens or the app
    (auth)/             login, signup, forgot-password, reset-password
    (app)/              Everything after login
      (tabs)/           Bottom tabs: Dashboard, Courses, Books, Plans, More
      courses/new, courses/[courseId], books/new, books/[bookId], books/read/[bookId],
      plans/new, plans/[planId], stats, awards, notifications, settings
  components/
    ui/                 Base pieces: Button, Card, TextField, PasswordField, TextAreaField, DateField,
                        Chip, ChoiceChips, ProgressBar, Dialog, ActionMenu, IconButton
    shared/toast/       Toast messages (useToast)
    shared/             Loading, error and empty states, the scrolling screen, form messages
    layout/             Root navigator, tab icon, the "More" menu
  config/               env (API URL), theme (colors), navigation (More menu items)
  features/<name>/      One folder per feature, like the web app:
    api.ts              Calls to /api/v1
    types.ts            The shapes the API returns
    lib/                Plain functions (no React)
    hooks/              React hooks
    components/         The feature's UI, including its screen component
  hooks/                use-api-query (load, reload on focus), use-action (save + toast + reload), use-toast
  lib/                  api-client (tokens + refresh), token storage, dates, confirm (are-you-sure)
```

## How login works

1. Login and signup send `X-Client: mobile`, so the server returns `accessToken` and `refreshToken` in the body.
2. Both tokens are kept in `expo-secure-store` (encrypted on the phone).
3. Every request sends `Authorization: Bearer <accessToken>`.
4. The access token lasts 15 minutes. On a `401`, `lib/api-client.ts` gets a new one with the refresh token
   and sends the request again. If that fails too, the tokens are deleted and the login screen opens.

## Notes

- The web reader's page link is `/books/<id>/read`; on the phone it is `/books/read/<id>`
  (Expo Router's typed routes don't support a page inside a dynamic folder). Notification links are mapped.
- Reading modes tint the page image with `mixBlendMode` layers, since React Native has no CSS filters.
- "Share image" (awards) works in the phone app only, not in the browser build.
