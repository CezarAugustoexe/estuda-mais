alter table public.study_subjects add constraint study_subjects_id_owner_unique unique (id,user_id);
alter table public.study_goals add column subject_id uuid;
alter table public.study_goals add constraint study_goals_subject_owner_fk foreign key (subject_id,user_id) references public.study_subjects(id,user_id);
create index study_goals_subject_idx on public.study_goals(subject_id);
