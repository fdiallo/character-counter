import { useState } from 'react'
import './App.css'
import { TextInput } from './components/TextInput/TextInput'
import StatsDisplay from './components/StatsDisplay/StatsDiplay'
import type { TextStats } from './types'
import { CharacterCounter } from './components/CharacterCounter/CharacterCounter'

/**
 * App Component - Main entry point of the application    
 * - Manages state for character count, word count, and reading time
 * - Renders TextInput, StatsDisplay, and CharacterCounter components
 * - Updates stats based on user input in TextInput 
 */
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
      /** TextInput Component - A controlled textarea input for user text entry
       *  - Accepts onTextChange callback to update parent component with current text
       *  - Optional placeholder and initial value props for customization    
       */
      <TextInput onTextChange={(text) => {
        setCount(text.length)
        setWordCount(text.trim().split(/\s+/).length)
        // Assuming average reading speed of 50 words per minute
        setReadingTime(Math.ceil(text.trim().split(/\s+/).length / 50)) 
      }} />

      <br /><br />

      <StatsDisplay stats={textStats} showReadingTime={true} />

      <br /><br />

      <CharacterCounter minWords={25} maxWords={100} />

    </div>

  )
}

export default App
