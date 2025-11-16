# 📘 Redux Toolkit CRUD App

A clean and simple **CRUD (Create, Read, Update, Delete)** application built using **React**, **Redux Toolkit**, and **Async Thunks**.
It interacts with the JSONPlaceholder API to demonstrate API-driven global state management.

This project is ideal for beginners learning:

* Redux Toolkit slices
* `createAsyncThunk` for async API calls
* Global state storage
* CRUD operations
* Clean project structure following best practices

---

## 🚀 Features

✔ Fetch posts
✔ Add new post
✔ Update a post
✔ Delete a post
✔ Global state via Redux Toolkit
✔ Async API calls using Axios
✔ Loading + error handling
✔ Clean UI with structured layout

---

## 📂 Project Structure

```
src/
│── App.jsx
│── App.css
│── index.css
│── main.jsx
│
├── assets/
│
└── store/
   │── store.js        # Redux store setup
   └── todoSlice.js    # Redux slice + thunks (CRUD logic)
```

---

## 🛠 Technologies Used

| Technology           | Description                   |
| -------------------- | ----------------------------- |
| **React**            | UI components                 |
| **Redux Toolkit**    | Modern Redux state management |
| **createSlice**      | Generates reducers + actions  |
| **createAsyncThunk** | Async API logic               |
| **Axios**            | API calls                     |
| **Vite**             | Fast project bundler          |

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/hardhikbangera/Redux-crud-app.git
cd Redux-crud-app
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start the development server

```bash
npm run dev
```

---

## 🔥 Redux Toolkit Overview

### 📌 Async Thunk Example

```js
export const getApi = createAsyncThunk(
  "posts/getApi",
  async () => {
    const res = await axios.get(API);
    return res.data.slice(1, 10);
  }
);
```

### 📌 Slice Structure

```js
const todoSlice = createSlice({
  name: "posts",
  initialState: { posts: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getApi.pending, (state) => {
        state.loading = true;
      })
      .addCase(getApi.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      });
  },
});
```

### 📌 Dispatching actions in components

```js
const dispatch = useDispatch();

useEffect(() => {
  dispatch(getApi());
}, []);
```

---
## 📈 Future Improvements

You can extend this project by adding:

* Editable update modal
* Pagination or infinite scroll
* Notifications (toast)
* RTK Query version
* Authentication flow
