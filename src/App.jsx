import { useState ,useEffect} from 'react';
import './App.css';
import {useDispatch, useSelector} from 'react-redux';
import {getApi,postApi,putApi,deleteApi } from './store/todoSlice';
function App() {
  const { posts, loading, error }=useSelector((state)=>state.counter);
  const dispatch =useDispatch();
  const [title, setTitle] = useState("");

  useEffect(() => {
    dispatch(getApi());
  }, []);

  function handleAdd() {
    if (!title) return;
    dispatch(postApi({ title, body: "New post body" }));
    setTitle("");
  }

  function handleUpdate(id) {
    dispatch(putApi({ id, newTitle: { title: "Updated Title" } }));
  }

  function handleDelete(id) {
    dispatch(deleteApi(id));
  }

  return (
    <div>
      <h1>Redux Toolkit CRUD</h1>

      <input
        placeholder="New post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleAdd}>Add Post</button>

      <hr />

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            {post.title}

            <button onClick={() => handleUpdate(post.id)}>Update</button>
            <button onClick={() => handleDelete(post.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default App;
