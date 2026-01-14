import React from "react";

function About() {
  const headingColor = "lightblue";

  const showEnthusiasm = () => {
    document.getElementById("aboutMsg").innerText =
      "Hello from React! I love this page!";
    document.getElementById("aboutHeading").style.backgroundColor =
      headingColor;
  };

  return (
    <div className="card p-4 mb-4">
      <h3 id="aboutHeading">This is the About Page</h3>

      <button className="btn btn-primary mb-3" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>

      <p id="aboutMsg">Click the button to see my enthusiasm!</p>
    </div>
  );
}

export default About;
