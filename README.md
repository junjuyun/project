# Message Board

A React, TypeScript, and Vite message board backed by Supabase. Messages are
loaded newest-first and new posts appear in realtime.

## Setup

1. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` from your Supabase project. Keep `.env.local`
   private; it is ignored by Git.
2. Create the `public.messages` table in Supabase:

   ```sql
   create table public.messages (
     id uuid primary key default gen_random_uuid(),
     author text not null check (char_length(author) between 1 and 30),
     content text not null check (char_length(content) between 1 and 500),
     created_at timestamptz not null default now()
   );

   alter table public.messages enable row level security;

   create policy "Anyone can read messages"
     on public.messages for select
     to anon, authenticated
     using (true);

   create policy "Anyone can post messages"
     on public.messages for insert
     to anon, authenticated
     with check (true);
   ```

3. Enable the `messages` table for Realtime in Supabase's publication settings.
4. Run `npm run dev`.

The public policies above allow anyone with the project's anon key to read and
post messages. Add stricter policies or authentication if the board should not
be public.
