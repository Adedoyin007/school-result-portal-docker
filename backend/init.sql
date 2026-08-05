CREATE TABLE IF NOT EXISTS students (
  student_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  class TEXT NOT NULL,
  session TEXT NOT NULL,
  term TEXT NOT NULL,
  subjects JSONB NOT NULL
);

INSERT INTO students (student_id, name, class, session, term, subjects) VALUES
('ST001', 'Emmanuel Adedoyin', 'SS3', '2025/2026', 'Third Term', '{"English":82,"Mathematics":91,"Physics":88,"Chemistry":79,"Biology":85}'),
('ST002', 'Grace Johnson', 'SS3', '2025/2026', 'Third Term', '{"English":76,"Mathematics":81,"Physics":74,"Chemistry":72,"Biology":80}'),
('ST003', 'Daniel Williams', 'SS3', '2025/2026', 'Third Term', '{"English":65,"Mathematics":69,"Physics":71,"Chemistry":66,"Biology":70}'),
('ST004', 'Sarah Ahmed', 'SS3', '2025/2026', 'Third Term', '{"English":91,"Mathematics":95,"Physics":93,"Chemistry":90,"Biology":94}'),
('ST005', 'Michael Brown', 'SS3', '2025/2026', 'Third Term', '{"English":58,"Mathematics":62,"Physics":60,"Chemistry":59,"Biology":61}');
