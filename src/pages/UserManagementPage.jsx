import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUsers, createUser, deleteUser } from '../data/userStorage';
import { Card, Button, FormField, StatusBadge, ConfirmDialog, Alert, EmptyState } from '../components/ui';

export default function UserManagementPage() {
  const { currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState('user');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadUsers = () => {
    setUsers(getUsers());
    setLoading(false);
  };

  useEffect(() => { loadUsers(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    const result = await createUser({ username: newUsername.trim(), password: newPassword, role: newRole });
    if (result.success) {
      setSuccess(`User "${newUsername}" created.`);
      setNewUsername('');
      setNewPassword('');
      setNewRole('user');
      setShowCreate(false);
      loadUsers();
    } else {
      setError(result.error);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const result = await deleteUser(deleteTarget.username);
    if (result.success) {
      setSuccess(`User "${deleteTarget.username}" deleted.`);
      setDeleteTarget(null);
      loadUsers();
    } else {
      setError(result.error);
      setDeleteTarget(null);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="h-8 w-8 border-2 border-t-primary-600 rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">User Management</h1>
          <p className="text-sm text-foreground-muted mt-1">{users.length} total users</p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate(!showCreate)}>
          {showCreate ? 'Cancel' : 'Add User'}
        </Button>
      </div>

      {error && <Alert variant="error" message={error} onDismiss={() => setError('')} />}
      {success && <Alert variant="success" message={success} onDismiss={() => setSuccess('')} />}

      {showCreate && (
        <Card>
          <Card.Header><h3 className="text-lg font-semibold">Create New User</h3></Card.Header>
          <Card.Body>
            <form onSubmit={handleCreate} className="space-y-4">
              <FormField label="Username" name="newUsername" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} placeholder="Username" required />
              <FormField label="Password" name="newPassword" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Password" required />
              <fieldset>
                <legend className="text-sm font-medium mb-2">Role</legend>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="newRole" value="user" checked={newRole === 'user'} onChange={(e) => setNewRole(e.target.value)} className="text-primary-600" /><span className="text-sm">User</span></label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="newRole" value="admin" checked={newRole === 'admin'} onChange={(e) => setNewRole(e.target.value)} className="text-primary-600" /><span className="text-sm">Admin</span></label>
                </div>
              </fieldset>
              <Button type="submit" variant="primary">Create User</Button>
            </form>
          </Card.Body>
        </Card>
      )}

      {users.length === 0 ? (
        <EmptyState title="No users found" description="Create your first user above." />
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-foreground-muted">Username</th>
                  <th className="text-left py-3 px-4 font-medium text-foreground-muted">Role</th>
                  <th className="text-right py-3 px-4 font-medium text-foreground-muted">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((user) => (
                  <tr key={user.username} className="hover:bg-surface-raised transition-colors">
                    <td className="py-3 px-4 font-medium">{user.username}</td>
                    <td className="py-3 px-4"><StatusBadge variant={user.role === 'admin' ? 'info' : 'neutral'}>{user.role}</StatusBadge></td>
                    <td className="py-3 px-4 text-right">
                      <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(user)} disabled={user.username === 'admin' || user.username === currentUser?.username}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {deleteTarget && (
        <ConfirmDialog
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          title="Delete User"
          message={`Are you sure you want to delete "${deleteTarget.username}"? This action cannot be undone.`}
          confirmLabel="Delete"
          variant="danger"
        />
      )}
    </div>
  );
}