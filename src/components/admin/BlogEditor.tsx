import React, { useState, useEffect } from 'react';
import { getBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost } from '../../api';
import Icon from '../ui/Icon';
import Modal from '../ui/Modal';
import ApiUrlBanner from '../ui/ApiUrlBanner';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  url?: string;
}

const BlogEditor: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newPost, setNewPost] = useState<Partial<BlogPost>>({
    title: '',
    excerpt: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await getBlogPosts();
      setPosts(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title) return;
    setSaving(true);
    try {
      if (editingId) {
        await updateBlogPost(editingId, newPost as any);
      } else {
        await createBlogPost(newPost as any);
      }
      setNewPost({ title: '', excerpt: '', content: '', date: new Date().toISOString().split('T')[0] });
      setEditingId(null);
      fetchPosts();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
      setIsModalOpen(false);
    }
  };

  const handleEdit = (post: BlogPost) => {
    setNewPost({ 
      title: post.title, 
      excerpt: post.excerpt, 
      content: post.content, 
      date: post.date 
    });
    setEditingId(post.id);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setNewPost({ title: '', excerpt: '', content: '', date: new Date().toISOString().split('T')[0] });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this post?')) {
      try {
        await deleteBlogPost(id);
        fetchPosts();
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) return <div className="terminal-line">Loading blog posts...</div>;

  return (
    <div className="gap-16">
      <ApiUrlBanner module="blog" />
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            ◉ My Posts ({posts.length})
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleAddClick}>
            <Icon name="plus" /> Create Post
          </button>
        </div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr>
                <th>Post</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {posts.map(post => (
                <tr key={post.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text)' }}>{post.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 4, lineHeight: 1.4 }}>{post.excerpt}</div>
                  </td>
                  <td>
                    <div className="terminal-line" style={{ fontSize: 10, border: 'none', padding: 0, opacity: 0.8 }}>
                      {post.date}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleEdit(post)} className="btn btn-sm btn-ghost">
                        <Icon name="edit" />
                      </button>
                      <button onClick={() => handleDelete(post.id)} className="btn btn-sm btn-ghost btn-danger">
                        <Icon name="x" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr><td colSpan={3} style={{ textAlign: 'center', padding: 20, color: 'var(--text3)' }}>No posts found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        onClose={() => setIsModalOpen(false)}
        content={isModalOpen ? (
          <div className="gap-16" style={{ width: 600, maxWidth: '100%' }}>
            <h3 style={{ margin: 0, fontSize: 18, color: 'var(--accent)' }}>{editingId ? 'Edit Post' : 'Create New Post'}</h3>
            <form onSubmit={handleSubmit} className="gap-16">
              <div className="grid-2">
                <div className="field">
                  <label className="label">Title</label>
                  <input 
                    className="input"
                    autoFocus
                    value={newPost.title} 
                    onChange={e => setNewPost({...newPost, title: e.target.value})} 
                    placeholder="The Future of Web Dev" 
                  />
                </div>
                <div className="field">
                  <label className="label">Date</label>
                  <input 
                    className="input"
                    type="date"
                    value={newPost.date} 
                    onChange={e => setNewPost({...newPost, date: e.target.value})} 
                  />
                </div>
              </div>

              <div className="field">
                <label className="label">Excerpt</label>
                <textarea 
                  className="textarea"
                  value={newPost.excerpt} 
                  onChange={e => setNewPost({...newPost, excerpt: e.target.value})} 
                  placeholder="A short summary of the post..."
                  style={{ minHeight: 60 }}
                />
              </div>

              <div className="field">
                <label className="label">Content (Markdown)</label>
                <textarea 
                  className="textarea"
                  value={newPost.content} 
                  onChange={e => setNewPost({...newPost, content: e.target.value})} 
                  placeholder="Write your post content here..."
                  style={{ minHeight: 200 }}
                />
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving} style={{ flex: 2 }}>
                  {saving ? '✓ Saving…' : '✓ Publish Post'}
                </button>
              </div>
            </form>
          </div>
        ) : null}
      />
    </div>
  );
};

export default BlogEditor;
