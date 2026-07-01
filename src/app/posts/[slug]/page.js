export default function PostPage({ params }) {
  // TODO: Fetch the full post using getPost(params.slug) and render its content
  return (
    <div>
      <h1>{params.slug}</h1>
      {/* TODO: Display the post title, content, and metadata here */}
    </div>
  );
}
