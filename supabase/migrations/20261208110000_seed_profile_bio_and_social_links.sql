update public.site_profile
set about = 'I am a passionate creative developer who loves building beautiful, functional, and user-friendly digital experiences. With a strong foundation in modern web technologies and a keen eye for design, I bring ideas to life through code.

My approach combines technical expertise with creative problem-solving to deliver solutions that not only meet requirements but exceed expectations.'
where id = 1
  and (about = '' or about = 'A designer and developer focused on creating useful, considered digital experiences.');

update public.site_profile
set avatar_url = '/images/profile.jpg'
where id = 1 and avatar_url = '';

update public.site_profile
set social_links = '[
  {"label":"LinkedIn","url":"https://www.linkedin.com/in/asen-chirantha/"},
  {"label":"GitHub","url":"https://github.com/asenchirantha"},
  {"label":"Behance","url":"https://www.behance.net/asenchirantha"},
  {"label":"Dribbble","url":"https://dribbble.com/asen-chirantha"}
]'::jsonb
where id = 1 and social_links = '[]'::jsonb;
