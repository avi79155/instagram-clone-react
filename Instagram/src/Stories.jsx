import React, { useEffect, useState } from "react";

function Stories() {
  const [stories, setStories] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/stories")
      .then((res) => res.json())
      .then((data) => setStories(data));

    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="stories">
      {stories.map((story) => {
        const user = users.find(
          (u) => Number(u.id) === Number(story.userId)
        );

        return (
          <div className="story" key={story.id}>
            <img
              src={user?.profilePic}
              alt={user?.username}
            />
            <p>{user?.username}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Stories;
