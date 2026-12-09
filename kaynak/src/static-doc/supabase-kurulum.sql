-- Hamamcan bulut kayıtları (Supabase > SQL Editor > New query > yapıştır > Run)
-- Kişisel veri tutulmaz: yalnızca aile kodu, konu, doğru/yanlış, süre ve tarih.
-- Tabloya doğrudan erişim kapalıdır; okuma/yazma yalnızca aşağıdaki iki fonksiyonla
-- ve 16 haneli aile kodunu bilerek yapılabilir.

create table if not exists public.hc_kayit (
  aile    text not null,
  tur     text not null,          -- c: cevap, o: oturum, g: günlük süre, i: ilerleme
  anahtar text not null,
  veri    jsonb not null,
  guncel  timestamptz not null default now(),
  primary key (aile, tur, anahtar)
);
create index if not exists hc_kayit_guncel on public.hc_kayit (aile, guncel);

alter table public.hc_kayit enable row level security;
revoke all on public.hc_kayit from anon, authenticated;

create or replace function public.hc_yaz(p_aile text, p_satirlar jsonb)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare n integer;
begin
  if p_aile !~ '^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$' then
    raise exception 'gecersiz aile kodu';
  end if;
  if jsonb_typeof(p_satirlar) <> 'array' or jsonb_array_length(p_satirlar) > 500 then
    raise exception 'en fazla 500 satir';
  end if;
  insert into public.hc_kayit (aile, tur, anahtar, veri, guncel)
  select p_aile, s->>'tur', s->>'anahtar', s->'veri', clock_timestamp()
  from jsonb_array_elements(p_satirlar) as s
  where s->>'tur' in ('c','o','g','i')
    and length(coalesce(s->>'anahtar','')) between 1 and 64
    and length((s->'veri')::text) <= 4000
  on conflict (aile, tur, anahtar)
  do update set veri = excluded.veri, guncel = excluded.guncel;
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.hc_oku(p_aile text, p_sonra timestamptz default '1970-01-01')
returns table (tur text, anahtar text, veri jsonb, guncel timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select k.tur, k.anahtar, k.veri, k.guncel
  from public.hc_kayit k
  where k.aile = p_aile and k.guncel > p_sonra
  order by k.guncel
  limit 5000
$$;

revoke all on function public.hc_yaz(text, jsonb) from public;
revoke all on function public.hc_oku(text, timestamptz) from public;
grant execute on function public.hc_yaz(text, jsonb) to anon, authenticated;
grant execute on function public.hc_oku(text, timestamptz) to anon, authenticated;
