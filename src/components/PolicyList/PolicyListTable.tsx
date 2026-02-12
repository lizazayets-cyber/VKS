import { useState, Fragment } from 'react';
import type { Policy, AddressStatus } from '../../types';
import { IconStatusDot, IconChevronDown } from '../Icons/Icons';
import styles from './PolicyListTable.module.scss';

interface PolicyListTableProps {
  policies: Policy[];
  searchQuery: string;
  variant: 'zebra' | 'cards';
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

export default function PolicyListTable({ policies, searchQuery, variant }: PolicyListTableProps) {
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

  return (
    <div className={styles.container}>
      {filteredPolicies.map((policy) => {
        const isCollapsed = collapsedPolicies.has(policy.id);
        const policyStatus = getPolicyStatus(policy.servers);
        const totalAddresses = policy.servers.reduce((sum, s) => sum + s.addresses.length, 0);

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
              <span className={styles.groupCount}>
                {policy.servers.length} servers / {totalAddresses} addresses
              </span>
            </button>

            {!isCollapsed && variant === 'zebra' && (
              <table className={styles.table}>
                <tbody>
                  {policy.servers.map((server) => {
                    const serverStatus = getServerStatus(server.addresses);

                    return (
                      <Fragment key={server.name}>
                        <tr className={styles.zebraServerRow}>
                          <td colSpan={4}>
                            <span className={styles.serverCell}>
                              <IconStatusDot color={STATUS_COLORS[serverStatus]} size={8} />
                              <span className={styles.serverName}>{server.name}</span>
                              <span className={styles.serverCount}>
                                {server.addresses.length}
                              </span>
                            </span>
                          </td>
                        </tr>
                        {server.addresses.map((addr, idx) => (
                          <tr key={idx} className={styles.zebraAddressRow}>
                            <td>
                              <span className={styles.tdStatus}>
                                <IconStatusDot color={STATUS_COLORS[addr.status]} size={8} />
                                <span className={styles.statusLabel}>{STATUS_LABELS[addr.status]}</span>
                              </span>
                            </td>
                            <td>{addr.ip}</td>
                            <td>{addr.port}</td>
                            <td className={styles.tdTime}>{addr.lastCheck}</td>
                          </tr>
                        ))}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            )}

            {!isCollapsed && variant === 'cards' && (
              <div className={styles.cardsWrap}>
                {policy.servers.map((server) => {
                  const serverStatus = getServerStatus(server.addresses);

                  return (
                    <div key={server.name} className={styles.serverCard} data-status={serverStatus}>
                      <div className={styles.serverCardHeader}>
                        <IconStatusDot color={STATUS_COLORS[serverStatus]} size={8} />
                        <span className={styles.serverName}>{server.name}</span>
                        <span className={styles.serverCount}>{server.addresses.length}</span>
                      </div>
                      <div className={styles.addressesInCard}>
                        {server.addresses.map((addr, idx) => (
                          <div key={idx} className={styles.cardAddressRow}>
                            <span className={styles.tdStatus}>
                              <IconStatusDot color={STATUS_COLORS[addr.status]} size={8} />
                              <span className={styles.statusLabel}>{STATUS_LABELS[addr.status]}</span>
                            </span>
                            <span className={styles.cardIp}>{addr.ip}</span>
                            <span className={styles.cardPort}>{addr.port}</span>
                            <span className={styles.tdTime}>{addr.lastCheck}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
