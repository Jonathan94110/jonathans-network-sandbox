export default function StatusBadge({ status }) {
  const styles = {
    online: 'bg-status-online/15 text-status-online border-status-online/30',
    active: 'bg-status-online/15 text-status-online border-status-online/30',
    success: 'bg-status-online/15 text-status-online border-status-online/30',
    offline: 'bg-status-offline/15 text-status-offline border-status-offline/30',
    inactive: 'bg-status-offline/15 text-status-offline border-status-offline/30',
    error: 'bg-status-offline/15 text-status-offline border-status-offline/30',
    degraded: 'bg-status-warning/15 text-status-warning border-status-warning/30',
    warning: 'bg-status-warning/15 text-status-warning border-status-warning/30',
    expired: 'bg-brand-muted/15 text-brand-muted border-brand-muted/30',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${styles[status] || styles.offline}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        ['online', 'active', 'success'].includes(status) ? 'bg-status-online' :
        ['offline', 'inactive', 'error'].includes(status) ? 'bg-status-offline' :
        ['degraded', 'warning'].includes(status) ? 'bg-status-warning' :
        'bg-brand-muted'
      }`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
