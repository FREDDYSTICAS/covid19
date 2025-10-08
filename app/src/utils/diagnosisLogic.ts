export type Answers = {
  question1: boolean; // Contacto cercano
  question2: boolean; // Presenta síntomas
  question3?: boolean; // >14 días con síntomas (solo si P1 y P2 son true)
  question4?: boolean; // Dificultad respiratoria (solo si P3 es false)
};

export function getDiagnosis(answers: Answers): string {
  const { question1, question2, question3, question4 } = answers;

  if (!question1 && !question2) {
    return 'En este momento su situación no requiere asistencia médica.';
  }

  if (question1 && question2 && question3 === true) {
    return 'La COVID-19 se presenta como una enfermedad aguda, por lo tanto, los síntomas que presenta en este momento podrían deberse a otra causa diferente del nuevo coronavirus.';
  }

  if (question1 && question2 && question3 === false && question4 === true) {
    return 'Sus síntomas parecen indicar gravedad';
  }

  if (question1 && question2 && question3 === false && question4 === false) {
    return 'Llame al número 01-8000-66666 pida una consulta telefónica con su centro de salud, indicando los síntomas que presenta y que tuvo un contacto estrecho con un caso de COVID-19.';
  }

  return 'Error en el diagnóstico';
}


