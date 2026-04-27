import type { StatsDisplayProps } from "../../types";

/**
 *  StatsDisplay Component - Displays character count, word count, and reading time
 *  - Accepts stats object and optional showReadingTime flag as props
 *  - Renders the stats in a simple layout with conditional reading time display  
 */
function StatsDisplay({ stats, showReadingTime = true }: StatsDisplayProps    ) {

    return (
        <div className="flex justify-between items-center w-full bg-gray-100 p-4">

            <div className="w-1/3 text-left">
                <span>Characters: {stats.characterCount}</span>
            </div>

            <div className="w-1/3 text-center">
                <span>Words: {stats.wordCount}</span>
            </div>

            <div className="w-1/3 text-right">
                <span>Reading Time:  {showReadingTime? stats.readingTime : ""}</span>
            </div>
 
        </div>
    )
}

export default StatsDisplay