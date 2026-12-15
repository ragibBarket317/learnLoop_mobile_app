@AGENTS.md

# LearnLoop Mobile: project rules

The React Native (Expo) app of LearnLoop. It uses the web app's `/api/v1` API (`../learnloop`); it has no backend of its own.
Always reply in English in the terminal, even when the user writes in Bangla or Banglish.

## Commands

Before saying a change is done, run `npm run typecheck`, `npm run lint` and `npx expo-doctor`. All must pass.
Add packages with `npx expo install <package>`, never plain `npm install <package>`.

## Code style (same as the web app)

- Write for a junior developer: simple, readable code. No clever one-liners and no complex abstractions.
- One component per file. Split a file when it passes about 100 lines.
- File names `kebab-case.tsx`, components `PascalCase`, functions and variables `camelCase`.
- Comment only to explain *why*, never to repeat what the code says.
- Props get a `type XxxProps = {...}` right above the component.
- Don't name a variable `module`. Use `courseModule`.
- Use the `@/` import alias (points to `src/`).
- Styles with `StyleSheet.create` and the tokens in `src/config/theme.ts`. No raw hex colors in components.

## Structure and data flow

- `src/app/` holds routes only. A route file renders one screen component from `features/<name>/components/`.
- Screen: `useApiQuery(loadFn)` → `features/x/api.ts` → `apiRequest()` in `lib/api-client.ts` → `/api/v1`.
  `loadFn` must be stable: a plain imported function or one wrapped in `useCallback`.
- Changes (complete lesson, tick a task, save settings) call `api.ts` through `useAction(refresh)`:
  it shows a toast (`useToast`) and reloads the screen. Ask "are you sure?" with `confirm()` from `lib/confirm.ts`
  (React Native's `Alert` does nothing in the web build).
- Logic that isn't UI goes into `features/<name>/lib/` as plain functions.
- `features/*/types.ts` mirror the web app's types. When the API changes, update both.
- Pure helpers copied from the web app (`progress.ts`, `level.ts`, `plan-progress.ts`, `completion-messages.ts`,
  `parse-outline.ts`, `predict-finish.ts`, `parse-plan-outline.ts`, `describe-plan.ts`, `book-pages.ts`, `lesson-files.ts`, the dashboard
  challenge helpers and the stats builders)
  say so at the top: keep them in sync.
- Mobile routes use the same paths as the web pages (`/courses/[courseId]`, `/awards`...) so notification links work.

## Auth

- Tokens live in `expo-secure-store` (`lib/token-storage.ts`), never in plain storage.
- `AuthProvider` (`features/auth/components/auth-provider.tsx`) holds the user; `useAuth()` reads it.
- The root layout uses `Stack.Protected` to show `(auth)` or `(app)`.

## Copy

- Same rules as the web app: playful, informal Bangla (তুমি form) for messages, empty states, errors and alerts.
- English: tab and menu names, button text, form labels and `Chip` labels (dates via `formatDateInEnglish`).
- Empty states tell the user what to do next. Buttons show loading text while saving ("Saving").
- Touch targets at least 44 points high, and every pressable gets an `accessibilityRole` and label.
