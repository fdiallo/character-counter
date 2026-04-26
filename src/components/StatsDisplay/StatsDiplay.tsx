import type { StatsDisplayProps } from "../../types";


function StatsDisplay({ stats, showReadingTime = true }: StatsDisplayProps    ) {

    return (
        <div className="flex justify-between items-center w-full bg-gray-100 p-4">

            {/* Left */}
            <div className="w-1/3 text-left">
                <span>Left: {stats.characterCount}</span>
            </div>

            {/* Center */}
            <div className="w-1/3 text-center">
                <span>Center: {stats.wordCount}</span>
            </div>

            {/* Right */}
            <div className="w-1/3 text-right">
                <span>Right:  {showReadingTime? stats.readingTime : ""}</span>
            </div>
        </div>
    )
}

export default StatsDisplay