const ChoiceOption = ({ questionId, option }) => (
    <div className="choice-option">
        <input
            id={`question-${questionId}-option-${option.value}`}
            name={`question-${questionId}`}
            type="radio"
            value={option.value}
        />

        <label htmlFor={`question-${questionId}-option-${option.value}`}>
            {option.label}
        </label>
    </div>
);

export default ChoiceOption;