import type { TextInputProps } from "../../types";

/**
 *  TextInput Component - A controlled textarea input for user text entry
 *  - Accepts onTextChange callback to update parent component with current text
 *  - Optional placeholder and initial value props for customization      
 */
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
        rows={5}
      />
    </div>
  );
};