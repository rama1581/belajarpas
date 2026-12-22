export default function QuizProgress({ current, total }) {
  return (
    <div className="progress-block" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current} aria-label={`Pertanyaan ${current} dari ${total}`}>
      <div className="progress-copy">
        <span className="eyebrow">PROGRES KUIS</span>
        <span className="progress-count"><strong>{String(current).padStart(2, '0')}</strong><span> / {String(total).padStart(2, '0')}</span></span>
      </div>
      <div className="progress-track" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span className={`progress-segment ${index < current ? 'is-complete' : ''}`} key={index} />
        ))}
      </div>
    </div>
  );
}
