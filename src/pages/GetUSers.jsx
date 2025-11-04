// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";

// const GetUsers = () => {
//   const [users, setUsers] = useState([]);

//   // Fetch users when the component mounts
//   useEffect(() => {
//     axios
//       .get("http://localhost:3003/users")
//       .then((res) => setUsers(res.data))
//       .catch((err) => console.error("Error fetching users:", err));
//   }, []);

//   // Delete a user by ID
//   const deleteUser = (id) => {
//     axios
//       .delete(`http://localhost:3003/users/${id}`)
//       .then(() => {
//         alert("User deleted successfully!");
//         setUsers(users.filter((user) => user.id !== id)); // Refresh UI
//       })
//       .catch((err) => console.error("Error deleting user:", err));
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "20px" }}>
//       <h1>Welcome to Get Users Page</h1>

//       {/* Add new user */}
//       <Link to="/add">
//         <button style={{ marginBottom: "10px" }}>Add +</button>
//       </Link>

//       <table border={1} cellPadding={8} style={{ margin: "0 auto" }}>
//         <thead>
//           <tr>
//             <th>S.No</th>
//             <th>Name</th>
//             <th>Username</th>
//             <th>Email ID</th>
//             <th>Operations</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.length > 0 ? (
//             users.map((user, index) => (
//               <tr key={user.id}>
//                 <td>{index + 1}</td>
//                 <td>{user.name}</td>
//                 <td>{user.username}</td>
//                 <td>{user.email}</td>
//                 <td>
//                   <Link to={`/edit/${user.id}`}>
//                     <button>Update</button>
//                   </Link>
//                   &nbsp;
//                   <button onClick={() => deleteUser(user.id)}>Delete</button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="5" style={{ textAlign: "center" }}>
//                 No users found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default GetUsers;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const GetUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
    alert("User deleted (mock delete — not real API)");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Welcome to Get Users Page</h1>
      <Link to="/add">
        <button style={{ marginBottom: "10px" }}>Add +</button>
      </Link>

      <table border={1} cellPadding={8} style={{ margin: "0 auto" }}>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email ID</th>
            <th>Operations</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                  <Link to={`/edit/${user.id}`}>
                    <button>Update</button>
                  </Link>
                  &nbsp;
                  <button onClick={() => deleteUser(user.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default GetUsers;

