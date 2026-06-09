import React, { useEffect, useState } from "react";

function Post() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log(err));

    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-3">
      {posts.map((post) => {
        const user = users.find(
          (u) => Number(u.id) === Number(post.userId)
        );

        return (
          <div
            key={post.id}
            style={{
              maxWidth: "400px",
              margin: "20px auto",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
            }}
          >
            {/* Profile Section */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "10px",
              }}
            >
              <img
                src={user?.profilePic || "/images/profile1.jpg"}
                alt={user?.name}
                width="40"
                height="40"
                style={{
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />

              <h5 style={{ margin: 0 }}>{user?.name}</h5>
            </div>

            {/* Post Image */}
            <img
              src={post.image}
              alt="post"
              width="100%"
              style={{
                borderRadius: "8px",
              }}
            />

            {/* Icons */}
            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "10px",
                fontSize: "20px",
              }}
            >
              <i className="bi bi-heart"></i>
              <i className="bi bi-chat"></i>
              <i className="bi bi-send"></i>
            </div>

            {/* Likes */}
            <b>{post.likes} Likes</b>

            {/* Caption */}
            <p>
              <b>{user?.username}</b> {post.caption}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default Post;