import { useEffect } from "react";
import UsersStore from "../store/UsersStore";

const Users = () => {
  const { users, loading, error, fetchUsers } = UsersStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
            <h4>
      <p>{user.title}</p>
      <h2>{user.id}</h2>
      <p>{user.body}</p>
 </h4>

        </div>
      ))}
    </div>
  );
};

export default Users;
