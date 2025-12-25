import { useState } from 'react'
import './App.css'
import UploadDocuments from './components/UploadDocuments'
import DocumentListing from './components/DocumentListing'
import ChatInterface from './components/ChatInterface'
import RAGASEvaluation from './components/RAGASEvaluation'

function App() {
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    { id: 0, name: 'Upload Documents', icon: '📤' },
    { id: 1, name: 'Document Listing', icon: '📄' },
    { id: 2, name: 'Chat Assistant', icon: '💬' },
    { id: 3, name: 'RAGAS Evaluation', icon: '📊' }
  ]

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>Document Management System</h1>
      </div>
      
      <div className="tabs-container">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-name">{tab.name}</span>
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === 0 && <UploadDocuments />}
        {activeTab === 1 && <DocumentListing />}
        {activeTab === 2 && <ChatInterface />}
        {activeTab === 3 && <RAGASEvaluation />}
      </div>
    </div>
  )
}

export default App
