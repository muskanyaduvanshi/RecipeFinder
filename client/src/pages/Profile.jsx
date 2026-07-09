import { useState, useRef } from 'react';
import { toast } from 'react-toastify';
import { FiCamera } from 'react-icons/fi';
import useAuth from '../hooks/useAuth';
import * as userService from '../services/userService';

const Profile = () => {
  const { user, updateUserInSession } = useAuth();
  const fileInputRef = useRef(null);

  const [name, setName] = useState(user?.name || '');
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar?.url || '');
  const [avatarFile, setAvatarFile] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });
  const [savingPassword, setSavingPassword] = useState(false);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const updated = await userService.updateProfile({ name, avatarFile });
      updateUserInSession({ name: updated.name, avatar: updated.avatar });
      toast.success('Profile updated');
      setAvatarFile(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    setSavingPassword(true);
    try {
      await userService.changePassword(passwordForm);
      toast.success('Password updated');
      setPasswordForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '640px' }}>
        <h1 className="font-display fs-2 mb-4">Your Profile</h1>

        <form onSubmit={handleProfileSubmit} className="card-surface glass p-4 mb-4">
          <h2 className="fs-5 font-display mb-3">Profile Details</h2>
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="position-relative">
              <img
                src={avatarPreview}
                alt={name}
                width={80}
                height={80}
                className="rounded-circle"
                style={{ objectFit: 'cover', border: '2px solid var(--border-color)' }}
              />
              <button
                type="button"
                className="btn btn-sm rounded-circle position-absolute bottom-0 end-0 d-flex align-items-center justify-content-center"
                style={{ width: 30, height: 30, background: 'var(--accent-primary)' }}
                onClick={() => fileInputRef.current?.click()}
                aria-label="Change avatar"
              >
                <FiCamera size={14} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="d-none"
                onChange={handleAvatarChange}
              />
            </div>
            <div className="flex-grow-1">
              <label htmlFor="name" className="form-label fw-semibold small">Full Name</label>
              <input
                id="name"
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold small">Email</label>
            <input type="email" className="form-control" value={user?.email || ''} disabled />
            <div className="form-text">Email cannot be changed.</div>
          </div>
          <button type="submit" className="btn-brand" disabled={savingProfile}>
            {savingProfile ? 'Saving...' : 'Save Changes'}
          </button>
        </form>

        <form onSubmit={handlePasswordSubmit} className="card-surface glass p-4">
          <h2 className="fs-5 font-display mb-3">Change Password</h2>
          <div className="mb-3">
            <label htmlFor="currentPassword" className="form-label fw-semibold small">Current Password</label>
            <input
              id="currentPassword"
              type="password"
              className="form-control"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="newPassword" className="form-label fw-semibold small">New Password</label>
            <input
              id="newPassword"
              type="password"
              className="form-control"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
              required
            />
          </div>
          <button type="submit" className="btn-outline-brand" disabled={savingPassword}>
            {savingPassword ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
