-- API roles need table privileges; row-level security still limits which rows they see.
grant usage on schema public to authenticated, service_role;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.brand_kits, public.knowledge_docs, public.tracked_prompts, public.content_tasks to authenticated;
grant all on public.profiles, public.brand_kits, public.knowledge_docs, public.tracked_prompts, public.content_tasks to service_role;
