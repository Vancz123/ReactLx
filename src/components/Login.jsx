import { useState } from "react";
import ButtonComponent from "./ButtonComponent.jsx";
import "./Login.css";

export default function Login({ user = "Gabriel" }) {
  const [isActive, setIsActive] = useState(false);

  function handleLogin() {
    setIsActive(true);
    console.log(`Ola ${user}!`);
    alert(`Ola ${user}!`);
  }

  return (
    <section className="login-panel" aria-labelledby="login-title">
      <h2 id="login-title">Login</h2>
      <div className="login-fields">
        <label className="login-field">
          <span>Email</span>
          <input type="email" aria-label="Email" disabled />
        </label>
        <label className="login-field">
          <span>Password</span>
          <input type="password" aria-label="Password" disabled />
        </label>
      </div>
      <ButtonComponent isActive={isActive} functionForClick={handleLogin}>
        Login
      </ButtonComponent>
    </section>
  );
}
