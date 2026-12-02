-- Nahwu Sharaf Academy: XP, streak, dan aktivitas harian.
-- Jalankan SATU KALI melalui Supabase Dashboard > SQL Editor.
-- Migrasi ini bersifat aditif: tabel dan data MVP yang sudah ada tidak dihapus.

alter table public.profiles
  add column if not exists total_xp integer not null default 0,
  add column if not exists current_streak integer not null default 0,
  add column if not exists longest_streak integer not null default 0,
  add column if not exists last_activity_date date;

create table if not exists public.daily_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null,
  xp_earned integer not null default 0,
  quizzes_completed integer not null default 0,
  questions_correct integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, activity_date),
  check (xp_earned >= 0),
  check (quizzes_completed >= 0),
  check (questions_correct >= 0)
);

create index if not exists daily_activity_user_date_idx
  on public.daily_activity(user_id, activity_date desc);

alter table public.daily_activity enable row level security;

drop policy if exists "users can read own daily activity" on public.daily_activity;
create policy "users can read own daily activity"
on public.daily_activity for select
using (user_id = auth.uid() or public.is_admin());

revoke all on public.daily_activity from anon;
revoke insert, update, delete on public.daily_activity from authenticated;
grant select on public.daily_activity to authenticated;

-- Tidak ada policy insert/update/delete untuk client siswa.
-- Penambahan aktivitas dilakukan oleh RPC SECURITY DEFINER di bawah.

-- Backfill progres dari riwayat kuis yang sudah ada agar pengguna lama tidak mulai dari nol.
-- XP historis diberikan berdasarkan peningkatan skor terbaik pada tiap kuis.
with ordered_attempts as (
  select
    a.user_id,
    a.quiz_id,
    a.score,
    a.total,
    a.created_at,
    coalesce(
      max(a.score) over (
        partition by a.user_id, a.quiz_id
        order by a.created_at, a.id
        rows between unbounded preceding and 1 preceding
      ),
      0
    ) as previous_best
  from public.quiz_attempts a
), earned_attempts as (
  select
    user_id,
    (created_at at time zone 'Asia/Jakarta')::date as activity_date,
    greatest(0, score - previous_best) * 10
      + case when score = total and previous_best < total then 5 else 0 end as xp_earned,
    1 as quizzes_completed,
    score as questions_correct
  from ordered_attempts
)
insert into public.daily_activity (
  user_id, activity_date, xp_earned, quizzes_completed, questions_correct
)
select
  user_id,
  activity_date,
  sum(xp_earned),
  sum(quizzes_completed),
  sum(questions_correct)
from earned_attempts
group by user_id, activity_date
on conflict (user_id, activity_date) do nothing;

with activity_dates as (
  select distinct user_id, activity_date
  from public.daily_activity
), numbered_dates as (
  select
    user_id,
    activity_date,
    activity_date - row_number() over (partition by user_id order by activity_date)::integer as streak_group
  from activity_dates
), streak_groups as (
  select user_id, min(activity_date) as start_date, max(activity_date) as end_date, count(*)::integer as streak_length
  from numbered_dates
  group by user_id, streak_group
), streak_summary as (
  select
    user_id,
    max(streak_length) as longest_streak,
    coalesce(max(streak_length) filter (
      where end_date between (now() at time zone 'Asia/Jakarta')::date - 1
        and (now() at time zone 'Asia/Jakarta')::date
    ), 0) as current_streak,
    max(end_date) as last_activity_date
  from streak_groups
  group by user_id
), user_summary as (
  select
    p.id,
    coalesce((select sum(d.xp_earned) from public.daily_activity d where d.user_id = p.id), 0) as total_xp,
    coalesce(s.current_streak, 0) as current_streak,
    coalesce(s.longest_streak, 0) as longest_streak,
    s.last_activity_date
  from public.profiles p
  left join streak_summary s on s.user_id = p.id
)
update public.profiles p
set
  total_xp = u.total_xp,
  current_streak = u.current_streak,
  longest_streak = u.longest_streak,
  last_activity_date = u.last_activity_date
from user_summary u
where p.id = u.id;

-- PostgreSQL tidak mengizinkan CREATE OR REPLACE untuk mengganti bentuk RETURNS TABLE.
drop function if exists public.submit_quiz_attempt(uuid, jsonb);

create function public.submit_quiz_attempt(p_quiz_id uuid, p_answers jsonb)
returns table(
  score integer,
  total integer,
  xp_earned integer,
  total_xp integer,
  current_streak integer,
  longest_streak integer
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_questions jsonb;
  v_total integer;
  v_score integer := 0;
  v_xp_earned integer := 0;
  v_previous_best integer := 0;
  v_index integer;
  v_answer integer;
  v_given_answer integer;
  v_option_count integer;
  v_activity_date date;
  v_last_activity_date date;
  v_current_streak integer := 0;
  v_longest_streak integer := 0;
  v_total_xp integer := 0;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if jsonb_typeof(p_answers) is distinct from 'array' then
    raise exception 'Answers must be a JSON array';
  end if;

  select q.questions
  into v_questions
  from public.quizzes q
  join public.lessons l on l.id = q.lesson_id
  where q.id = p_quiz_id
    and q.published = true
    and l.published = true;

  if not found then
    raise exception 'Quiz not found or unpublished';
  end if;

  v_total := jsonb_array_length(v_questions);
  if v_total < 1 or jsonb_array_length(p_answers) <> v_total then
    raise exception 'Answer count does not match quiz';
  end if;

  for v_index in 0..v_total - 1 loop
    if (v_questions -> v_index ->> 'answer') is null
      or (p_answers ->> v_index) is null
      or (p_answers ->> v_index) !~ '^[0-9]+$' then
      raise exception 'Invalid answer payload';
    end if;

    v_answer := (v_questions -> v_index ->> 'answer')::integer;
    v_given_answer := (p_answers ->> v_index)::integer;
    v_option_count := jsonb_array_length(v_questions -> v_index -> 'options');

    if v_answer < 0 or v_answer >= v_option_count
      or v_given_answer < 0 or v_given_answer >= v_option_count then
      raise exception 'Answer index is out of range';
    end if;

    if v_given_answer = v_answer then
      v_score := v_score + 1;
    end if;
  end loop;

  v_activity_date := (now() at time zone 'Asia/Jakarta')::date;

  -- Kunci baris profil agar dua submit bersamaan tidak menimpa hitungan XP/streak.
  -- XP hanya diberikan untuk peningkatan skor terbaik pada kuis yang sama,
  -- sehingga mengulang kuis dengan skor setara tidak dapat dipakai farming XP.
  select
    coalesce(p.current_streak, 0),
    coalesce(p.longest_streak, 0),
    p.last_activity_date,
    coalesce(p.total_xp, 0)
  into v_current_streak, v_longest_streak, v_last_activity_date, v_total_xp
  from public.profiles p
  where p.id = auth.uid()
  for update;

  if not found then
    insert into public.profiles (id, full_name, role)
    values (auth.uid(), 'Siswa', 'student')
    on conflict (id) do nothing;

    select
      coalesce(p.current_streak, 0),
      coalesce(p.longest_streak, 0),
      p.last_activity_date,
      coalesce(p.total_xp, 0)
    into v_current_streak, v_longest_streak, v_last_activity_date, v_total_xp
    from public.profiles p
    where p.id = auth.uid()
    for update;
  end if;

  select coalesce(max(a.score), 0)
  into v_previous_best
  from public.quiz_attempts a
  where a.quiz_id = p_quiz_id and a.user_id = auth.uid();

  v_xp_earned := greatest(0, v_score - v_previous_best) * 10
    + case when v_score = v_total and v_previous_best < v_total then 5 else 0 end;

  if v_last_activity_date is null then
    v_current_streak := 1;
  elsif v_last_activity_date = v_activity_date then
    v_current_streak := greatest(v_current_streak, 1);
  elsif v_last_activity_date = v_activity_date - 1 then
    v_current_streak := v_current_streak + 1;
  else
    v_current_streak := 1;
  end if;

  insert into public.quiz_attempts (quiz_id, user_id, score, total, answers)
  values (p_quiz_id, auth.uid(), v_score, v_total, p_answers);

  insert into public.daily_activity (
    user_id, activity_date, xp_earned, quizzes_completed, questions_correct, updated_at
  )
  values (auth.uid(), v_activity_date, v_xp_earned, 1, v_score, now())
  on conflict (user_id, activity_date)
  do update set
    xp_earned = public.daily_activity.xp_earned + excluded.xp_earned,
    quizzes_completed = public.daily_activity.quizzes_completed + 1,
    questions_correct = public.daily_activity.questions_correct + excluded.questions_correct,
    updated_at = now();

  update public.profiles
  set
    total_xp = total_xp + v_xp_earned,
    current_streak = v_current_streak,
    longest_streak = greatest(longest_streak, v_current_streak),
    last_activity_date = v_activity_date
  where id = auth.uid()
  returning profiles.total_xp, profiles.current_streak, profiles.longest_streak
  into v_total_xp, v_current_streak, v_longest_streak;

  return query select v_score, v_total, v_xp_earned, v_total_xp, v_current_streak, v_longest_streak;
end;
$$;

revoke all on function public.submit_quiz_attempt(uuid, jsonb) from public;
grant execute on function public.submit_quiz_attempt(uuid, jsonb) to authenticated;

notify pgrst, 'reload schema';
