// src/pages/read/Read.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getBlogById } from "../../api/client";
import "./Read.css";

export default function Read() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await getBlogById(postId);
        setPost(data);
      } catch (err) {
        console.error("Error fetching post:", err);
      }
    };
    fetchPost();
  }, [postId]);

  if (!post) return <p>Loading...</p>;

  return (
    <div className="read">
      <div className="readWrapper">
        {/* ✅ Title */}
        <h1 className="readTitle">{post.title}</h1>

        {/* ✅ Image */}
        {post.image && (
          <img src={post.image} alt={post.title} className="readImg" />
        )}

        {/* ✅ Date in center */}
        <div className="readInfo">
          <p className="readDate">{new Date(post.createdAt).toDateString()}</p>
        </div>

        {/* ✅ Content */}
        <p className="readDesc">{post.content}</p>

                
      </div>
    </div>
  );
}
