
import { useState, useEffect } from 'react';
import { findPosts, killPost } from '../utils/connection';
import ModalCreatePost from './ModalCreatePost';
import ModalUpdatePost from './ModalUpdatePost';
import Swal from 'sweetalert2';

function LandingPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  const getPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await findPosts();
      setPosts(Array.isArray(response) ? response : []);
    } catch (err) {
      setError('No se pudieron cargar los posts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  const handleCreated = (created) => {
    setPosts((prev) => [created, ...prev]);
    Swal.fire('¡Publicación creada!', '', 'success');
  };

  const handleUpdated = (updated) => {
    setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    Swal.fire('¡Publicación actualizada!', '', 'success');
  };

  const handleDelete = async (post) => {
    const result = await Swal.fire({
      title: '¿Eliminar publicación?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });
    if (result.isConfirmed) {
      try {
        await killPost(post.id);
        setPosts((prev) => prev.filter((p) => p.id !== post.id));
        Swal.fire('Eliminado', 'La publicación fue eliminada.', 'success');
      } catch (err) {
        Swal.fire('Error', 'No se pudo eliminar el post', 'error');
      }
    }
  };

  if (loading) return <p>Cargando publicaciones…</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Landing Page</h1>
        <button className="btn btn-success" onClick={() => setShowCreate(true)}>
          Nueva publicación
        </button>
      </div>

      {posts.length === 0 ? (
        <p>No hay publicaciones para mostrar.</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {posts.map((post) => (
            <div className="col" key={post.id ?? post._id ?? post.title}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-muted flex-grow-1">
                    {post.body}
                  </p>
                  <div className="d-flex justify-content-between mt-3">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => {
                        setSelectedPost(post);
                        setShowUpdate(true);
                      }}
                    >
                      <i className="bi bi-pencil-square me-1"></i> Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(post)}
                    >
                      <i className="bi bi-trash me-1"></i> Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ModalCreatePost
        show={showCreate}
        onClose={() => setShowCreate(false)}
        onCreated={handleCreated}
      />
      <ModalUpdatePost
        show={showUpdate}
        onClose={() => {
          setShowUpdate(false);
          setSelectedPost(null);
        }}
        onUpdated={handleUpdated}
        post={selectedPost}
      />
    </>
  );
}

export default LandingPage;
