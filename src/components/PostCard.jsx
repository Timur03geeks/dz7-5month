import { Card, Button, Flex } from "antd";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { API_NAME } from "../utils/utils";

export const PostCard = ({ post, setPosts }) => {
  const handleDelete = async () => {
    try {
      await axios.delete(API_NAME + "/" + post.id);  
      setPosts((prev) => prev.filter((item) => item.id !== post.id))
      toast.success("Post deleted successfully");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Card title={post.title}style={{ width: 600 }}>
      <Flex vertical gap={10}>
        <p>{post.body}</p>
        <Button danger onClick={handleDelete}>
          Delete
        </Button>
      </Flex>
    </Card>
  );
};