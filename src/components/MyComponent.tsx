import type { CharacterCounterProps, TextInputProps } from "../types";
import type { StatsDisplayProps } from "../types";

export const TextInput: React.FC<TextInputProps> = ({
  onTextChange,
  placeholder = 'Start typing...',
  initialValue = ''
}) => {
  return (
    <div className="w-full">
      <textarea
        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder={placeholder}
        defaultValue={initialValue}
        onChange={(e) => onTextChange(e.target.value)}
        rows={6}
      />
    </div>
  );
};


export function StatsDisplay({ stats, showReadingTime = true }: StatsDisplayProps    ) {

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

export function CharacterCounter({minWords, maxWords, targetReadingTime}: CharacterCounterProps) {

    return (
        <div>
            <span>{minWords}</span>
            <span>{maxWords}</span>
            <span>{targetReadingTime}</span>
        </div>
    )
}
