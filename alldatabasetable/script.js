function loadUsers() {
  const URL = 'http://127.0.0.1:1234/users';

  fetch(URL)
    .then(res => res.json())
    .then(data => {
      const rows = data.map(user => `
  <tr id="row-${user.id}">   <!-- ✅ ADD THIS -->
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.username}</td>
    <td>${user.email}</td>
    <td>${user.password}</td>
    <td>${user.created_by}</td>
    <td>${user.is_active}</td>
    <td>${user.soft_delete}</td>
    <td>${user.modified_date}</td>
    <td>
      <button onclick="deleteUser('${user.username}', ${user.id})">
        Delete
      </button>
    
  </tr>
`).join("");

      document.getElementById('onetwo').innerHTML = rows;
    })
    .catch(err => console.error("Fetch Error:", err));
}

loadUsers();




// delete single user

function deleteUser(username) {
  if (!confirm("Are you sure you want to delete this user?")) return;

  fetch(`http://127.0.0.1:1234/soft_delete/${username}`, {
    method: "DELETE"
  })
    
    .then(data => {
      alert(data.message);

 
      const row = document.getElementById(`row-${userId}`);
      if (row) 
        row.remove();
    })
    .catch(err => console.error(err));
}

// all user delete
function deleteAllUsers() {
  if (!confirm("Are you sure you want to delete all users?")) return;
  fetch("http://127.0.0.1:1234/deleteallusers", {
    method: "DELETE"
  })
    .then(data => {
      alert(data.message);
      loadUsers(); // Refresh the table after deletion
    })
    .catch(err => console.error(err));
}





// restore all user 
const restoreForm = document.getElementById("restoreForm");
const msgRestore = document.getElementById("msgRestore");

restoreForm.addEventListener("submit", async function(e) {
  e.preventDefault(); // prevent form reload

  try {
    const res = await fetch("http://127.0.0.1:1234/restoredataall", {
      method: "GET",  // your FastAPI endpoint is GET
      headers: {
        "Content-Type": "application/json"
      }
    });

    const data = await res.json();

    if (!res.ok) {
      msgRestore.style.color = "red";
      msgRestore.textContent = data.detail || "Restore failed";
      return;
    }

    msgRestore.style.color = "green";
    msgRestore.textContent = data.message;

    // Optional: reload users table after restore
    if (typeof loadUsers === "function") loadUsers();

  } catch (err) {
    console.error("Restore Error:", err);
    msgRestore.textContent = "Error connecting to server";
  }
});