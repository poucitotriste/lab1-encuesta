const RegisterForm = () => (
    <form>
        <div className="form-field">
            <label htmlFor="register-name">Nombre</label>
            <input
                id="register-name"
                name="name"
                type="text"
                autoComplete="name"
            />
        </div>

        <div className="form-field">
            <label htmlFor="register-email">Correo</label>
            <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                aria-describedby="email-hint"
            />
            <p id="email-hint" className="field-help">
                Usa tu correo institucional.
            </p>
        </div>

        <div className="form-field">
            <label htmlFor="register-career">Carrera</label>
            <input
                id="register-career"
                name="career"
                type="text"
            />
        </div>

        <button type="button">Comenzar encuesta</button>
    </form>
);

export default RegisterForm;