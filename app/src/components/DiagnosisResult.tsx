type Props = {
  diagnosis: string;
};

export function DiagnosisResult({ diagnosis }: Props) {
  return (
    <div className="diagnosis">
      <div className="diagnosis-icon">🏥</div>
      <h2 className="diagnosis-title">DIAGNÓSTICO MÉDICO</h2>
      <p className="diagnosis-text">{diagnosis}</p>
    </div>
  );
}


