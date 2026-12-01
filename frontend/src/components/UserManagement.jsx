import { useState } from 'react';
import { ChevronDown, Plus, Trash2, UserPlus, Users } from 'lucide-react';

const roleLabels = { admin: 'ผู้ดูแลระบบ', pharmacist: 'เภสัชกร' };

export default function UserManagement({ users, currentUser, form, setForm, onCreate, onDelete }) {
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const accounts = users.filter(user => user.role !== 'simulation');
  const simulationAccounts = users.filter(user => user.role === 'simulation');

  function update(field) {
    return event => setForm(previous => ({ ...previous, [field]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      if (await onCreate(event)) setFormOpen(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="pharmacy-users-layout">
      <section className="pharmacy-users-panel" aria-labelledby="user-list-title">
        <header className="pharmacy-users-heading">
          <Users size={18} aria-hidden="true" />
          <h3 id="user-list-title">รายชื่อผู้ใช้งาน</h3>
          <span>{accounts.length} บัญชี</span>
        </header>
        {accounts.length === 0 && <p className="pharmacy-users-empty">ยังไม่มีรายชื่อผู้ใช้งาน</p>}
        <ul className="pharmacy-users-list" role="list">
          {accounts.map(user => {
            const id = user.user_id ?? user.id;
            const self = user.username === currentUser.username;
            return (
              <li key={id}>
                <div className="pharmacy-user-name">
                  <strong>{user.name || user.username}</strong>
                  <small>{user.username} · {id}</small>
                </div>
                <div className="pharmacy-user-meta">
                  <span className="pharmacy-user-role" data-role={user.role}>{roleLabels[user.role] ?? user.role ?? 'ไม่ระบุสิทธิ์'}</span>
                  {user.line_user_id ? (
                    <details className="pharmacy-user-line">
                      <summary>เชื่อม LINE แล้ว</summary>
                      <span>{user.line_user_id}</span>
                    </details>
                  ) : <small>ยังไม่เชื่อม LINE</small>}
                </div>
                {self ? <small className="pharmacy-user-current">บัญชีของคุณ</small> : (
                  <button type="button" className="pharmacy-user-remove" aria-label={`ลบบัญชี ${user.username}`} onClick={() => onDelete(id, user.username)}>
                    <Trash2 size={15} aria-hidden="true" />
                    <span>ลบ</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        {simulationAccounts.length > 0 && (
          <details className="pharmacy-simulation-users">
            <summary>ผู้บันทึกข้อมูลจำลอง {simulationAccounts.length} รายการ</summary>
            <ul>
              {simulationAccounts.map(user => <li key={user.user_id ?? user.id}>{user.name}</li>)}
            </ul>
          </details>
        )}
      </section>

      <section className={formOpen ? 'pharmacy-users-panel pharmacy-add-user is-open' : 'pharmacy-users-panel pharmacy-add-user'}>
        <header className="pharmacy-users-heading pharmacy-add-user-title">
          <UserPlus size={18} aria-hidden="true" />
          <h3>เพิ่มผู้ใช้งาน</h3>
        </header>
        <button type="button" className="pharmacy-add-user-toggle" aria-expanded={formOpen} aria-controls="pharmacy-add-user-form" onClick={() => setFormOpen(open => !open)}>
          <UserPlus size={18} aria-hidden="true" />
          เพิ่มผู้ใช้งาน
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        <form id="pharmacy-add-user-form" className="pharmacy-user-form" onSubmit={submit}>
          <label>ชื่อ-นามสกุล<input required value={form.name} onChange={update('name')} autoComplete="off" /></label>
          <label>ชื่อผู้ใช้<input required value={form.username} onChange={update('username')} autoComplete="off" autoCapitalize="none" spellCheck={false} /></label>
          <label>รหัสผ่าน<input required type="password" value={form.password} onChange={update('password')} autoComplete="new-password" /></label>
          <label>สิทธิ์ใช้งาน
            <select value={form.role} onChange={update('role')}>
              <option value="pharmacist">เภสัชกร</option>
              <option value="admin">ผู้ดูแลระบบ</option>
            </select>
          </label>
          <label>LINE User ID (ไม่บังคับ)<input value={form.line_user_id} onChange={update('line_user_id')} autoComplete="off" autoCapitalize="none" spellCheck={false} /></label>
          <button type="submit" disabled={saving}><Plus size={17} aria-hidden="true" />{saving ? 'กำลังบันทึก…' : 'เพิ่มบัญชี'}</button>
        </form>
      </section>
    </div>
  );
}
