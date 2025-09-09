import { Hono } from "hono";
import { Layout } from "./components/Layout";
import { PostItem } from "./components/PostItem";

const app = new Hono();

const posts = [
  { id: 1, title: "Getting Started with Hono", author: "Alice" },
  { id: 2, title: "Advanced Middleware Patterns", author: "Bob" },
  { id: 3, title: "Deploying Hono to the Edge", author: "Charlie" },
];

app.get("/", (c) =>
  c.html(
    <Layout title="My Hono Blog">
      <h2>Recent Posts</h2>
      {posts.length > 0 ? (
        posts.map((post) => <PostItem post={post} />)
      ) : (
        <p>No posts yet!</p>
      )}
    </Layout>
  )
);

export default app;

//!-------------------------------------------------------------

// import { Hono } from 'hono'

// const app = new Hono()

// app.get('/', (c) => {
//   return c.text('Hello Hono!')
// })

// export default app
