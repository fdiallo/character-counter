import { useState } from 'react'
import './App.css'
import { TextInput } from './components/TextInput/TextInput'
import StatsDisplay from './components/StatsDisplay/StatsDiplay'
import type { TextStats } from './types'

function App() {
  const [count, setCount] = useState(0)
  const [wordCount, setWordCount] = useState(0)
  const [readingTime, setReadingTime] = useState(0)

  const textStats: TextStats = {
    characterCount: count,
    wordCount: wordCount,
    readingTime: readingTime
  }

  return (
    <div>
      <TextInput onTextChange={() => setCount(count)} />

      <StatsDisplay stats={textStats} showReadingTime={true} />
    </div>
    
  )
}

export default App
