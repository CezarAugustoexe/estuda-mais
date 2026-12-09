alter table public.study_goals add column description text not null default '' check (char_length(description) <= 2000), add column priority text not null default 'normal' check (priority in ('baixa','normal','alta'));
alter table public.saved_materials add column subject_id uuid;
alter table public.saved_materials add constraint saved_materials_subject_owner_fk foreign key (subject_id,user_id) references public.study_subjects(id,user_id) on delete set null (subject_id);
create index saved_materials_subject_id_idx on public.saved_materials (subject_id) where subject_id is not null;
grant update(subject_id) on public.saved_materials to authenticated;
create policy "Users can update their saved material subject" on public.saved_materials for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);