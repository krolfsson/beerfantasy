create table public.players (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  count integer not null default 0 check (count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.players enable row level security;

create policy "players_select_public"
  on public.players for select
  to anon, authenticated
  using (true);

create policy "players_insert_public"
  on public.players for insert
  to anon, authenticated
  with check (true);

create policy "players_update_public"
  on public.players for update
  to anon, authenticated
  using (true)
  with check (true);

create policy "players_delete_public"
  on public.players for delete
  to anon, authenticated
  using (true);

create or replace function public.adjust_player_count(player_id uuid, delta integer)
returns void
language plpgsql
security invoker
set search_path = public
as $$
begin
  update public.players
  set count = greatest(0, count + delta),
      updated_at = now()
  where id = player_id;
end;
$$;

grant execute on function public.adjust_player_count(uuid, integer) to anon, authenticated;

insert into public.players (id, name, count) values
  ('11111111-1111-1111-1111-111111111101', 'Kristoffer', 128),
  ('11111111-1111-1111-1111-111111111102', 'Louise', 113),
  ('11111111-1111-1111-1111-111111111103', 'Peter', 97),
  ('11111111-1111-1111-1111-111111111104', 'Niklas', 81),
  ('11111111-1111-1111-1111-111111111105', 'Filip', 74);

alter publication supabase_realtime add table public.players;
