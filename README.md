# vivien-s.me 🐸🍑

Viviens kleine gemütliche Ecke im Internet. Reines HTML/CSS/JS, kein Build nötig.

## Inhalte ändern
Alles steht ganz oben in **`script.js`** im Block `CONTENT`:
- `steckbrief` – die Zeilen im Steckbrief
- `profilePhoto` – z. B. `"img/ich.jpg"`
- `hobbies` – die Bilder im Museum (Emoji oder `img: "img/datei.jpg"`)
- `top5` – Serien, Filme, Bücher mit Begründung
- `frogLines` – was der Frosch sagt

Bilder einfach in den Ordner `img/` legen.

## Gästebuch für alle sichtbar machen (kostenlos mit Supabase)
Ohne Einstellung speichert das Gästebuch nur im eigenen Browser (Testmodus).

1. Kostenloses Projekt auf https://supabase.com anlegen.
2. Im **SQL Editor** ausführen:
```sql
create table guestbook (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  name text not null check (char_length(name) between 1 and 40),
  message text not null check (char_length(message) between 1 and 400),
  sticker text check (char_length(sticker) <= 8)
);
alter table guestbook enable row level security;
create policy "lesen" on guestbook for select using (true);
create policy "schreiben" on guestbook for insert with check (true);
```
3. Unter *Project Settings → API* die **Project URL** und den **anon public** Key kopieren
   und in `script.js` bei `GUESTBOOK` eintragen.

## Veröffentlichen
GitHub → Settings → Pages → Branch `main`, Ordner `/ (root)`.
