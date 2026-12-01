import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";

const App = () => (
  <>
    <Header />

    <main>
      <Panel id="register" title="Registro" />

      <Panel id="survey" title="Preguntas" />

      <Panel id="admin" title="Administración" />
    </main>

    <Footer />
  </>
);

export default App;