-- Contact page: email and Instagram. Address is no longer shown.
insert into site_content (key, value_en, is_confirmed) values
  ('contact.email', 'info@raamattva.com', true),
  ('social.instagram', 'https://www.instagram.com/raamattva', true)
on conflict (key) do update set value_en = excluded.value_en, is_confirmed = true;
