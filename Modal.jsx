import React from "react";

export default function Modal({ email, onClose }) {
  return (
    <div className="modal active" onClick={(e) => e.target.classList.contains("modal") && onClose()}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h3>Email Details</h3>
        <p><b>From:</b> {email.from}</p>
        <p><b>Subject:</b> {email.subject}</p>
        <p><b>Body:</b> {email.body}</p>
      </div>
    </div>
  );
}