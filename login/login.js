const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");

loginForm.addEventListener("submit", async function(e) {
  e.preventDefault(); // Prevent page reload

  const loginData = {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  };

  try {
    const res = await fetch("http://127.0.0.1:1234/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(loginData)
    });

    const data = await res.json();

    if (!res.ok) {
      loginMsg.style.color = "red";
      loginMsg.textContent = data.detail || "Login failed";
      return;
    }

    loginMsg.style.color = "green";
    loginMsg.textContent = data.message;

     ;

  } catch (err) {
    console.error(err);
    loginMsg.textContent = "Error connecting to server";
  }
});