import { useState } from 'react';
import { api } from '../api';

function Members({ members, onDataChange }) {
  const [deletingId, setDeletingId] = useState(null);
  const [name, setName] = useState('');
  const [deleteMemberId, setDeleteMemberId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    setMsg('');
    try {
      await api.addMember(name.trim());
      setName('');
      await onDataChange?.();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setMsg('');
    try {
      await api.deleteMember(id);
      setDeleteMemberId('');
      await onDataChange?.();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteSubmit = async (e) => {
    e.preventDefault();
    if (!deleteMemberId) return;
    await handleDelete(deleteMemberId);
  };

  return (
    <div>
      <h2>Group Members</h2>
      <form onSubmit={handleSubmit} className="members-form">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Member name"
          className="input"
          disabled={submitting}
        />
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          Add Member
        </button>
      </form>
      <form onSubmit={handleDeleteSubmit} className="members-form members-form-delete">
        <select
          value={deleteMemberId}
          onChange={(e) => setDeleteMemberId(e.target.value)}
          className="input select"
          disabled={submitting || members.length === 0}
        >
          <option value="">Select member to delete</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="btn btn-delete-submit"
          disabled={submitting || !deleteMemberId || deletingId}
        >
          Delete Member
        </button>
      </form>
      {msg && <p className="form-error">{msg}</p>}
      <ul className="member-list">
        {members.length === 0 && (
          <li className="member-item empty">No members yet. Add one above.</li>
        )}
        {members.map((m) => (
          <li key={m.id} className="member-item">
            <span>{m.name}</span>
            <button
              type="button"
              className="btn btn-delete"
              onClick={() => handleDelete(m.id)}
              disabled={deletingId === m.id}
              title="Delete member"
            >
              {deletingId === m.id ? '...' : 'x'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Members;
