const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const clearHighlights = (container) => {
  if (!container) return
  const spans = container.querySelectorAll('.textLayer span')
  spans.forEach((span) => {
    if (span.innerHTML.includes('highlight-yellow')) {
      span.innerHTML = span.textContent
    }
  })
}

export const highlightMatches = (container, term) => {
  if (!container || !term) return 0
  clearHighlights(container)
  const safeTerm = escapeRegExp(term.trim())
  if (!safeTerm) return 0
  const regex = new RegExp(safeTerm, 'gi')
  const spans = container.querySelectorAll('.textLayer span')
  let matches = 0

  spans.forEach((span) => {
    const text = span.textContent ?? ''
    if (regex.test(text)) {
      span.innerHTML = text.replace(regex, (match) => `<span class="highlight-yellow">${match}</span>`)
      matches += 1
    }
  })

  return matches
}

