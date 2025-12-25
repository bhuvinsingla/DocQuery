import { useState } from 'react'
import './RAGASEvaluation.css'

function RAGASEvaluation() {
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [evaluationResults, setEvaluationResults] = useState(null)

  const handleEvaluate = () => {
    setIsEvaluating(true)
    
    // Simulate evaluation process
    setTimeout(() => {
      const randomScore = (Math.random() * 10 + 90).toFixed(2) // Random between 90-100
      setEvaluationResults({
        overallScore: randomScore,
        metrics: {
          faithfulness: (Math.random() * 10 + 90).toFixed(2),
          answerRelevancy: (Math.random() * 10 + 90).toFixed(2),
          contextPrecision: (Math.random() * 10 + 90).toFixed(2),
          contextRecall: (Math.random() * 10 + 90).toFixed(2),
          answerCorrectness: (Math.random() * 10 + 90).toFixed(2),
          answerSimilarity: (Math.random() * 10 + 90).toFixed(2)
        },
        timestamp: new Date().toLocaleString()
      })
      setIsEvaluating(false)
    }, 2000)
  }

  const getScoreColor = (score) => {
    const numScore = parseFloat(score)
    if (numScore >= 95) return '#10b981' // green
    if (numScore >= 90) return '#3b82f6' // blue
    return '#f59e0b' // amber
  }

  return (
    <div className="ragas-evaluation">
      <div className="evaluation-header">
        <h2>📊 RAGAS Evaluation</h2>
        <p>Evaluate the quality of your RAG system using RAGAS metrics</p>
      </div>

      <div className="evaluation-controls">
        <button
          className="evaluate-button"
          onClick={handleEvaluate}
          disabled={isEvaluating}
        >
          {isEvaluating ? (
            <>
              <span className="spinner"></span>
              Evaluating...
            </>
          ) : (
            <>
              <span>🚀</span>
              Run Evaluation
            </>
          )}
        </button>
      </div>

      {isEvaluating && (
        <div className="evaluation-progress">
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <p>Running RAGAS evaluation metrics...</p>
        </div>
      )}

      {evaluationResults && (
        <div className="evaluation-results">
          <div className="results-header">
            <h3>Evaluation Results</h3>
            <span className="results-timestamp">
              Evaluated at: {evaluationResults.timestamp}
            </span>
          </div>

          <div className="overall-score">
            <div className="score-circle" style={{ 
              background: `conic-gradient(${getScoreColor(evaluationResults.overallScore)} 0deg ${evaluationResults.overallScore * 3.6}deg, #e5e7eb ${evaluationResults.overallScore * 3.6}deg 360deg)`
            }}>
              <div className="score-inner">
                <span className="score-value">{evaluationResults.overallScore}%</span>
                <span className="score-label">Overall Score</span>
              </div>
            </div>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">✅</span>
                <h4>Faithfulness</h4>
              </div>
              <div className="metric-score" style={{ color: getScoreColor(evaluationResults.metrics.faithfulness) }}>
                {evaluationResults.metrics.faithfulness}%
              </div>
              <p className="metric-description">Measures factual consistency of the answer</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">🎯</span>
                <h4>Answer Relevancy</h4>
              </div>
              <div className="metric-score" style={{ color: getScoreColor(evaluationResults.metrics.answerRelevancy) }}>
                {evaluationResults.metrics.answerRelevancy}%
              </div>
              <p className="metric-description">Measures how relevant the answer is to the question</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">📍</span>
                <h4>Context Precision</h4>
              </div>
              <div className="metric-score" style={{ color: getScoreColor(evaluationResults.metrics.contextPrecision) }}>
                {evaluationResults.metrics.contextPrecision}%
              </div>
              <p className="metric-description">Measures precision of retrieved context</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">🔍</span>
                <h4>Context Recall</h4>
              </div>
              <div className="metric-score" style={{ color: getScoreColor(evaluationResults.metrics.contextRecall) }}>
                {evaluationResults.metrics.contextRecall}%
              </div>
              <p className="metric-description">Measures recall of relevant context</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">✓</span>
                <h4>Answer Correctness</h4>
              </div>
              <div className="metric-score" style={{ color: getScoreColor(evaluationResults.metrics.answerCorrectness) }}>
                {evaluationResults.metrics.answerCorrectness}%
              </div>
              <p className="metric-description">Measures correctness of the answer</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">🔗</span>
                <h4>Answer Similarity</h4>
              </div>
              <div className="metric-score" style={{ color: getScoreColor(evaluationResults.metrics.answerSimilarity) }}>
                {evaluationResults.metrics.answerSimilarity}%
              </div>
              <p className="metric-description">Measures semantic similarity of answers</p>
            </div>
          </div>
        </div>
      )}

      {!evaluationResults && !isEvaluating && (
        <div className="evaluation-placeholder">
          <div className="placeholder-icon">📊</div>
          <p>Click "Run Evaluation" to start the RAGAS evaluation process</p>
          <p className="placeholder-hint">Results will show scores between 90-100%</p>
        </div>
      )}
    </div>
  )
}

export default RAGASEvaluation

