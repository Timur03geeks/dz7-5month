import { useEffect, useState } from "react";
import axios from "axios";
import { Input, Flex, Spin } from "antd";
import { PostCard } from "./PostCard";
import { CreatePost } from "./CreatePost";
import { API_NAME } from "../utils/utils";

export const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loader, setLoader] = useState(false);
  const [search, setSearch] = useState("");

  const getPosts = async () => {
    try {
      setLoader(true);
      const { data } = await axios.get(API_NAME);
      setPosts(data?.posts ?? []);
    } catch (error) {
      console.log(error);
    } finally {
      setTimeout(() => setLoader(false), 3000);
      console.log("finally");
    }
  };

  console.log(posts);
  useEffect(() => {
        (async () => {
            await getPosts();
        })();
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Flex vertical gap={20} align="center">
      <CreatePost setPosts={setPosts} />

      <Input
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: 600 }}
      />

      {loader ? (
        <Spin size="large" />) : (
        filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            setPosts={setPosts}
          />
        ))
      )}
    </Flex>
  );
}