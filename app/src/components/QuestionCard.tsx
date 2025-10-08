import React from 'react';

type Props = {
  text: string;
  value: boolean | null;
  onChange: (value: boolean) => void;
  questionNumber: number;
};

export function QuestionCard({ text, value, onChange, questionNumber }: Props) {
  return (
    <div className="question-card">
      <div className="question-number">{questionNumber}</div>
      <p className="question-text">{text}</p>
      <div className="button-group">
        <button
          type="button"
          className={`btn ${value === true ? 'btn-yes' : ''}`}
          onClick={() => onChange(true)}
        >
          ✓ SÍ
        </button>
        <button
          type="button"
          className={`btn ${value === false ? 'btn-no' : ''}`}
          onClick={() => onChange(false)}
        >
          ✗ NO
        </button>
      </div>
    </div>
  );
}


