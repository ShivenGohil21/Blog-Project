import { useEffect, useState } from "react";
import Post from "../post/Post";
import "./posts.css";
import { getBlogs } from "../../api/client";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    getBlogs()
      .then((data) => {
        if (isMounted) {
          setPosts(Array.isArray(data) ? data : []);
        }
      })
      .catch((err) => {
        if (isMounted) setError(err.message || "Failed to load posts");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div className="posts">Loading...</div>;
  }

  if (error) {
    return <div className="posts">{error}</div>;
  }

  return (
    <div className="posts">
      {posts.map((post) => (
        <Post key={post._id} post={post} />
      ))}
    </div>
  );
}
