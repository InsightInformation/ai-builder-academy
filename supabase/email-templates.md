# Supabase email templates

Supabase → Authentication → Emails → Templates. For each template below: paste the **Subject**, switch the body to **Source**, replace everything with the HTML, then **Save**.

## Confirm signup

**Subject:** Confirm your email for AI Builder Academy

```html
<div style="background:#fafaf8;padding:32px 16px;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e3e5e8;border-radius:14px;padding:32px">
    <img src="https://www.aibuilderacademy.app/aiba-logo-512.png" width="44" height="44" alt="AI Builder Academy" style="border-radius:10px;display:block;margin-bottom:20px">
    <h1 style="font-size:22px;font-weight:600;margin:0 0 12px">Welcome to AI Builder Academy</h1>
    <p style="font-size:15px;line-height:1.6;color:#3d434b;margin:0 0 24px">Confirm your email to finish creating your account. Then you can start Module 0 and publish your first web page.</p>
    <a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#0c0d10;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:13px 22px;border-radius:9px">Confirm my email</a>
    <p style="font-size:13px;line-height:1.6;color:#5d6672;margin:24px 0 0">If you didn't ask for this, you can ignore this email. The link expires in 1 hour.</p>
  </div>
  <p style="text-align:center;font-size:12px;color:#8a929c;margin:18px 0 0">AI Builder Academy · aibuilderacademy.app</p>
</div>
```

## Magic Link

**Subject:** Your sign-in link for AI Builder Academy

```html
<div style="background:#fafaf8;padding:32px 16px;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e3e5e8;border-radius:14px;padding:32px">
    <img src="https://www.aibuilderacademy.app/aiba-logo-512.png" width="44" height="44" alt="AI Builder Academy" style="border-radius:10px;display:block;margin-bottom:20px">
    <h1 style="font-size:22px;font-weight:600;margin:0 0 12px">Your sign-in link</h1>
    <p style="font-size:15px;line-height:1.6;color:#3d434b;margin:0 0 24px">Click the button below to sign in to AI Builder Academy. Your progress is saved right where you left it.</p>
    <a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#0c0d10;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:13px 22px;border-radius:9px">Sign in</a>
    <p style="font-size:13px;line-height:1.6;color:#5d6672;margin:24px 0 0">If you didn't ask for this, you can ignore this email. The link expires in 1 hour.</p>
  </div>
  <p style="text-align:center;font-size:12px;color:#8a929c;margin:18px 0 0">AI Builder Academy · aibuilderacademy.app</p>
</div>
```

## Reset Password

**Subject:** Reset your AI Builder Academy password

```html
<div style="background:#fafaf8;padding:32px 16px;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e3e5e8;border-radius:14px;padding:32px">
    <img src="https://www.aibuilderacademy.app/aiba-logo-512.png" width="44" height="44" alt="AI Builder Academy" style="border-radius:10px;display:block;margin-bottom:20px">
    <h1 style="font-size:22px;font-weight:600;margin:0 0 12px">Reset your password</h1>
    <p style="font-size:15px;line-height:1.6;color:#3d434b;margin:0 0 24px">Click the button below to choose a new password for your AI Builder Academy account.</p>
    <a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#0c0d10;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:13px 22px;border-radius:9px">Choose a new password</a>
    <p style="font-size:13px;line-height:1.6;color:#5d6672;margin:24px 0 0">If you didn't ask for this, you can ignore this email. The link expires in 1 hour.</p>
  </div>
  <p style="text-align:center;font-size:12px;color:#8a929c;margin:18px 0 0">AI Builder Academy · aibuilderacademy.app</p>
</div>
```

## Change Email Address

**Subject:** Confirm your new email for AI Builder Academy

```html
<div style="background:#fafaf8;padding:32px 16px;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0c0d10">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e3e5e8;border-radius:14px;padding:32px">
    <img src="https://www.aibuilderacademy.app/aiba-logo-512.png" width="44" height="44" alt="AI Builder Academy" style="border-radius:10px;display:block;margin-bottom:20px">
    <h1 style="font-size:22px;font-weight:600;margin:0 0 12px">Confirm your new email</h1>
    <p style="font-size:15px;line-height:1.6;color:#3d434b;margin:0 0 24px">Click the button below to confirm this as the new email for your AI Builder Academy account.</p>
    <a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#0c0d10;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:13px 22px;border-radius:9px">Confirm new email</a>
    <p style="font-size:13px;line-height:1.6;color:#5d6672;margin:24px 0 0">If you didn't ask for this, you can ignore this email. The link expires in 1 hour.</p>
  </div>
  <p style="text-align:center;font-size:12px;color:#8a929c;margin:18px 0 0">AI Builder Academy · aibuilderacademy.app</p>
</div>
```
