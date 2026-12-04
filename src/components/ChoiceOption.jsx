const ChoiceOption = ({ questionId, option }) => {
    const handleChange = (event) => {
        console.log("Opción seleccionada:", {
            questionId,
            value: event.target.value,
        });
    };

    return (
        <div className="choice-option">
            <input
                id={`question-${questionId}-option-${option.value}`}
                name={`question-${questionId}`}
                type="radio"
                value={option.value}
                onChange={handleChange}
            />

            <label htmlFor={`question-${questionId}-option-${option.value}`}>
                {option.label}
            </label>
        </div>
    );
};

export default ChoiceOption;