import { useState, useEffect } from "react";
import axios from "axios";

// Custom Hook: รวม logic การดึงข้อมูล posts ไว้ที่เดียว
// ชื่อต้องขึ้นต้นด้วย "use" เพื่อให้ React รู้ว่าเป็น Hook
function useBlogPosts() {
  // State เก็บรายการ posts ทั้งหมดจาก server
  const [posts, setPosts] = useState([]);
  // State บอกว่ากำลังโหลดข้อมูลอยู่หรือไม่
  const [isLoading, setIsLoading] = useState(false);
  // State บอกว่าเกิด error ตอน fetch หรือไม่
  const [isError, setIsError] = useState(false);

  // เรียก API ครั้งเดียวตอน component ที่ใช้ hook นี้ถูก mount
  // [] = dependency array ว่าง = ไม่รันซ้ำเมื่อ re-render
  useEffect(() => {
    const getPosts = async () => {
      try {
        setIsError(false);
        setIsLoading(true);

        // เรียก GET /posts จาก server
        const results = await axios("http://localhost:4000/posts");
        // server ส่งกลับมาในรูปแบบ { data: [...posts] }
        setPosts(results.data.data);
      } catch (error) {
        setIsError(true);
      } finally {
        // ไม่ว่าสำเร็จหรือ error ก็ต้องปิด loading เสมอ
        setIsLoading(false);
      }
    };

    getPosts();
  }, []);

  // คืนค่าให้ component ที่เรียกใช้ hook นี้
  return { posts, isLoading, isError };
}

export default useBlogPosts;
