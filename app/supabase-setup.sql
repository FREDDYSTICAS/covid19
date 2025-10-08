-- Crear tabla para almacenar los tests de COVID-19
CREATE TABLE IF NOT EXISTS covid_tests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  question_1 BOOLEAN,
  question_2 BOOLEAN,
  question_3 BOOLEAN,
  question_4 BOOLEAN,
  diagnosis TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para optimizar consultas
CREATE INDEX IF NOT EXISTS idx_covid_tests_user_id ON covid_tests(user_id);
CREATE INDEX IF NOT EXISTS idx_covid_tests_created_at ON covid_tests(created_at);

-- Habilitar Row Level Security
ALTER TABLE covid_tests ENABLE ROW LEVEL SECURITY;

-- Política para permitir inserción pública (cualquiera puede crear un test)
CREATE POLICY "Allow public insert" ON covid_tests
FOR INSERT WITH CHECK (true);

-- Política para permitir lectura pública (opcional - para estadísticas)
CREATE POLICY "Allow public read" ON covid_tests
FOR SELECT USING (true);

-- Vista para estadísticas generales (sin datos personales)
CREATE OR REPLACE VIEW diagnosis_stats AS
SELECT 
  diagnosis,
  COUNT(*) as count,
  DATE(created_at) as date
FROM covid_tests 
GROUP BY diagnosis, DATE(created_at)
ORDER BY date DESC;
