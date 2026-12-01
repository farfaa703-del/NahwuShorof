-- ============================================================
-- PERBAIKAN MASSAL ENCODING TEKS ARAB (MOJIBAKE)
-- Jalankan SATU KALI melalui Supabase > SQL Editor.
--
-- Skrip ini:
-- 1. Mendeteksi pola umum UTF-8 yang salah dibaca sebagai Latin-1/Windows-1252.
-- 2. Memulihkan teks hanya jika hasil decoding benar-benar mengandung huruf Arab.
-- 3. Memproses semua baris lessons, quizzes, dan profiles secara otomatis.
-- 4. Tidak menghapus baris, akun, nilai, relasi, atau kolom lainnya.
--
-- Catatan: karakter yang sudah berubah menjadi U+FFFD (�) kehilangan byte
-- aslinya dan tidak dapat dipulihkan otomatis oleh encoding decoder.
-- ============================================================

begin;

create or replace function public._decode_arabic_mojibake_run(p_input text)
returns text
language plpgsql
immutable
as $function$
declare
  v_current text := p_input;
  v_decoded text;
  v_bytes bytea;
  v_char text;
  v_code integer;
  v_byte integer;
  v_i integer;
  v_pass integer;
  v_arabic_pattern text :=
    '[' || chr(1536) || '-' || chr(1791) ||
    chr(1872) || '-' || chr(1919) ||
    chr(2208) || '-' || chr(2303) ||
    chr(64336) || '-' || chr(65023) ||
    chr(65136) || '-' || chr(65279) || ']';
begin
  if p_input is null or p_input = '' or p_input !~ '[ÙØÃÂ]' then
    return p_input;
  end if;

  for v_pass in 1..3 loop
    exit when v_current !~ '[ÙØÃÂ]';
    v_bytes := decode('', 'hex');

    for v_i in 1..char_length(v_current) loop
      v_char := substr(v_current, v_i, 1);
      v_code := ascii(v_char);

      if v_code between 0 and 255 then
        v_byte := v_code;
      else
        case v_code
          when 8364 then v_byte := 128; -- €
          when 8218 then v_byte := 130; -- ‚
          when 402  then v_byte := 131; -- ƒ
          when 8222 then v_byte := 132; -- „
          when 8230 then v_byte := 133; -- …
          when 8224 then v_byte := 134; -- †
          when 8225 then v_byte := 135; -- ‡
          when 710  then v_byte := 136; -- ˆ
          when 8240 then v_byte := 137; -- ‰
          when 352  then v_byte := 138; -- Š
          when 8249 then v_byte := 139; -- ‹
          when 338  then v_byte := 140; -- Œ
          when 381  then v_byte := 142; -- Ž
          when 8216 then v_byte := 145; -- ‘
          when 8217 then v_byte := 146; -- ’
          when 8220 then v_byte := 147; -- “
          when 8221 then v_byte := 148; -- ”
          when 8226 then v_byte := 149; -- •
          when 8211 then v_byte := 150; -- –
          when 8212 then v_byte := 151; -- —
          when 732  then v_byte := 152; -- ˜
          when 8482 then v_byte := 153; -- ™
          when 353  then v_byte := 154; -- š
          when 8250 then v_byte := 155; -- ›
          when 339  then v_byte := 156; -- œ
          when 382  then v_byte := 158; -- ž
          when 376  then v_byte := 159; -- Ÿ
          else
            return p_input;
        end case;
      end if;

      v_bytes := v_bytes || decode(lpad(to_hex(v_byte), 2, '0'), 'hex');
    end loop;

    begin
      v_decoded := convert_from(v_bytes, 'UTF8');
    exception when others then
      return p_input;
    end;

    if v_decoded = v_current then
      exit;
    end if;

    if v_decoded ~ v_arabic_pattern then
      return v_decoded;
    end if;

    if v_decoded !~ '[ÙØÃÂ]' then
      exit;
    end if;

    v_current := v_decoded;
  end loop;

  return p_input;
end;
$function$;

create or replace function public.repair_arabic_mojibake(p_input text)
returns text
language plpgsql
immutable
as $function$
declare
  v_output text := '';
  v_run text := '';
  v_char text;
  v_code integer;
  v_i integer;
  v_is_byte_character boolean;
begin
  if p_input is null or p_input = '' or p_input !~ '[ÙØÃÂ]' then
    return p_input;
  end if;

  for v_i in 1..char_length(p_input) loop
    v_char := substr(p_input, v_i, 1);
    v_code := ascii(v_char);

    v_is_byte_character :=
      v_code between 0 and 255
      or v_code in (
        8364,8218,402,8222,8230,8224,8225,710,8240,352,8249,338,
        381,8216,8217,8220,8221,8226,8211,8212,732,8482,353,
        8250,339,382,376
      );

    if v_code = 160 and right(v_run, 1) <> 'Â' then
      v_output := v_output || public._decode_arabic_mojibake_run(v_run) || v_char;
      v_run := '';
    elsif v_is_byte_character then
      v_run := v_run || v_char;
    else
      v_output := v_output || public._decode_arabic_mojibake_run(v_run) || v_char;
      v_run := '';
    end if;
  end loop;

  v_output := v_output || public._decode_arabic_mojibake_run(v_run);
  return v_output;
end;
$function$;

create or replace function public.repair_arabic_mojibake_jsonb(p_value jsonb)
returns jsonb
language plpgsql
immutable
as $function$
declare
  v_result jsonb;
begin
  case jsonb_typeof(p_value)
    when 'string' then
      return to_jsonb(public.repair_arabic_mojibake(p_value #>> '{}'));

    when 'array' then
      select coalesce(
        jsonb_agg(public.repair_arabic_mojibake_jsonb(item) order by ordinal),
        '[]'::jsonb
      )
      into v_result
      from jsonb_array_elements(p_value) with ordinality as elements(item, ordinal);
      return v_result;

    when 'object' then
      select coalesce(
        jsonb_object_agg(key, public.repair_arabic_mojibake_jsonb(value)),
        '{}'::jsonb
      )
      into v_result
      from jsonb_each(p_value);
      return v_result;

    else
      return p_value;
  end case;
end;
$function$;

do $block$
declare
  v_profiles integer := 0;
  v_lessons integer := 0;
  v_quizzes integer := 0;
begin
  update public.profiles
  set full_name = public.repair_arabic_mojibake(full_name)
  where full_name is distinct from public.repair_arabic_mojibake(full_name);
  get diagnostics v_profiles = row_count;

  update public.lessons
  set
    title = public.repair_arabic_mojibake(title),
    level = public.repair_arabic_mojibake(level),
    summary = public.repair_arabic_mojibake(summary),
    content = public.repair_arabic_mojibake_jsonb(content)
  where
    title is distinct from public.repair_arabic_mojibake(title)
    or level is distinct from public.repair_arabic_mojibake(level)
    or summary is distinct from public.repair_arabic_mojibake(summary)
    or content is distinct from public.repair_arabic_mojibake_jsonb(content);
  get diagnostics v_lessons = row_count;

  update public.quizzes
  set
    title = public.repair_arabic_mojibake(title),
    questions = public.repair_arabic_mojibake_jsonb(questions)
  where
    title is distinct from public.repair_arabic_mojibake(title)
    or questions is distinct from public.repair_arabic_mojibake_jsonb(questions);
  get diagnostics v_quizzes = row_count;

  raise notice 'Perbaikan selesai. Profil: % baris; materi: % baris; kuis: % baris.',
    v_profiles, v_lessons, v_quizzes;
end;
$block$;

-- Ringkasan otomatis: baris yang masih mengandung karakter replacement
-- (�) tidak dapat dipulihkan hanya dari teks yang tersimpan.
select 'profiles' as table_name, count(*) as rows_with_unrecoverable_replacement
from public.profiles where full_name like '%�%'
union all
select 'lessons', count(*)
from public.lessons
where title like '%�%' or summary like '%�%' or content::text like '%�%'
union all
select 'quizzes', count(*)
from public.quizzes
where title like '%�%' or questions::text like '%�%';

commit;
