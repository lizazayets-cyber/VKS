import type { Policy, AddressStatus } from '../../types';
import { IconStatusDot } from '../Icons/Icons';
import styles from './PolicyListCards.module.scss';

interface PolicyListCardsProps {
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

export default function PolicyListCards({ policies, searchQuery }: PolicyListCardsProps) {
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
        const policyStatus = getPolicyStatus(policy.servers);

        return (
        <div key={policy.id} className={styles.policyCard}>
          <div className={styles.policyCardHeader}>
            <IconStatusDot color={STATUS_COLORS[policyStatus]} size={8} />
            <span className={styles.policyName}>{policy.name}</span>
          </div>

          <div className={styles.serversGrid}>
            {policy.servers.map((server) => {
              const serverStatus = getServerStatus(server.addresses);

              return (
                <div key={server.name} className={styles.serverCard}>
                  <div className={styles.serverCardHeader}>
                    <IconStatusDot color={STATUS_COLORS[serverStatus]} size={8} />
                    <span className={styles.serverName}>{server.name}</span>
                  </div>

                  <div className={styles.addressList}>
                    {server.addresses.map((addr, idx) => (
                      <div
                        key={idx}
                        className={styles.addressPill}
                        data-status={addr.status}
                      >
                        <span className={styles.addressText}>
                          {addr.ip}:{addr.port}
                        </span>
                        <span className={styles.addressTime}>{addr.lastCheck}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        );
      })}
    </div>
  );
}
