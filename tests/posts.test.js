const { getPosts, getPost, createPost } = require('../src/lib/posts');

test('getPosts returns an array', async () => {
  const posts = await getPosts();
  expect(Array.isArray(posts)).toBe(true);
});

test('getPost returns a post by slug', async () => {
  const post = await getPost('my-first-post');
  expect(post).toHaveProperty('slug');
});

test('createPost returns object with id', async () => {
  const post = await createPost({ title: 'Test', slug: 'test', content: 'Hello' });
  expect(post).toHaveProperty('id');
});
