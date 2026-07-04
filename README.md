# Beer Fantasy 2026

Mobilförst fantasy scoreboard för lifetime beer counter med synk via Supabase.

## Kom igång

```bash
npm install
cp .env.example .env
npm run dev
```

Fyll i `.env` med Supabase-uppgifter från [Supabase Dashboard](https://supabase.com/dashboard/project/hmzbfstnoxyqstcfivbs/settings/api).

## Funktioner

- Sorterad fantasy league-tabell med plus/minus per spelare
- Synkad score mellan enheter via Supabase Realtime
- Lägg till spelare via bottom sheet
- Spelardetalj med ta bort-funktion

## Data

Scoren sparas i Supabase (`players`-tabellen) och uppdateras live på alla enheter som använder appen.

## Deploy

Sätt dessa miljövariabler i din hosting (t.ex. Vercel/Netlify):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
