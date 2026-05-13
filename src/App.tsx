import { useState } from "react";

import Toolbar from "./components/Toolbar/Toolbar";
import UserForm from "./components/UserForm/UserForm";
import Users from "./components/Users/Users";

import type { User } from "./types";

const App = () => {
  const [users, setUsers] = useState<User[]>([]);

  const addUser = (user: User) => {
    setUsers((prev) => [...prev, user]);
  };

  return (
    <>
      <header>
        <Toolbar />
      </header>

      <main className="container mt-4">
        <div className="row">
          <div className="col-4">
            <UserForm onSubmit={addUser} />
          </div>

          <div className="col-8">
            <Users users={users} />
          </div>
        </div>
      </main>
    </>
  );
};

export default App;
