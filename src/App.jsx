import { useEffect, useRef, useState } from 'react'
import PdfViewer from './components/PdfViewer'
import SidePanel from './components/SidePanel'
import './App.css'

const HIGHLIGHT_TERM = 'Gain on sale of non-current assets, etc'

function App() {
  const pdfViewerRef = useRef(null)
  const [fileUrl, setFileUrl] = useState('')
  const [uploadMessage, setUploadMessage] = useState('Upload the Maersk Q2 2025 Interim Report PDF.')
  const [isReady, setIsReady] = useState(false)
  const [analysisVisible, setAnalysisVisible] = useState(false)

  useEffect(() => {
    return () => {
      if (fileUrl) {
        URL.revokeObjectURL(fileUrl)
      }
    }
  }, [fileUrl])

  const handleFileUpload = (file) => {
    if (!file) return
    if (file.type !== 'application/pdf') {
      setUploadMessage('Please upload a valid PDF file.')
      return
    }

    setUploadMessage(`Loaded: ${file.name}`)
    setIsReady(false)
    setAnalysisVisible(false)
    setFileUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return URL.createObjectURL(file)
    })
  }

  const handleHighlight = () => {
    pdfViewerRef.current?.highlightText(HIGHLIGHT_TERM)
    setAnalysisVisible(true)
  }

  return (
    <div className="app">
      <nav className="nav-bar">
        <h1>Maersk PDF Highlighter</h1>
      </nav>
      <main className="content-layout">
        <PdfViewer
          ref={pdfViewerRef}
          fileUrl={fileUrl}
          onUpload={handleFileUpload}
          onReadyChange={setIsReady}
          uploadMessage={uploadMessage}
        />
        <SidePanel
          onHighlight={handleHighlight}
          highlightDisabled={!isReady}
          showAnalysis={analysisVisible}
        />
      </main>
    </div>
  )
}

export default App
