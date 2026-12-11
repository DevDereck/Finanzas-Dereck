create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  budget numeric(12, 2) not null check (budget > 0),
  created_at timestamptz not null default now()
);

create index if not exists goals_user_created_idx
  on public.goals (user_id, created_at desc);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  category text not null check (category in ('Comida', 'Transporte', 'Hogar', 'Salud', 'Ocio', 'Compras', 'Servicios', 'Otros')),
  amount numeric(12, 2) not null check (amount > 0),
  expense_date date not null default current_date,
  notes text check (notes is null or char_length(notes) <= 240),
  goal_id uuid references public.goals (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists expenses_user_date_idx
  on public.expenses (user_id, expense_date desc, created_at desc);

alter table public.expenses enable row level security;
alter table public.goals enable row level security;

drop policy if exists "Users can view their own expenses" on public.expenses;
drop policy if exists "Users can add their own expenses" on public.expenses;
drop policy if exists "Users can update their own expenses" on public.expenses;
drop policy if exists "Users can delete their own expenses" on public.expenses;

create policy "Users can view their own expenses"
  on public.expenses for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add their own expenses"
  on public.expenses for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and (
      goal_id is null
      or exists (
        select 1
        from public.goals
        where goals.id = expenses.goal_id
          and goals.user_id = (select auth.uid())
      )
    )
  );

create policy "Users can update their own expenses"
  on public.expenses for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (
      goal_id is null
      or exists (
        select 1
        from public.goals
        where goals.id = expenses.goal_id
          and goals.user_id = (select auth.uid())
      )
    )
  );

create policy "Users can delete their own expenses"
  on public.expenses for delete
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can view their own goals" on public.goals;
drop policy if exists "Users can add their own goals" on public.goals;
drop policy if exists "Users can update their own goals" on public.goals;
drop policy if exists "Users can delete their own goals" on public.goals;

create policy "Users can view their own goals"
  on public.goals for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add their own goals"
  on public.goals for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own goals"
  on public.goals for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own goals"
  on public.goals for delete
  to authenticated
  using ((select auth.uid()) = user_id);
