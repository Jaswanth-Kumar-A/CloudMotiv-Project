import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist'
import { TextLayerBuilder } from 'pdfjs-dist/web/pdf_viewer.mjs'
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import 'pdfjs-dist/web/pdf_viewer.css'
import { highlightMatches } from '../utils/pdfHighlight'

GlobalWorkerOptions.workerSrc = workerSrc

const PdfViewer = forwardRef(({ fileUrl, onUpload, onReadyChange, uploadMessage }, ref) => {
  const containerRef = useRef(null)
  const inputRef = useRef(null)
  const [loading, setLoading] = useState(false)
  const [renderError, setRenderError] = useState('')
  const [matchCount, setMatchCount] = useState(null)

  useImperativeHandle(ref, () => ({
    highlightText: (term) => {
      const container = containerRef.current
      if (!container) return 0
      const matches = highlightMatches(container, term)
      setMatchCount(matches)
      return matches
    },
  }))

  useEffect(() => {
    if (!fileUrl) {
      containerRef.current && (containerRef.current.innerHTML = '')
      setMatchCount(null)
      onReadyChange?.(false)
      return
    }

    const loadPdf = async () => {
      try {
        setLoading(true)
        setRenderError('')
        onReadyChange?.(false)
        const container = containerRef.current
        if (!container) return
        container.innerHTML = ''
        const pdf = await getDocument({ url: fileUrl }).promise
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber)
          const viewport = page.getViewport({ scale: 1.15 })

          const pageWrapper = document.createElement('div')
          pageWrapper.className = 'pdf-page'

          const canvas = document.createElement('canvas')
          const context = canvas.getContext('2d')
          canvas.width = viewport.width
          canvas.height = viewport.height

          pageWrapper.appendChild(canvas)

          await page.render({
            canvasContext: context,
            viewport,
          }).promise

          const textLayer = new TextLayerBuilder({
            pdfPage: page,
            onAppend: (div) => {
              div.style.pointerEvents = 'none'
            },
          })
          pageWrapper.appendChild(textLayer.div)
          await textLayer.render({ viewport })

          container.appendChild(pageWrapper)
        }

        onReadyChange?.(true)
      } catch (error) {
        console.error('PDF load error', error)
        setRenderError('Unable to render PDF. Please try another file.')
        onReadyChange?.(false)
      } finally {
        setLoading(false)
      }
    }

    loadPdf()
  }, [fileUrl, onReadyChange])

  const handleFileSelection = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      setMatchCount(null)
      onUpload?.(file)
    }
    event.target.value = ''
  }

  const openFileDialog = () => {
    inputRef.current?.click()
  }

  return (
    <section className="viewer-card">
      <div className="viewer-header">
        <div>
          <h2>Financial PDF</h2>
          <p className="viewer-subtitle">Upload & explore the Maersk report</p>
        </div>
        <button type="button" className="upload-btn" onClick={openFileDialog}>
          Upload PDF
        </button>
        <input
          type="file"
          ref={inputRef}
          accept="application/pdf"
          onChange={handleFileSelection}
          className="hidden-input"
        />
      </div>

      {uploadMessage && <p className="status-text">{uploadMessage}</p>}
      {renderError && <p className="status-text error">{renderError}</p>}
      {matchCount !== null && (
        <p className="status-text success">
          {matchCount > 0 ? `Highlighted ${matchCount} match${matchCount > 1 ? 'es' : ''}` : 'No matches found'}
        </p>
      )}

      <div className="pdf-scroll-wrapper">
        {!fileUrl && !loading && (
          <div className="empty-state">
            <p>Select the “Maersk Q2 2025 Interim Report” to begin.</p>
          </div>
        )}
        {loading && (
          <div className="empty-state">
            <p>Loading PDF...</p>
          </div>
        )}
        <div ref={containerRef} className="pdf-container" />
      </div>
    </section>
  )
})

export default PdfViewer

