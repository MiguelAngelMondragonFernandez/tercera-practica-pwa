import { useState, useEffect } from 'react';
import { updatePost } from '../utils/connection';
import Swal from 'sweetalert2';


function ModalUpdatePost({ show, onClose, onUpdated, post }) {
  const [form, setForm] = useState({ title: '', body: '', userId: 1 });
  const [submitting, setSubmitting] = useState(false);

  // Actualiza el formulario cuando cambia el post
  useEffect(() => {
    if (show && post) {
      setForm({
        title: post.title || '',
        body: post.body || '',
        userId: post.userId || 1,
        id: post.id
      });
    }
    if (!show) {
      setForm({ title: '', body: '', userId: 1 });
    }
  }, [show, post]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      Swal.fire({
        title: 'Actualizando publicación...',
        didOpen: () => {
          Swal.showLoading();
        },
        allowOutsideClick: false,
      });
      const updated = await updatePost(form.id, {
        title: form.title,
        body: form.body,
        userId: form.userId
      });
      if (onUpdated) onUpdated(updated); // avisa al padre
      setForm({ title: '', body: '', userId: 1 }); // reset form
      onClose(); // cierra modal
      Swal.close();
    } catch (err) {
      console.error(err);
      Swal.close();
      alert('No se pudo actualizar el post');
    } finally {
      setSubmitting(false);
    }
  };

  if (!show) return null; // no renderiza si está oculto

  return (
    <div
      className="modal fade show"
      style={{ display: 'block', background: 'rgba(0,0,0,.5)' }}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow">
          <div className="modal-header">
            <h5 className="modal-title">Editar publicación</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
              disabled={submitting}
            />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Título</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.title}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  required
                />
              </div>
              <div>
                <label className="form-label">Contenido</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={form.body}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, body: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onClose}
                disabled={submitting}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-success"
                disabled={submitting}
              >
                {submitting ? 'Actualizando…' : 'Actualizar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ModalUpdatePost;
