create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null,
  avatar_url text,
  bio text default '',
  programme text default '',
  current_focus text default '',
  personal_goal text default '',
  skills text default '',
  portfolio_url text default '',
  linkedin_url text default '',
  github_url text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists modules (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text not null,
  due_date date,
  created_at timestamptz not null default now()
);

create table if not exists user_module_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  module_id uuid not null references modules(id) on delete cascade,
  status text not null check (status in ('not-started', 'in-progress', 'completed')),
  progress_percentage integer not null default 0 check (progress_percentage between 0 and 100),
  notes text default '',
  submitted boolean not null default false,
  due_date date,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, module_id)
);

create table if not exists timetable_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  module_id uuid references modules(id) on delete set null,
  title text not null,
  session_date date not null,
  start_time time not null,
  end_time time not null,
  priority text not null check (priority in ('low', 'medium', 'high', 'urgent')),
  notes text default '',
  completed boolean not null default false,
  recurrence_rule text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  body text not null,
  post_type text not null,
  image_url text default '',
  tags text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  body text not null,
  topic text not null,
  tags text default '',
  urgent boolean not null default false,
  accepted_answer_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references questions(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table questions
  add constraint accepted_answer_fk
  foreign key (accepted_answer_id) references answers(id) on delete set null;

create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  target_type text not null check (target_type in ('post', 'question', 'answer')),
  target_id uuid not null,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists accelerations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  target_type text not null check (target_type in ('post', 'question', 'answer')),
  target_id uuid not null,
  created_at timestamptz not null default now(),
  unique (user_id, target_type, target_id)
);

create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references profiles(id) on delete cascade,
  target_type text not null,
  target_id uuid not null,
  reason text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists modules_category_idx on modules(category);
create index if not exists progress_user_idx on user_module_progress(user_id);
create index if not exists timetable_user_date_idx on timetable_sessions(user_id, session_date);
create index if not exists posts_created_idx on posts(created_at desc);
create index if not exists questions_created_idx on questions(created_at desc);
create index if not exists answers_question_idx on answers(question_id);
create index if not exists comments_target_idx on comments(target_type, target_id);
create index if not exists accelerations_target_idx on accelerations(target_type, target_id);

alter table profiles enable row level security;
alter table modules enable row level security;
alter table user_module_progress enable row level security;
alter table timetable_sessions enable row level security;
alter table posts enable row level security;
alter table questions enable row level security;
alter table answers enable row level security;
alter table comments enable row level security;
alter table accelerations enable row level security;
alter table reports enable row level security;

create policy "profiles are readable" on profiles for select using (true);
create policy "own profile edits" on profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "module catalogue is readable" on modules for select using (true);

create policy "own progress readable" on user_module_progress for select using (auth.uid() = user_id);
create policy "own progress writable" on user_module_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own timetable readable" on timetable_sessions for select using (auth.uid() = user_id);
create policy "own timetable writable" on timetable_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "posts are readable" on posts for select using (true);
create policy "own post insert" on posts for insert with check (auth.uid() = user_id);
create policy "own post edit" on posts for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own post delete" on posts for delete using (auth.uid() = user_id);

create policy "questions are readable" on questions for select using (true);
create policy "own question insert" on questions for insert with check (auth.uid() = user_id);
create policy "own question edit" on questions for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own question delete" on questions for delete using (auth.uid() = user_id);

create policy "answers are readable" on answers for select using (true);
create policy "own answer insert" on answers for insert with check (auth.uid() = user_id);
create policy "own answer edit" on answers for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own answer delete" on answers for delete using (auth.uid() = user_id);

create policy "comments are readable" on comments for select using (true);
create policy "own comment insert" on comments for insert with check (auth.uid() = user_id);
create policy "own comment edit" on comments for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own comment delete" on comments for delete using (auth.uid() = user_id);

create policy "accelerations are readable" on accelerations for select using (true);
create policy "own acceleration insert" on accelerations for insert with check (auth.uid() = user_id);
create policy "own acceleration delete" on accelerations for delete using (auth.uid() = user_id);

create policy "own report insert" on reports for insert with check (auth.uid() = reporter_id);
