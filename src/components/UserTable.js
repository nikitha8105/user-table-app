import React from "react";
import UserRow from "./UserRow";
import "./UserTable.css";

function UserTable() {

  const users = [
    { id: 1, name: "Nikitha", email: "nikitha@gmail.com" },
    { id: 2, name: "Karthik", email: "karthik@gmail.com" },
    { id: 3, name: "Mythri", email: "mythri@gmail.com" },
    { id: 4, name: "Pravalika", email: "pravalika@gmail.com" },
    { id: 5, name: "Deeksha", email: "deeksha@gmail.com" }
  ];

  return (
    <div className="table-container">

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default UserTable;