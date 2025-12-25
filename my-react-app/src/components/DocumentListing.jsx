import { useState } from 'react'
import './DocumentListing.css'

function DocumentListing() {
  // Mock data for uploaded documents
  const [documents] = useState([
    {
      id: 1,
      name: 'SIA_118-251_Allg_Bedingungen_Estriche_Innenbereich.pdf',
      size: '253.33 KB',
      uploadDate: 'Dec 20, 2025',
      chunks: 45,
      embeddings: 'Stored',
      status: 'Processed'
    },
    {
      id: 2,
      name: 'VKF_Fire_Safety_Regulations_2024.pdf',
      size: '1.2 MB',
      uploadDate: 'Dec 21, 2025',
      chunks: 128,
      embeddings: 'Stored',
      status: 'Processed'
    },
    {
      id: 3,
      name: 'SUVA_Workplace_Safety_Guidelines.pdf',
      size: '856.7 KB',
      uploadDate: 'Dec 22, 2025',
      chunks: 92,
      embeddings: 'Stored',
      status: 'Processed'
    },
    {
      id: 4,
      name: 'Building_Code_Standards_2025.pdf',
      size: '2.1 MB',
      uploadDate: 'Dec 23, 2025',
      chunks: 201,
      embeddings: 'Stored',
      status: 'Processed'
    }
  ])

  const [searchQuery, setSearchQuery] = useState('')

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="document-listing">
      <div className="listing-header">
        <h2>📄 Document Listing</h2>
        <p>View all uploaded documents with their chunks and embeddings status</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search documents by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="documents-table-container">
        <table className="documents-table">
          <thead>
            <tr>
              <th>Document Name</th>
              <th>Size</th>
              <th>Upload Date</th>
              <th>Chunks</th>
              <th>Embeddings</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDocuments.length > 0 ? (
              filteredDocuments.map((doc) => (
                <tr key={doc.id}>
                  <td>
                    <div className="document-name-cell">
                      <span className="doc-icon">📄</span>
                      <span className="doc-name">{doc.name}</span>
                    </div>
                  </td>
                  <td>{doc.size}</td>
                  <td>{doc.uploadDate}</td>
                  <td>
                    <span className="chunks-badge">{doc.chunks}</span>
                  </td>
                  <td>
                    <span className="embeddings-status">{doc.embeddings}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${doc.status.toLowerCase()}`}>
                      {doc.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn view-btn" title="View">
                        👁️
                      </button>
                      <button className="action-btn download-btn" title="Download">
                        ⬇️
                      </button>
                      <button className="action-btn delete-btn" title="Delete">
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-documents">
                  No documents found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="listing-summary">
        <p>Total Documents: <strong>{documents.length}</strong></p>
        <p>Total Chunks: <strong>{documents.reduce((sum, doc) => sum + doc.chunks, 0)}</strong></p>
      </div>
    </div>
  )
}

export default DocumentListing

