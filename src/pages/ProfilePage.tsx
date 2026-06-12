import { useState } from 'react';
import { useApp } from '../context/AppContext';


export default function ProfilePage() {
  const { profile, saveProfile } = useApp();
  const [name, setName] = useState(profile?.name ?? '');
  const [avatar, setAvatar] = useState(profile?.avatar ?? '');
  const [saved, setSaved] = useState(false);


  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    saveProfile({ name: name.trim(), avatar });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="container">
      <h1>{profile ? 'Edit your profile' : 'Create your profile'}</h1>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="form-row">
          {avatar ? (
            <img className="avatar-preview" src={avatar} alt="Avatar preview" />
          ) : (
            <div className="avatar-preview" style={{ background: '#faf7f0' }} />
          )}
          <label htmlFor="avatar">Profile picture</label>
          <input
            id="avatar"
            type="file"
            accept="image/*"
            onChange={handleImage}
          />
        </div>

        <div className="form-row">
          <label htmlFor="name">Name / Username</label>
          <input
            id="name"
            type="text"
            placeholder="e.g. Alex"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <button type="submit" className="btn" disabled={!name.trim()}>
          Save profile
        </button>
        {saved && (
          <span style={{ marginLeft: '0.75rem', color: '#2ec4b6', fontWeight: 800 }}>
            Saved! ✓
          </span>
        )}
      </form>
    </div>
  );
}
