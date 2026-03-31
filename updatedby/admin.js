const form = document.getElementById("registerForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", async function(e) {
  e.preventDefault(); // stop page reload

  const userData = {
    name: document.getElementById("name").value,
    username: document.getElementById("username").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
    created_by: document.getElementById("created_by").value
  };

  try {
    const res = await fetch("http://127.0.0.1:1234/register", {
        
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)
    });
    colsole.log(userData);

    const data = await res.json();

    if (!res.ok) {
      msg.style.color = "red";
      msg.textContent = data.detail || "Registration failed";
      return;
    }

    msg.style.color = "green";
    msg.textContent = data.message;

    form.reset(); // clear form

  } catch (err) {
    console.error(err);
    msg.textContent = "Error connecting to server";
  }
});