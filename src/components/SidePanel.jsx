import HighlightButton from './HighlightButton'

const SidePanel = ({ onHighlight, highlightDisabled, showAnalysis }) => {
  return (
    <section className="side-panel">
      <div className="panel-header">
        <h2>ANALYSIS</h2>
        <HighlightButton onClick={onHighlight} disabled={highlightDisabled} />
      </div>

      {!showAnalysis && (
        <div className="panel-placeholder">
          <p>Upload the PDF, then use “[3] Highlight PDF Line” to reveal the analysis.</p>
        </div>
      )}

      {showAnalysis && (
        <>
          <div className="panel-section panel-analysis">
            <p>
              No extraordinary or one-off items affecting EBITDA were reported in Maersk’s Q2 2025 results. The report explicitly
              notes that EBITDA improvements stemmed from operational performance—including volume growth, cost control, and margin
              improvement across Ocean, Logistics & Services, and Terminals segments [1][2]. Gains or losses from asset sales, which
              could qualify as extraordinary items, are shown separately under EBIT and not included in EBITDA. The gain on sale of
              non-current assets was USD 25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but these affect EBIT, not
              EBITDA [3]. Hence, Q2 2025 EBITDA reflects core operating activities without one-off extraordinary adjustments.
            </p>
          </div>

          <div className="panel-section">
            <h3>FINDINGS</h3>
            <div className="finding-block">
              <h4>Page 3 — Highlights Q2 2025</h4>
              <p>
                EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements; no mention of
                extraordinary or one-off items. [1]
              </p>
            </div>
            <div className="finding-block">
              <h4>Page 5 — Review Q2 2025</h4>
              <p>EBITDA rise driven by higher revenue and cost control across all segments; no extraordinary gains or losses included. [2]</p>
            </div>
            <div className="finding-block">
              <h4>Page 15 — Condensed Income Statement</h4>
              <p>
                Gain on sale of non-current assets USD 25 m (vs USD 208 m prior year) reported separately below EBITDA; therefore, not part of EBITDA. [3]
              </p>
            </div>
          </div>

          <div className="panel-section">
            <h3>SUPPORTING EVIDENCE</h3>
            <p>
              [1] A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 3 → “Maersk’s results continued to improve
              year-on-year ... EBITDA of USD 2.3 bn (USD 2.1 bn) ... driven by volume and other revenue growth in Ocean, margin
              improvements in Logistics & Services and significant top line growth in Terminals.”
            </p>
            <p>
              [2] A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 5 → “EBITDA increased to USD 2.3 bn (USD 2.1 bn) ...
              driven by higher revenue and cost management ... Ocean’s EBITDA ... slightly increased by USD 36 m ... Logistics &
              Services contributed significantly with a USD 71 m increase ... Terminals’ EBITDA increased by USD 50 m.”
            </p>
            <p>
              [3] A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 15 → “Gain on sale of non-current assets, etc., net 25
              (208) ... Profit before depreciation, amortisation and impairment losses, etc. (EBITDA) 2,298.”
            </p>
          </div>
        </>
      )}
    </section>
  )
}

export default SidePanel

