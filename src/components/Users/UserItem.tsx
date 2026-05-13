import type { User } from "../../types";

interface Props {
  user: User;
}

const UserItem: React.FC<Props> = ({ user }) => {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>

        <p className="card-text mb-1">{user.email}</p>

        <p className="card-text mb-1">Role: {user.role}</p>

        <p className={user.active ? "text-success" : "text-danger"}>
          {user.active ? "Active" : "Inactive"}
        </p>
      </div>
    </div>
  );
};

export default UserItem;
