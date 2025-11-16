import React from 'react'
import CodeEditor from './components/CodeEditor'
import ReviewList from './components/ReviewList'

export default function App() {
  return (
    <div style={{padding: 24, fontFamily: 'Arial, sans-serif'}}>
      <h1>SmartReview — AI Code Review Assistant</h1>
      <div style={{display: 'flex', gap: 24}}>
        <div style={{flex: 2}}>
          <CodeEditor />
        </div>
        <div style={{flex: 1}}>
          <ReviewList />
        </div>
      </div>
    </div>
  )
}