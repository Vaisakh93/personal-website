import React from "react";

function Home() {
  const headingColor = "lightblue";

  const showEnthusiasm = () => {
    document.getElementById("homeMsg").innerText =
      "Hello from React! I love this page!";
    document.getElementById("homeHeading").style.backgroundColor =
      headingColor;
  };

  return (
    <div className="card p-4 mb-4">
      <h3 id="homeHeading">This is the Home Page</h3>

      <button className="btn btn-primary mb-3" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>

      <p id="homeMsg">Click the button to see my enthusiasm!</p>
    </div>
  );
}

export default Home;
