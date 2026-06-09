import React, { useEffect, useState } from "react";

function Suggestion() {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/Suggestion")
      .then((res) => res.json())
      .then((data) => setSuggestions(data));
  }, []);

  return (
    <div className="suggestion-container">
      <div className="suggestion-header">
        <h5>Suggested for you</h5>
        <span>See All</span>
      </div>

      {suggestions.map((user) => (
        <div className="suggestion-user" key={user.id}>
          <div className="user-info">
            <img src={user.profilePic} alt="" />
            <div>
              <h6>{user.username}</h6>
              <small>{user.name}</small>
            </div>
          </div>

          <button>Follow</button>
        </div>
      ))}
    </div>
  );
}

export default Suggestion;