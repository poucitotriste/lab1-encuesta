const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
    const handleChange = (event) => {
        onAnswer(questionId, event.target.value);
    };

    return (
        <div className="choice-option">
            <input
                id={`question-${questionId}-option-${option.value}`}
                name={`question-${questionId}`}
                type="radio"
                value={option.value}
                checked={checked}
                onChange={handleChange}
            />

            <label htmlFor={`question-${questionId}-option-${option.value}`}>
                {option.label}
            </label>
        </div>
    );
};

export default ChoiceOption;