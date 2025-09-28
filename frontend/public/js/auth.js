document.addEventListener("DOMContentLoaded", () => {
  // REGISTER
  const registerForm = document.querySelector("#registerForm, .register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      // show feedback
      let msgEl = document.getElementById("registerMessage");
      if (!msgEl) {
        msgEl = document.createElement("p");
        msgEl.id = "registerMessage";
        registerForm.appendChild(msgEl);
      }
      msgEl.innerText =
        data.message || (res.ok ? "Registered successfully ✅" : "Registration failed ❌");
    });
  }

  // LOGIN
  const loginForm = document.querySelector("#loginForm, .login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Login successful!");
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "user.html";
      } else {
        let msgEl = document.getElementById("loginMessage");
        if (!msgEl) {
          msgEl = document.createElement("p");
          msgEl.id = "loginMessage";
          loginForm.appendChild(msgEl);
        }
        msgEl.innerText = data.message || "Login failed ❌";
      }
    });
  }
});
