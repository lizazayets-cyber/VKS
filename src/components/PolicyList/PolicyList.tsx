import { useState } from 'react';
import type { Policy, AddressStatus } from '../../types';
import { IconChevronUp, IconChevronDown, IconStatusDot } from '../Icons/Icons';
import styles from './PolicyList.module.scss';

interface PolicyListProps {
  policies: Policy[];
  searchQuery: string;
}

const STATUS_COLORS: Record<AddressStatus, string> = {
  ok: '#36AC50',
  error: '#E34646',
  warning: '#DC9B1C',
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

export default function PolicyList({ policies, searchQuery }: PolicyListProps) {
  const [expandedPolicies, setExpandedPolicies] = useState<Set<string>>(
    new Set(policies.map((p) => p.id))
  );
  const [expandedServers, setExpandedServers] = useState<Set<string>>(
    new Set(
      policies.flatMap((p) =>
        p.servers.map((s) => `${p.id}:${s.name}`)
      )
    )
  );

  const togglePolicy = (id: string) => {
    setExpandedPolicies((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleServer = (key: string) => {
    setExpandedServers((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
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
        const isPolicyExpanded = expandedPolicies.has(policy.id);
        const policyStatus = getPolicyStatus(policy.servers);

        return (
          <div key={policy.id} className={styles.policy}>
            <button
              className={styles.policyHeader}
              onClick={() => togglePolicy(policy.id)}
            >
              <span className={styles.statusDot}>
                <IconStatusDot color={STATUS_COLORS[policyStatus]} size={8} />
              </span>
              <span className={styles.policyName}>{policy.name}</span>
              <span
                className={`${styles.toggleIcon} ${
                  !isPolicyExpanded ? styles.toggleIconCollapsed : ''
                }`}
              >
                <IconChevronUp />
              </span>
            </button>

            {isPolicyExpanded && (
              <div className={styles.policyContent}>
                {policy.servers.map((server) => {
                  const serverKey = `${policy.id}:${server.name}`;
                  const isServerExpanded = expandedServers.has(serverKey);
                  const serverStatus = getServerStatus(server.addresses);

                  return (
                    <div key={serverKey} className={styles.server}>
                      <button
                        className={styles.serverHeader}
                        onClick={() => toggleServer(serverKey)}
                      >
                        <span className={styles.statusDot}>
                          <IconStatusDot color={STATUS_COLORS[serverStatus]} size={8} />
                        </span>
                        <span className={styles.serverName}>
                          {server.name}
                        </span>
                        <span
                          className={`${styles.serverToggle} ${
                            !isServerExpanded ? styles.serverToggleCollapsed : ''
                          }`}
                        >
                          <IconChevronDown />
                        </span>
                      </button>

                      {isServerExpanded &&
                        server.addresses.map((addr, idx) => (
                          <div key={idx} className={styles.addressRow}>
                            <span className={styles.statusDot}>
                              <IconStatusDot color={STATUS_COLORS[addr.status]} size={8} />
                            </span>
                            <span className={styles.addressIp}>
                              {addr.ip}:{addr.port}
                            </span>
                            <span className={styles.addressTime}>
                              {addr.lastCheck}
                            </span>
                          </div>
                        ))}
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
