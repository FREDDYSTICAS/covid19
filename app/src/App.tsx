import { useMemo, useState } from 'react'
import './App.css'
import { v4 as uuidv4 } from 'uuid'
import { QuestionCard } from './components/QuestionCard'
import { DiagnosisResult } from './components/DiagnosisResult'
import { getDiagnosis } from './utils/diagnosisLogic'
import { supabase } from './services/supabase'

function App() {
  const userId = useMemo(() => uuidv4(), [])
  const [q1, setQ1] = useState<boolean | null>(null)
  const [q2, setQ2] = useState<boolean | null>(null)
  const [q3, setQ3] = useState<boolean | null>(null)
  const [q4, setQ4] = useState<boolean | null>(null)
  const [diagnosis, setDiagnosis] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canShowQ3 = q1 === true && q2 === true
  const canShowQ4 = canShowQ3 && q3 === false

  async function handleSubmit() {
    setError(null)
    if (q1 === null || q2 === null) return

    if (!canShowQ3) {
      // Caso A: sólo P1 y P2
      const result = getDiagnosis({ question1: !!q1, question2: !!q2 })
      setDiagnosis(result)
      await persist(userId, {
        question_1: !!q1,
        question_2: !!q2,
        question_3: null,
        question_4: null,
        diagnosis: result,
      })
      return
    }

    if (q3 === null) return

    if (canShowQ4 && q4 === null) return

    const result = getDiagnosis({
      question1: !!q1,
      question2: !!q2,
      question3: q3 ?? undefined,
      question4: q4 ?? undefined,
    })
    setDiagnosis(result)

    await persist(userId, {
      question_1: !!q1,
      question_2: !!q2,
      question_3: q3,
      question_4: canShowQ4 ? q4 : null,
      diagnosis: result,
    })
  }

  async function persist(
    userIdValue: string,
    data: {
      question_1: boolean
      question_2: boolean
      question_3: boolean | null
      question_4: boolean | null
      diagnosis: string
    },
  ) {
    try {
      setSaving(true)
      const { error: dbError } = await supabase.from('covid_tests').insert({
        user_id: userIdValue,
        ...data,
      })
      if (dbError) throw dbError
    } catch (e: any) {
      setError(e?.message ?? 'Error al guardar en Supabase')
    } finally {
      setSaving(false)
    }
  }

  function reset() {
    setQ1(null)
    setQ2(null)
    setQ3(null)
    setQ4(null)
    setDiagnosis(null)
    setError(null)
  }

  return (
    <div className="app-container">
      {/* Elementos decorativos médicos */}
      <div className="medical-decoration medical-decoration-1"></div>
      <div className="medical-decoration medical-decoration-2"></div>
      <div className="medical-decoration medical-decoration-3"></div>
      
      <div className="container">
        <header className="header">
          <div className="header-icon">🏥</div>
          <h1 className="title">Autotest COVID-19</h1>
          <p className="subtitle">Evaluación Médica Profesional</p>
          <div className="session-id">ID de Sesión: {userId}</div>
        </header>

        <div>
          <QuestionCard
            text="¿Tuvo usted algún contacto a menos de 2 metros durante un mínimo de 15 minutos o convive/cuida a alguna persona con COVID-19 sin medidas de protección?"
            value={q1}
            onChange={setQ1}
            questionNumber={1}
          />
          <QuestionCard
            text="¿Presenta usted algún síntoma?"
            value={q2}
            onChange={setQ2}
            questionNumber={2}
          />

          {canShowQ3 && (
            <QuestionCard
              text="¿Hace más de 14 días que comenzaron los síntomas?"
              value={q3}
              onChange={setQ3}
              questionNumber={3}
            />
          )}

          {canShowQ4 && (
            <QuestionCard
              text="¿Tiene dificultad repentina para respirar o nota falta de aire?"
              value={q4}
              onChange={setQ4}
              questionNumber={4}
            />
          )}
        </div>

        <div className="controls">
          <button
            className="btn btn-primary"
            disabled={saving}
            onClick={handleSubmit}
          >
            {saving ? (
              <>
                <span className="loading"></span>
                GUARDANDO...
              </>
            ) : (
              <>
                🔍 OBTENER DIAGNÓSTICO
              </>
            )}
          </button>
          <button
            className="btn btn-secondary"
            onClick={reset}
          >
            🔄 REINICIAR
          </button>
        </div>

        {error && (
          <div className="error">
            ⚠️ {error}
          </div>
        )}

        {diagnosis && <DiagnosisResult diagnosis={diagnosis} />}
      </div>
    </div>
  )
}

export default App
