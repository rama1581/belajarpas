export default function AnswerOption({ option, index, selected, onSelect }) {
  const marker = String.fromCharCode(65 + index);

  return (
    <button
      className={`answer-option ${selected ? 'is-selected' : ''}`}
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="answer-marker" aria-hidden="true">{marker}</span>
      <span className="answer-label">{option.label}</span>
      <span className="answer-indicator" aria-hidden="true" />
    </button>
  );
}
