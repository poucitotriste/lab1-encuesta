import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import QuestionCard from "./components/QuestionCard.jsx";
import questions from "./data/questions.js";

const App = () => (
  <>
    <Header />

    <main>
      <Panel id="register" title="Registro">
        <RegisterForm />
      </Panel>

      <Panel id="survey" title="Preguntas">
        <QuestionCard
          question={questions[0]}
          number={1}
          total={questions.length}
        />

        <QuestionCard
          question={questions[1]}
          number={2}
          total={questions.length}
        />

        <QuestionCard
          question={questions[2]}
          number={3}
          total={questions.length}
        />
      </Panel>

      <Panel id="admin" title="Administración" />
    </main>

    <Footer />
  </>
);

export default App;