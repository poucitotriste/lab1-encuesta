const TextAnswer = ({ questionId }) => (
    <div className="form-field">
        <label htmlFor={`question-${questionId}-answer`}>
            Tu respuesta
        </label>

        <textarea
            id={`question-${questionId}-answer`}
            name={`question-${questionId}`}
            rows={3}
        />
    </div>
);

export default TextAnswer;