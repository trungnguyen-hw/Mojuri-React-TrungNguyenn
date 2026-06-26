import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { type BlogItem } from './Blog';
import { API_BASE_URL } from '../config/api';

export const BlogDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<BlogItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlogDetail = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/blogs/${id}`);
        const data = await response.json();
        if (response.ok) {
          setBlog(data);
        } else {
          setError(data.message || 'Không thể tải thông tin bài viết.');
        }
      } catch (err) {
        console.error(err);
        setError('Lỗi kết nối máy chủ, đảm bảo backend đang chạy.');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchBlogDetail();
  }, [id]);

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Shop details banner header */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '30px', fontWeight: 'bold', textAlign: 'center', padding: '0 15px' }}>
              {blog ? blog.title : 'Blog Detail'}
            </h1>
          </div>

          <div className="section-padding my-5">
            <div className="section-container small container" style={{ maxWidth: '800px' }}>
              {loading ? (
                <div className="text-center py-5">
                  <i className="fa fa-spinner fa-spin fa-2x"></i>
                  <p className="mt-2">Đang tải nội dung bài viết...</p>
                </div>
              ) : error ? (
                <div className="alert alert-danger text-center">{error}</div>
              ) : !blog ? (
                <div className="alert alert-warning text-center">Không tìm thấy bài viết.</div>
              ) : (
                <article className="post-details">
                  {/* Featured Image */}
                  <div className="post-media mb-4 rounded overflow-hidden" style={{ maxHeight: '450px', width: '100%' }}>
                    <img 
                      src={blog.coverImage || '/media/blog/1.jpg'} 
                      alt={blog.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </div>

                  {/* Post Metadata */}
                  <div className="post-meta mb-3 d-flex gap-3 text-muted" style={{ fontSize: '13px' }}>
                    <span><i className="fa fa-calendar mr-1"></i> {new Date(blog.createdAt).toLocaleDateString('vi-VN')}</span>
                    <span><i className="fa fa-folder-open mr-1"></i> {blog.category || 'Trang sức'}</span>
                    <span><i className="fa fa-user mr-1"></i> By Mojuri Admin</span>
                  </div>

                  {/* Post Title */}
                  <h1 className="post-title mb-4" style={{ fontSize: '32px', fontWeight: 'bold', fontFamily: 'Cormorant Garamond, serif' }}>
                    {blog.title}
                  </h1>

                  {/* Post Excerpt */}
                  {blog.excerpt && (
                    <div className="post-excerpt p-3 mb-4 rounded italic" style={{ backgroundColor: '#f9f6f0', borderLeft: '4px solid #c19b5e', fontStyle: 'italic', fontSize: '15px', color: '#555' }}>
                      "{blog.excerpt}"
                    </div>
                  )}

                  {/* Post Content */}
                  <div className="post-content mb-5" style={{ fontSize: '16px', lineHeight: '1.8', color: '#2b2b35', textAlign: 'justify' }}>
                    <p style={{ whiteSpace: 'pre-line' }}>{blog.content}</p>
                  </div>

                  {/* Back button */}
                  <div className="post-footer border-top pt-4">
                    <Link to="/blog" className="button btn btn-dark">
                      &larr; BACK TO BLOG
                    </Link>
                  </div>
                </article>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
