const DISCOVERED_STATUSES = new Set(['ACTIVE', 'COMPLETED', 'COMPLETED_WITH_OVERDUE']);

export const EmptyDiscoveryRow = ({ cycle }) => {
  if (!DISCOVERED_STATUSES.has(cycle.status) || cycle.totalResources !== 0) return null;

  return (
    <tr>
      <td colSpan={11} style={{ padding: '10px 12px', color: '#5f6b7a' }}>
        No resources with an <code>owner=&lt;email&gt;</code> tag were found in this discovery.
        Check the tags and discovery scope, then run discovery again.
      </td>
    </tr>
  );
};
