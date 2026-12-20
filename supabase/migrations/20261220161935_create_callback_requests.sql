/*
# Create callback_requests table (single-tenant, no auth)

1. New Tables
- `callback_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's name from the callback form
  - `phone` (text, not null) — visitor's phone number
  - `interest` (text, not null) — one of: Real Estate, Insurance, Both
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `callback_requests`.
- Grant INSERT to `anon` and `authenticated` only (public form submissions; no reads exposed).
- Insert-only policy with a WITH CHECK so visitors can only submit rows, never read, edit, or delete them.
*/

CREATE TABLE IF NOT EXISTS callback_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  interest text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE callback_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, interest) ON callback_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a callback request" ON callback_requests;
CREATE POLICY "Anyone can submit a callback request"
ON callback_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);