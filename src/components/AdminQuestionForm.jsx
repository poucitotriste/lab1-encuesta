const AdminQuestionForm = () => (
    <form>
        <div className="form-field">
            <label htmlFor="admin-question-text">
                Texto de la pregunta
            </label>

            <input
                id="admin-question-text"
                name="questionText"
                type="text"
            />
        </div>

        <div className="form-field">
            <label htmlFor="admin-question-type">
                Tipo de pregunta
            </label>

            <select
                id="admin-question-type"
                name="questionType"
                defaultValue="single"
            >
                <option value="single">Opción única</option>
                <option value="text">Texto libre</option>
            </select>
        </div>

        <div className="form-field">
            <label htmlFor="admin-question-options">
                Opciones (una por línea)
            </label>

            <textarea
                id="admin-question-options"
                name="options"
                rows={3}
            />
        </div>

        <div className="checkbox-field">
            <input
                id="admin-question-required"
                name="required"
                type="checkbox"
            />

            <label htmlFor="admin-question-required">
                Obligatoria
            </label>
        </div>

        <button type="button">Agregar pregunta</button>
    </form>
);

export default AdminQuestionForm;