import { useNavigate, useParams } from "react-router-dom";
import useBlogPosts from "../hooks/useBlogPosts";

function ViewPostPage() {
  const navigate = useNavigate();
  // ดึง id จาก URL เช่น /post/view/1 → id = "1"
  const { id } = useParams();

  // ดึง posts ทั้งหมดจาก custom hook เดียวกับหน้า Home
  const { posts, isLoading, isError } = useBlogPosts();

  // หา post ที่ตรงกับ id ใน URL (+id แปลง string เป็น number)
  const viewedPost = posts.find((post) => post.id === +id);

  return (
    <div>
      <h1>View Post Page</h1>
      {/* แสดง post ที่เลือกจาก URL */}
      <div className="view-post-container">
        {/* ?. = ถ้า viewedPost ยังไม่มี (กำลังโหลด) จะไม่ error */}
        <h2>{viewedPost?.title ?? "Post Title"}</h2>
        <p>{viewedPost?.content ?? "Content"}</p>
      </div>

      {/* แสดงรายการ posts ทั้งหมดด้านล่าง */}
      <div className="show-all-posts-container">
        <h2>All Posts</h2>
        {posts.map((post) => {
          return (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>
              <div className="post-actions">
                <button
                  className="view-button"
                  onClick={() => navigate(`/post/view/${post.id}`)}
                >
                  View post
                </button>
                <button
                  className="edit-button"
                  onClick={() => navigate(`/post/edit/${post.id}`)}
                >
                  Edit post
                </button>
              </div>
            </div>
          );
        })}
        {isError ? <h1>Request failed</h1> : null}
        {isLoading ? <h1>Loading ....</h1> : null}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
