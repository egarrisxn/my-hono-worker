export const PostItem = (props: {
  post: { id: number; title: string; author: string };
}) => (
  <article style="border-bottom: 1px solid #eee; padding: 1rem 0;">
    <h3>
      <a href={`/posts/${props.post.id}`}>{props.post.title}</a>
    </h3>
    <p>
      <em>By {props.post.author}</em>
    </p>
  </article>
);
