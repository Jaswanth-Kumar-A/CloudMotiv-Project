const HighlightButton = ({ onClick, disabled }) => {
  return (
    <button type="button" className="highlight-btn" onClick={onClick} disabled={disabled}>
      [3] Highlight PDF Line
    </button>
  )
}

export default HighlightButton

