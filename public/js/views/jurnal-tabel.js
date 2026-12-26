// Tabelul jurnalului de activitate (școala, platforma): separat de portalul platformei, ca profesorii să nu-l încarce pe acela.
import { h, table, fmtDateTime, timeAgo } from '../ui.js';

function activityText(a) {
  let details = '';
  if (a.details) {
    try {
      const d = JSON.parse(a.details);
      details = Object.entries(d)
        .filter(([, v]) => v != null && v !== '')
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ');
    } catch {
      details = a.details;
    }
  }
  return details;
}

export function activityTable(rows, { showOrg = true } = {}) {
  return table(
    [
      { label: 'Când', render: (a) => h('span', { class: 'nowrap', title: fmtDateTime(a.created_at) }, timeAgo(a.created_at)) },
      { label: 'Cine', render: (a) => a.user_name || '—' },
      showOrg ? { label: 'Școala', render: (a) => a.org_name || '—' } : null,
      { label: 'Ce', render: (a) => h('b', {}, a.action) },
      { label: 'Detalii', render: (a) => h('span', { class: 'muted small' }, activityText(a)) },
    ].filter(Boolean),
    rows,
    { empty: 'Nicio activitate încă.' },
  );
}

