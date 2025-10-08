## Documentación Técnica — Autotest COVID-19

### 1. Objetivo

Aplicación web para realizar un autotest de COVID-19 sin registro. Al ingresar, se asigna un ID aleatorio y el usuario responde preguntas cerradas (SÍ/NO). Dependiendo de las respuestas se calcula un diagnóstico y se almacena en una base de datos distribuida (Supabase) junto con el ID del usuario.

### 2. Flujo del Cuestionario

```
Pregunta 1: ¿Contacto cercano con COVID-19?
Pregunta 2: ¿Presenta síntomas?

Si P1=NO y P2=NO → Diagnóstico A
Si P1=SÍ y P2=SÍ → Pregunta 3

Pregunta 3: ¿Más de 14 días con síntomas?
  Si P3=SÍ → Diagnóstico B
  Si P3=NO → Pregunta 4

Pregunta 4: ¿Dificultad respiratoria?
  Si P4=SÍ → Diagnóstico C
  Si P4=NO → Diagnóstico D
```

### 3. Reglas de Negocio

- **Diagnóstico A** (P1=NO y P2=NO): "En este momento su situación no requiere asistencia médica."
- **Diagnóstico B** (P1=SÍ, P2=SÍ, P3=SÍ): "La COVID-19 se presenta como una enfermedad aguda, por lo tanto, los síntomas que presenta en este momento podrían deberse a otra causa diferente del nuevo coronavirus."
- **Diagnóstico C** (P1=SÍ, P2=SÍ, P3=NO, P4=SÍ): "Sus síntomas parecen indicar gravedad"
- **Diagnóstico D** (P1=SÍ, P2=SÍ, P3=NO, P4=NO): "Llame al número 01-8000-66666 pida una consulta telefónica con su centro de salud, indicando los síntomas que presenta y que tuvo un contacto estrecho con un caso de COVID-19."

### 4. Arquitectura

- **Frontend**: React + TypeScript
- **Backend**: Supabase (PostgreSQL + API REST)
- **Estilos**: Tailwind CSS
- **Deploy (opcional)**: Vercel o Netlify

### 5. Esquema de Base de Datos (Supabase)

```sql
-- Tabla principal para almacenar los tests
CREATE TABLE covid_tests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL, -- ID aleatorio generado en frontend
  question_1 BOOLEAN,
  question_2 BOOLEAN,
  question_3 BOOLEAN,
  question_4 BOOLEAN,
  diagnosis TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_covid_tests_user_id ON covid_tests(user_id);
CREATE INDEX idx_covid_tests_created_at ON covid_tests(created_at);
```

### 6. Políticas de Seguridad (RLS)

```sql
ALTER TABLE covid_tests ENABLE ROW LEVEL SECURITY;

-- Inserción pública (cualquiera puede crear un test)
CREATE POLICY "Allow public insert" ON covid_tests
FOR INSERT WITH CHECK (true);

-- Lectura restringida (ejemplo usando parámetro de sesión)
CREATE POLICY "Allow read own tests" ON covid_tests
FOR SELECT USING (user_id = current_setting('app.user_id', true));
```

> Nota: Para apps 100% públicas que no requieren lectura por usuario, puedes crear una política de lectura abierta controlando en frontend qué se consulta; o exponer solo endpoints/consultas agregadas (vistas) si necesitas estadísticas públicas.

### 7. Variables de Entorno (Frontend)

```env
REACT_APP_SUPABASE_URL=tu_supabase_url
REACT_APP_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

### 8. Estructura Sugerida del Proyecto

```
covid-19-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Questionnaire.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── DiagnosisResult.tsx
│   │   └── LoadingSpinner.tsx
│   ├── services/
│   │   ├── supabase.ts
│   │   └── api.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── generateId.ts
│   │   └── diagnosisLogic.ts
│   ├── App.tsx
│   └── index.tsx
├── package.json
├── tailwind.config.js
└── README.md
```

### 9. Lógica de Diagnóstico (Frontend)

```typescript
export const getDiagnosis = (answers: {
  question1: boolean;
  question2: boolean;
  question3?: boolean;
  question4?: boolean;
}): string => {
  const { question1, question2, question3, question4 } = answers;

  if (!question1 && !question2) {
    return "En este momento su situación no requiere asistencia médica.";
  }

  if (question1 && question2 && question3 === true) {
    return "La COVID-19 se presenta como una enfermedad aguda, por lo tanto, los síntomas que presenta en este momento podrían deberse a otra causa diferente del nuevo coronavirus.";
  }

  if (question1 && question2 && question3 === false && question4 === true) {
    return "Sus síntomas parecen indicar gravedad";
  }

  if (question1 && question2 && question3 === false && question4 === false) {
    return "Llame al número 01-8000-66666 pida una consulta telefónica con su centro de salud, indicando los síntomas que presenta y que tuvo un contacto estrecho con un caso de COVID-19.";
  }

  return "Error en el diagnóstico";
};
```

### 10. Dependencias Sugeridas

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@supabase/supabase-js": "^2.38.0",
    "react-router-dom": "^6.8.0",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "@types/uuid": "^9.0.0",
    "typescript": "^4.9.0",
    "tailwindcss": "^3.2.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

### 11. Pasos de Implementación

1. Crear proyecto en Supabase y configurar la base de datos con el esquema SQL.
2. Habilitar RLS y definir políticas según el nivel de acceso requerido.
3. Inicializar proyecto React + TypeScript e instalar dependencias.
4. Implementar UI del cuestionario y la lógica condicional.
5. Generar ID aleatorio al ingresar y persistir resultado en Supabase.
6. Probar flujos y validaciones; realizar deploy (opcional) en Vercel/Netlify.

### 12. Diagrama de Flujo (Texto)

```
INICIO
  ↓
Generar ID aleatorio para usuario
  ↓
Pregunta 1: ¿Contacto cercano con COVID-19?
  ↓
Pregunta 2: ¿Presenta síntomas?
  ↓
¿P1=NO y P2=NO?
  ├─ SÍ → Diagnóstico A: "No requiere asistencia médica"
  └─ NO → ¿P1=SÍ y P2=SÍ?
      ├─ NO → (flujo fuera de alcance: no se muestra P3/P4)
      └─ SÍ → Pregunta 3: ¿Más de 14 días con síntomas?
          ↓
          ¿P3=SÍ?
          ├─ SÍ → Diagnóstico B
          └─ NO → Pregunta 4: ¿Dificultad respiratoria?
              ↓
              ¿P4=SÍ?
              ├─ SÍ → Diagnóstico C
              └─ NO → Diagnóstico D
                  ↓
Guardar en Supabase: ID + Diagnóstico
  ↓
FIN
```

### 13. Seguridad y Privacidad

- No se almacenan datos personales; solo un ID aleatorio y diagnóstico.
- Usar HTTPS y claves públicas (anon key) solo en el frontend.
- Limitar lecturas y exponer vistas agregadas si se requieren estadísticas públicas.

### 14. Métricas (Opcional)

```sql
CREATE VIEW diagnosis_stats AS
SELECT 
  diagnosis,
  COUNT(*) AS count,
  DATE(created_at) AS date
FROM covid_tests 
GROUP BY diagnosis, DATE(created_at)
ORDER BY date DESC;
```


