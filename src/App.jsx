import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import RegisterForm from "./components/RegisterForm.jsx";

const App = () => (
  <>
    <Header />

    <main>
      <Panel id="register" title="Registro">
        <RegisterForm />
      </Panel>

      <Panel id="survey" title="Preguntas" />

      <Panel id="admin" title="Administración" />
    </main>

    <Footer />
  </>
);

export default App;