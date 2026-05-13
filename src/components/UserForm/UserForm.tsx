const UserForm = () => {
  return (
    <form>
      <h4 className="mb-3">Create User</h4>

      <div className="mb-3">
        <label className="form-label">Name</label>

        <input type="text" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>

        <input type="email" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Role</label>

        <select className="form-select">
          <option value="user">User</option>

          <option value="editor">Editor</option>

          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="form-check mb-3">
        <input type="checkbox" className="form-check-input" />

        <label className="form-check-label">Active</label>
      </div>

      <button type="submit" className="btn btn-primary">
        Create
      </button>
    </form>
  );
};

export default UserForm;
