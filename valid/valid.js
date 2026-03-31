function loadUsers() {
  const URL = 'http://127.0.0.1:1234/allusers';

  fetch(URL)
    .then(res => res.json())
    .then(data => {
      const rows = data.map(user => `
        <tr>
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
      <button onclick="deletehardUser('${user.username}', ${user.id})">
        Delete
      </button>
      <button onclick="restoreDataSingle('${user.username}')">
        Restore
      </button>
    </td>
        </tr>
      `).join("");

      document.getElementById('onetwothree').innerHTML = rows;
    })
    .catch(err => console.error("Fetch Error:", err));
}

loadUsers();

function deletehardUser(username) {
  if (!confirm("Are you sure you want to delete this user?")) return;

  fetch(`http://127.0.0.1:1234/hard_delete/${username}`, {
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




function restoreDataSingle(username) {
  if (!confirm("Are you sure you want to restore this user?")) return;
  fetch(`http://127.0.0.1:1234/restoredataall/${username}`, {
    method: "POST"
  })
    .then(response => response.json())
    .then(data => {
      alert(data.message);
      loadUsers();
    })
    .catch(err => console.error(err));
}