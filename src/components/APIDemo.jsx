import React, { useState } from 'react';
import useApi from '../hooks/useAPI';

const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

function ApiDemo() {
    const { data: posts, loading, error, refetch } = useApi(API_URL);
    const [showBody, setShowBody] = useState(false);

    const toggleBody = () => {
        setShowBody(prev => !prev);
    };

    return (
        <div className="api-demo">
            <div className="api-controls">
                <button className="btn btn-primary" onClick={refetch} disabled={loading}>
                    {loading ? 'Fetching...' : 'Refetch Posts'}
                </button>
                <button className="btn btn-secondary" onClick={toggleBody}>
                    {showBody ? 'Hide Body' : 'Show Body'}
                </button>
            </div>
            
            {loading && <p className="loading-message">Loading data...</p>}
            {error && <p className="error-message">Error fetching: {error}</p>}
            
            {!loading && !error && posts && (
                <div className="posts-list">
                    {posts.map(post => (
                        <div key={post.id} className="post-item">
                            <h4>{post.title}</h4>
                            {showBody && <p>{post.body}</p>}
                        </div>
                    ))}
                    {posts.length === 0 && <p>No posts found.</p>}
                </div>
            )}
        </div>
    );
}

export default ApiDemo;