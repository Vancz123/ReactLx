import { useState } from "react";
import "./delete.css";

export default function Delete() {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <section className="delete-exercise" aria-label="Delete confirmation exercise">
      {showAlert && (
        <div
          className="delete-alert"
          role="alert"
          tabIndex={0}
          onClick={() => setShowAlert(false)}
        >
          <h2>Are you sure?</h2>
          <p>These changes can&apos;t be reverted!</p>
          <span className="delete-alert-action">Proceed</span>
        </div>
      )}
      <button
        className="delete-button"
        type="button"
        onClick={() => setShowAlert(true)}
      >
        Delete
      </button>
    </section>
  );
}
