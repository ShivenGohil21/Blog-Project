// // src/pages/homepage/Homepage.jsx
// import { Link } from "react-router-dom";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./homepage.css";

// export default function HomePage() {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     const fetchPosts = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/posts");
//         setPosts(res.data);
//       } catch (err) {
//         console.error("Error fetching posts:", err);
//       }
//     };
//     fetchPosts();
//   }, []);


//   return (
//     <div className="home">
//       {posts.map((post) => (
//         <div className="post" key={post._id}>
//           {post.image && <img src={post.image} alt="" className="postImg" />}
//           <div className="postInfo">
//             {/* ✅ Clicking title goes to Read page */}
//             <Link className="link" to={`/read/${post._id}`}>
//               <h2 className="postTitle">{post.title}</h2>
//             </Link>
//             <span className="postDate">
//               {new Date(post.createdAt).toDateString()}
//             </span>
//           </div>
//           <p className="postDesc">{post.content.substring(0, 100)}...</p>
//         </div>
//       ))}
//     </div>
//   );
// }


// src/pages/homepage/Homepage.jsx
import "./homepage.css";
import Posts from "../../components/posts/Posts";
import Sidebar from "../../components/sidebar/Sidebar";

export default function HomePage() {
  return (
    <div className="home">
      <Posts />
      <Sidebar />
    </div>
  );
}
