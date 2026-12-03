# tapsu Galerie Test

Vercel static site and serverless functions. Environment variables: POLYZON_API_KEY; optional RESEND_API_KEY, RESEND_FROM, REQUEST_EMAIL. Keep secrets in Vercel, not Git. Cost estimates use illustrative material rates, size presets, 10% material reserve, 0.30 EUR/kWh, 120 W and 0.25 EUR/hour wear. No slicer. Email is available without a code. Basic honeypot and per-instance rate limits are enabled; production-grade distributed rate limiting is not configured. No central request database yet.

Request protection: signed short-lived form token, minimum dwell time, honeypot, origin validation, per-instance quotas and duplicate suppression, Resend idempotency key. Distributed firewall/rate limiting still recommended. Success confirmation shown only after Resend accepts message.
