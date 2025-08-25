import React, { useState } from "react";
import {
  useGetPostQuery,
  useCreatePostMutation,
} from "./jsonPlaceholder/jsonApi"; 

const App = () => {
  const [newPost, setNewPost] = useState({ title: "", body: "", id: 3333 });
  const { error, data, isLoading } = useGetPostQuery();
  const [createPost, { isLoading: isCreating, error: createError }] =
    useCreatePostMutation();
  if (isLoading) return <p>Wait for a moment</p>;
  if (createError) return <p>Here is the error</p>;
  if (error) return <P>Error is here.</P>;
  const handleCreatePost = async () => {
    await createPost(newPost);
  };
  return (
    <>
      <h2>Hello Rtk Query</h2>
      <div>
        <input
          type="text"
          placeholder="Title..."
          onChange={(e) =>
            setNewPost((prev) => ({ ...prev, title: e.target.value }))
          }
        />
        <input
          type="text"
          placeholder="Body..."
          onChange={(e) =>
            setNewPost((prev) => ({ ...prev, body: e.target.value }))
          }
        />
        <button onClick={handleCreatePost} disabled={isCreating}>
          Create Post
        </button>
      </div>
      <div>
        {data?.map((post) => (
          <p>{post.title}</p>
        ))}
      </div>
    </>
  );
};

export default App;
