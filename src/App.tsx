import Toolbar from "./components/Toolbar/Toolbar";
import UserForm from "./components/UserForm/UserForm";


const App = () => {
  return (
    <>
      <header>
        <Toolbar />
      </header>

      <main className="container mt-4">
        <div className="row">
          <div className="col-4">
            <UserForm />
          </div>

          <div className="col-8">

          </div>
        </div>
      </main>
    </>
  );
};

export default App;
