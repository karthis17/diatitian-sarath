interface ResultCardProps {
  /** Lab marker or health metric name (e.g., "TSH", "HbA1c", "Fasting Insulin") */
  markerName?: string;
  /** Value before starting the nutrition program */
  beforeValue?: string;
  /** Value after completing the nutrition program */
  afterValue?: string;
  /** Timeframe over which the change occurred */
  timeframe?: string;
  /** Optional context or program note */
  note?: string;
}

/**
 * Optional Before / After result card for client lab markers.
 * Filled with placeholder text by default — replace with real, verified client
 * numbers before rendering live on the page.
 */
export function ResultCard({
  markerName = "[Placeholder: Marker name, e.g. HbA1c / TSH]",
  beforeValue = "[Placeholder: Before value]",
  afterValue = "[Placeholder: After value]",
  timeframe = "[Placeholder: Timeframe, e.g. 12 weeks]",
  note = "Replace with real, verified client lab result and timeframe.",
}: ResultCardProps) {
  return (
    <article className="hm-result-card">
      <div className="hm-result-head">
        <span className="hm-result-badge">Lab Marker (Placeholder)</span>
        <span className="hm-result-time">{timeframe}</span>
      </div>
      <h3 className="hm-result-marker">{markerName}</h3>
      <div className="hm-result-values">
        <div className="hm-result-col">
          <span className="hm-result-label">Before</span>
          <strong className="hm-result-val">{beforeValue}</strong>
        </div>
        <span className="hm-result-arrow" aria-hidden="true">
          →
        </span>
        <div className="hm-result-col hm-result-col--after">
          <span className="hm-result-label">After</span>
          <strong className="hm-result-val">{afterValue}</strong>
        </div>
      </div>
      {note ? <p className="hm-result-note">{note}</p> : null}
    </article>
  );
}
