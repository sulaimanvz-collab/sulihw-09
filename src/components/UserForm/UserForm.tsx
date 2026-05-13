import { useState } from "react";
import type { User, UserMutation } from "../../types";

interface Props {
  onSubmit: (user: User) => void;
}

const UserForm: React.FC<Props> = ({ onSubmit }) => {
  const [user, setUser] = useState<UserMutation>({
    name: "",
    email: "",
    active: false,
    role: "user",
  });

  const changeUser = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const changeCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.checked,
    }));
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit({
      id: Math.random().toString(),
      ...user,
    });

    setUser({
      name: "",
      email: "",
      active: false,
      role: "user",
    });
  };

  return (
    <form onSubmit={onFormSubmit}>
      <h4 className="mb-3">Create User</h4>

      <div className="mb-3">
        <label className="form-label">Name</label>

        <input
          type="text"
          name="name"
          className="form-control"
          value={user.name}
          onChange={changeUser}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>

        <input
          type="email"
          name="email"
          className="form-control"
          value={user.email}
          onChange={changeUser}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Role</label>

        <select
          name="role"
          className="form-select"
          value={user.role}
          onChange={changeUser}
        >
          <option value="user">User</option>

          <option value="editor">Editor</option>

          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="form-check mb-3">
        <input
          type="checkbox"
          name="active"
          className="form-check-input"
          checked={user.active}
          onChange={changeCheckbox}
        />

        <label className="form-check-label">Active</label>
      </div>

      <button type="submit" className="btn btn-primary">
        Create
      </button>
    </form>
  );
};

export default UserForm;
