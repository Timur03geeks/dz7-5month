import { Form, Input, Button } from "antd";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { API_NAME } from "../utils/utils";

export const CreatePost = ({ setPosts }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    try {
        const body = {
          ...values,
          userId: 1
        }
      setLoading(true);
      const { data } = await axios.post(
        API_NAME + "/add", body
      );

      setPosts((prev) => [data, ...prev]);
      toast.success("Post created successfully");
      form.resetFields();

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");

    } finally {
      setLoading(false);
      console.log("finally");
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      style={{ width: 600 }}
    >
      <Form.Item
        label="Title"
        name="title"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Body"
        name="body"
        rules={[{ required: true }]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>

      <Button
        type="primary"
        htmlType="submit"
      >
        Submit
      </Button>
    </Form>
  );
};