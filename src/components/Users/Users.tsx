import UserItem from "./UserItem";

import type { User } from "../../types";

interface Props {
  users: User[];
}

const Users: React.FC<Props> = ({ users }) => {
  return (
    <>
      <h4 className="mb-3">Users</h4>

      {users.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </>
  );
};

export default Users;
