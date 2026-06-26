import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';

export interface BlogItem {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  status: string;
  createdAt: string;
}

export const Blog: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/blogs`);
        const data = await response.json();
        if (response.ok) {
          setBlogs(data);
        } else {
          setError(data.message || 'Không thể tải danh sách bài viết.');
        }
      } catch (err) {
        console.error(err);
        setError('Lỗi kết nối máy chủ, đảm bảo backend đang chạy.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Banner Header */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>Our Blog</h1>
          </div>

          <div className="section-padding my-5">
            <div className="section-container large container">
              
              {loading ? (
                <div className="text-center py-5">
                  <i className="fa fa-spinner fa-spin fa-2x"></i>
                  <p className="mt-2">Đang tải bài viết...</p>
                </div>
              ) : error ? (
                <div className="alert alert-danger text-center">{error}</div>
              ) : blogs.length === 0 ? (
                <div className="text-center py-5">
                  <h3>Không có bài viết nào được tìm thấy.</h3>
                  <Link to="/" className="button btn btn-dark mt-3">Quay lại trang chủ</Link>
                </div>
              ) : (
                <div className="row">
                  {blogs.map((blog) => (
                    <div key={blog._id} className="col-lg-4 col-md-6 col-12 mb-4">
                      <div className="post-grid-item border rounded overflow-hidden" style={{ backgroundColor: '#fff', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
                        <div className="post-thumbnail" style={{ height: '220px', overflow: 'hidden' }}>
                          <Link to={`/blog/${blog._id}`}>
                            <img 
                              src={blog.coverImage || '/media/blog/1.jpg'} 
                              alt={blog.title} 
                              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            />
                          </Link>
                        </div>
                        <div className="post-content p-4">
                          <span style={{ fontSize: '11px', textTransform: 'uppercase', color: '#c19b5e', fontWeight: 'bold', letterSpacing: '1px' }}>
                            {blog.category || 'Trang sức'}
                          </span>
                          <h3 className="post-title my-2" style={{ fontSize: '18px', fontWeight: 'bold', lineHeight: '1.4' }}>
                            <Link to={`/blog/${blog._id}`} style={{ color: '#000', textDecoration: 'none' }}>
                              {blog.title}
                            </Link>
                          </h3>
                          <p className="post-excerpt text-muted mb-3" style={{ fontSize: '13px', lineHeight: '1.6', height: '60px', overflow: 'hidden' }}>
                            {blog.excerpt}
                          </p>
                          <div className="post-meta border-top pt-3 d-flex justify-content-between align-items-center" style={{ fontSize: '11px', color: '#999' }}>
                            <span><i className="fa fa-calendar-o mr-1"></i> {new Date(blog.createdAt).toLocaleDateString('vi-VN')}</span>
                            <Link to={`/blog/${blog._id}`} style={{ color: '#000', fontWeight: 'bold', textDecoration: 'none' }}>READ MORE &rarr;</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
