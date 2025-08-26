import { useEffect, useState } from "react";
import { Link, useHistory, useParams } from "react-router-dom";
import "./singlePost.css";
import { deleteBlog, getBlogById } from "../../api/client";

export default function SinglePost() {
  const history = useHistory();
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    getBlogById(id)
      .then((data) => {
        if (isMounted) setPost(data);
      })
      .catch((err) => {
        if (isMounted) setError(err.message || "Failed to load post");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) return <div className="singlePost">Loading...</div>;
  if (error) return <div className="singlePost">{error}</div>;
  if (!post) return null;

  const placeholder =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400">
        <rect width="100%" height="100%" fill="#f0f0f0"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#888" font-family="Arial" font-size="24">No Image</text>
      </svg>`
    );
  const imageUrl = post.image || placeholder;
  const title = post.title || "Untitled";
  const authorName = post.author?.name || "Unknown";

  return (
    <div className="singlePost">
      <div className="singlePostWrapper">
        <img className="singlePostImg" src={imageUrl} alt={title} />
        <h1 className="singlePostTitle">
          {title}
          <div className="singlePostEdit">
            <i className="singlePostIcon far fa-edit" onClick={() => history.push(`/write/${id}`)}></i>
            <i
              className="singlePostIcon far fa-trash-alt"
              onClick={async () => {
                try {
                  await deleteBlog(id);
                  history.push("/");
                } catch (e) {
                  alert(e.message || "Failed to delete");
                }
              }}
            ></i>
          </div>
        </h1>
        <div className="singlePostInfo">
          <span>
            Author:
            <b className="singlePostAuthor">
              <Link className="link" to={`/posts?author=${encodeURIComponent(authorName)}`}>
                {authorName}
              </Link>
            </b>
          </span>
          <span>{new Date(post.createdAt).toLocaleString()}</span>
        </div>
        <p className="singlePostDesc">{post.content}</p>
      </div>
    </div>
  );
}
