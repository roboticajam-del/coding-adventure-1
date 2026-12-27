import React, { useState } from 'react';
import { UserPlus, X } from 'lucide-react';

interface AddStudentModalProps {
  onClose: () => void;
  onAdd: (name: string, emoji: string, age: string) => void;
}

const AVATARS = ['🦊', '🦉', '🐼', '🚀', '🦁', '🐙', '🦄', '🤖'];

export const AddStudentModal: React.FC<AddStudentModalProps> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [emoji, setEmoji] = useState('🦊');

  return (
    <div className="modal-backdrop">
      <div className="modal-card" style={{ maxWidth: 440 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
            <UserPlus size={20} color="#2563eb" /> Add Student Profile
          </h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 5 }}>
              Student Name
            </label>
            <input
              className="input"
              placeholder="e.g. Maya"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 5 }}>
              Age (optional)
            </label>
            <input
              className="input"
              placeholder="e.g. 12"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
              Choose Avatar
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {AVATARS.map((a) => (
                <button
                  key={a}
                  onClick={() => setEmoji(a)}
                  style={{
                    fontSize: 22,
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    border: emoji === a ? '2px solid #2563eb' : '1px solid var(--border)',
                    background: emoji === a ? '#eff6ff' : 'var(--surface)',
                    cursor: 'pointer',
                  }}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
            <button className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button
              className="btn btn-primary"
              disabled={!name.trim()}
              onClick={() => onAdd(name, emoji, age)}
            >
              Create Student
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
