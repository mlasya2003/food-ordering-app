import React from "react";
import "../styles/Toast.css";

function Toast({ message }) {
  if (!message) return null; // nothing to show

  return (
    <div className="toast">
      {message}
    </div>
  );
}

export default Toast;
