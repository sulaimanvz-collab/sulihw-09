import UserItem from "./UserItem";
import type { User } from "../../types";

interface Props {
  users: User[];
}

const Users: React.FC<Props> = ({ users }) => {
  console.log(users);

  return (
    <>
      <h4 className="mb-3">Users</h4>

      <UserItem />
      <UserItem />
      <UserItem />
    </>
  );
};

export default Users;
