import { useState } from "react";
import { Link } from "react-router-dom";
import "./post.css";
import { toggleLikeBlog } from "../../api/client";

export default function Post({ post }) {
  const placeholder =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="300">
        <rect width="100%" height="100%" fill="#f0f0f0"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#888" font-family="Arial" font-size="20">No Image</text>
      </svg>`
    );
  const imageUrl = post.image || placeholder;
  const title = post.title || "Untitled";
  const contentPreview = (post.content || "").slice(0, 180) + ((post.content || "").length > 180 ? "..." : "");
  const categories = [];
  const initialLikes = Array.isArray(post.likes) ? post.likes.length : 0;
  const [likesCount, setLikesCount] = useState(initialLikes);
  const [liking, setLiking] = useState(false);
  const [liked, setLiked] = useState(() => {
    try {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user") || "null");
      if (!token || !user || !post.likes) return false;
      return post.likes.some((u) => String(u) === String(user._id));
    } catch {
      return false;
    }
  });

  const onToggleLike = async () => {
    const token = localStorage.getItem("token");
    if (!token) return; // require login
    try {
      setLiking(true);
      // optimistic UI
      setLiked((prev) => !prev);
      setLikesCount((c) => (liked ? Math.max(0, c - 1) : c + 1));
      const res = await toggleLikeBlog(post._id);
      if (typeof res.likesCount === "number") setLikesCount(res.likesCount);
      if (typeof res.liked === "boolean") setLiked(res.liked);
    } catch (e) {
      // revert optimistic on error
      setLiked((prev) => !prev);
      setLikesCount((c) => (liked ? c + 1 : Math.max(0, c - 1)));
    } finally {
      setLiking(false);
    }
  };

  return (
    <div className="post">
      <img className="postImg" src={imageUrl} alt={title} />
      <div className="postInfo">
        <div className="postCats">
          {categories.map((cat) => (
            <span className="postCat" key={cat}>
              <Link className="link" to={`/posts?cat=${encodeURIComponent(cat)}`}>
                {cat}
              </Link>
            </span>
          ))}
        </div>
        <span className="postTitle">
          <Link to={`/read/${post._id}`} className="link">
            {title}
          </Link>
        </span>
        <hr />
        <span className="postDate">{new Date(post.createdAt).toLocaleString()}</span>
      </div>
      <p className="postDesc">{contentPreview}</p>
      <div className="postActions">
        <button
          type="button"
          onClick={onToggleLike}
          disabled={liking || !localStorage.getItem("token")}
          className="likeButton"
          aria-label={liked ? "Unlike post" : "Like post"}
        >
          <i className={`likeIcon fas ${liked ? "fa-heart liked" : "fa-heart"}`}></i>
          <span>{liked ? "Liked" : "Like"}</span>
        </button>
        <span className="likeCount">{likesCount}</span>
      </div>
    </div>
  );
}
