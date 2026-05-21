# Supabase auth email templates

These files are **not** deployed by Next.js. Copy them into the Supabase Dashboard.

## Confirm signup

1. Open [Supabase Dashboard](https://supabase.com/dashboard) → your project → **Authentication** → **Email Templates**.
2. Select **Confirm signup**.
3. **Subject:** paste from `confirm-signup-subject.txt`.
4. **Body:** paste the full HTML from `confirm-signup.html` (including `{{ .ConfirmationURL }}` and `{{ .Email }}` — do not change those).

## Redirect URL

Under **Authentication** → **URL configuration**, include:

- `http://localhost:3000/auth/callback` (development)
- Your production URL + `/auth/callback` when you deploy

## Email HTML limits (why this template is built this way)

- **Inline CSS only** — many clients strip `<style>` in `<head>`.
- **Table layout** — reliable in Outlook and older clients.
- **No JavaScript, no web fonts** — system font stack only.
- **~560px max width** — standard for mobile and desktop previews.
- **Plain link fallback** — if the button is blocked, users can use the URL line.
- **Preheader text** — short hidden line for inbox preview.

Optional: send a test from Supabase after saving, or sign up with a new address in your app.
