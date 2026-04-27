import type { CharacterCounterProps } from "../../types";

/**
 *  CharacterCounter Component - Displays minimum and maximum word count limits
 *  - Accepts minWords and maxWords as props
 *  - Renders the limits in a simple layout   
 */
export function CharacterCounter({minWords, maxWords}: CharacterCounterProps) {

    return (
        <div>
             <div>
                <span>Min: {minWords} | Max: {maxWords}</span>
            </div>
        </div>
    )
}