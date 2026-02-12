import { useState } from 'react';
import type { Policy, AddressStatus } from '../../types';
import { IconStatusDot, IconChevronDown } from '../Icons/Icons';
import styles from './PolicyListTable.module.scss';

interface PolicyListTableProps {
  policies: Policy[];
  searchQuery: string;
}

const STATUS_COLORS: Record<AddressStatus, string> = {
  ok: '#36AC50',
  error: '#E34646',
  warning: '#DC9B1C',
};

const STATUS_LABELS: Record<AddressStatus, string> = {
  ok: 'OK',
  error: 'Error',
  warning: 'Warning',
};

function getServerStatus(addresses: { status: AddressStatus }[]): AddressStatus {
  if (addresses.some((a) => a.status === 'error')) return 'error';
  if (addresses.some((a) => a.status === 'warning')) return 'warning';
  return 'ok';
}

function getPolicyStatus(servers: { addresses: { status: AddressStatus }[] }[]): AddressStatus {
  const statuses = servers.map((s) => getServerStatus(s.addresses));
  if (statuses.includes('error')) return 'error';
  if (statuses.includes('warning')) return 'warning';
  return 'ok';
}

type SortField = 'status' | 'server' | 'address' | 'port' | 'lastCheck';
type SortDir = 'asc' | 'desc';

export default function PolicyListTable({ policies, searchQuery }: PolicyListTableProps) {
  const [sortField, setSortField] = useState<SortField>('server');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [collapsedPolicies, setCollapsedPolicies] = useState<Set<string>>(new Set());

  const togglePolicy = (id: string) => {
    setCollapsedPolicies((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const query = searchQuery.toLowerCase().trim();

  const filteredPolicies = query
    ? policies
        .map((policy) => {
          const policyMatch = policy.name.toLowerCase().includes(query);
          const filteredServers = policy.servers
            .map((server) => {
              const serverMatch = server.name.toLowerCase().includes(query);
              const filteredAddresses = server.addresses.filter(
                (addr) =>
                  addr.ip.toLowerCase().includes(query) ||
                  addr.port.toLowerCase().includes(query)
              );
              if (serverMatch || filteredAddresses.length > 0) {
                return {
                  ...server,
                  addresses: serverMatch ? server.addresses : filteredAddresses,
                };
              }
              return null;
            })
            .filter(Boolean) as typeof policy.servers;

          if (policyMatch || filteredServers.length > 0) {
            return {
              ...policy,
              servers: policyMatch ? policy.servers : filteredServers,
            };
          }
          return null;
        })
        .filter(Boolean) as Policy[]
    : policies;

  if (filteredPolicies.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>No policies found matching "{searchQuery}"</div>
      </div>
    );
  }

  type FlatRow = {
    server: string;
    ip: string;
    port: string;
    lastCheck: string;
    status: AddressStatus;
  };

  return (
    <div className={styles.container}>
      {filteredPolicies.map((policy) => {
        const isCollapsed = collapsedPolicies.has(policy.id);
        const policyStatus = getPolicyStatus(policy.servers);

        const rows: FlatRow[] = policy.servers.flatMap((server) =>
          server.addresses.map((addr) => ({
            server: server.name,
            ip: addr.ip,
            port: addr.port,
            lastCheck: addr.lastCheck,
            status: addr.status,
          }))
        );

        const sortedRows = [...rows].sort((a, b) => {
          let cmp = 0;
          switch (sortField) {
            case 'status':
              cmp = a.status.localeCompare(b.status);
              break;
            case 'server':
              cmp = a.server.localeCompare(b.server);
              break;
            case 'address':
              cmp = a.ip.localeCompare(b.ip);
              break;
            case 'port':
              cmp = a.port.localeCompare(b.port);
              break;
            case 'lastCheck':
              cmp = a.lastCheck.localeCompare(b.lastCheck);
              break;
          }
          return sortDir === 'asc' ? cmp : -cmp;
        });

        return (
          <div key={policy.id} className={styles.policyGroup}>
            <button
              className={styles.groupHeader}
              onClick={() => togglePolicy(policy.id)}
            >
              <span
                className={`${styles.groupChevron} ${isCollapsed ? styles.groupChevronCollapsed : ''}`}
              >
                <IconChevronDown />
              </span>
              <span className={styles.groupDot}>
                <IconStatusDot color={STATUS_COLORS[policyStatus]} size={8} />
              </span>
              <span className={styles.groupName}>{policy.name}</span>
              <span className={styles.groupCount}>{rows.length} addresses</span>
            </button>

            {!isCollapsed && (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.thStatus} onClick={() => handleSort('status')}>
                      Status {sortField === 'status' && (sortDir === 'asc' ? '\u2191' : '\u2193')}
                    </th>
                    <th onClick={() => handleSort('server')}>
                      Server {sortField === 'server' && (sortDir === 'asc' ? '\u2191' : '\u2193')}
                    </th>
                    <th onClick={() => handleSort('address')}>
                      Address {sortField === 'address' && (sortDir === 'asc' ? '\u2191' : '\u2193')}
                    </th>
                    <th onClick={() => handleSort('port')}>
                      Port {sortField === 'port' && (sortDir === 'asc' ? '\u2191' : '\u2193')}
                    </th>
                    <th onClick={() => handleSort('lastCheck')}>
                      Last Check {sortField === 'lastCheck' && (sortDir === 'asc' ? '\u2191' : '\u2193')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className={styles.tdStatus}>
                        <IconStatusDot color={STATUS_COLORS[row.status]} size={8} />
                        <span className={styles.statusLabel}>{STATUS_LABELS[row.status]}</span>
                      </td>
                      <td className={styles.tdServer}>{row.server}</td>
                      <td>{row.ip}</td>
                      <td>{row.port}</td>
                      <td className={styles.tdTime}>{row.lastCheck}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );
      })}
    </div>
  );
}
