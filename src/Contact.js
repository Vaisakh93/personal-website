import React from "react";

function Contact() {
  const headingColor = "lightblue";

  const showEnthusiasm = () => {
    document.getElementById("contactMsg").innerText =
      "Hello from React! I love this page!";
    document.getElementById("contactHeading").style.backgroundColor =
      headingColor;
  };

  return (
    <div className="card p-4 mb-4">
      <h3 id="contactHeading">This is the Contact Page</h3>

      <button className="btn btn-primary mb-3" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>

      <p id="contactMsg">Click the button to see my enthusiasm!</p>
    </div>
  );
}

export default Contact;
