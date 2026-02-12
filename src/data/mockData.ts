import type { Policy, SidebarSection } from '../types';

export const policies: Policy[] = [
  {
    id: 'policy-1',
    name: 'Политика',
    servers: [
      {
        name: 'backend-api.prod.local',
        addresses: [
          { ip: '10.0.1.10', port: '8080', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.0.1.11', port: '8081', lastCheck: '20:00:05', status: 'ok' },
          { ip: '10.0.1.12', port: '8082', lastCheck: '19:59:58', status: 'error' },
        ],
      },
      {
        name: 'cdn-storage.eu-west.node',
        addresses: [
          { ip: '172.16.0.20', port: '443', lastCheck: '20:00:01', status: 'ok' },
          { ip: '172.16.0.21', port: '443', lastCheck: '20:00:01', status: 'ok' },
          { ip: '172.16.0.22', port: '443', lastCheck: '20:00:03', status: 'warning' },
          { ip: '172.16.0.23', port: '8443', lastCheck: '19:59:59', status: 'ok' },
          { ip: '172.16.0.24', port: '8443', lastCheck: '20:00:02', status: 'error' },
          { ip: '172.16.0.25', port: '9090', lastCheck: '20:00:04', status: 'ok' },
        ],
      },
    ],
  },
  {
    id: 'policy-2',
    name: 'Политика2',
    servers: [
      {
        name: 'auth-service.internal',
        addresses: [
          { ip: '192.168.1.50', port: '3000', lastCheck: '20:00:00', status: 'ok' },
          { ip: '192.168.1.51', port: '3000', lastCheck: '20:00:01', status: 'ok' },
          { ip: '192.168.1.52', port: '3001', lastCheck: '19:59:57', status: 'warning' },
        ],
      },
      {
        name: 'db-replica.us-east.cluster',
        addresses: [
          { ip: '10.10.5.100', port: '5432', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.10.5.101', port: '5432', lastCheck: '20:00:03', status: 'ok' },
          { ip: '10.10.5.102', port: '5432', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.10.5.103', port: '5433', lastCheck: '19:59:55', status: 'error' },
          { ip: '10.10.5.104', port: '5433', lastCheck: '20:00:04', status: 'ok' },
          { ip: '10.10.5.105', port: '5434', lastCheck: '20:00:06', status: 'warning' },
        ],
      },
    ],
  },
  {
    id: 'policy-3',
    name: 'Load Balancer Policy',
    servers: [
      {
        name: 'lb-primary.dc1.infra',
        addresses: [
          { ip: '10.1.0.1', port: '80', lastCheck: '20:00:10', status: 'ok' },
          { ip: '10.1.0.2', port: '80', lastCheck: '20:00:10', status: 'ok' },
          { ip: '10.1.0.3', port: '443', lastCheck: '20:00:09', status: 'ok' },
          { ip: '10.1.0.4', port: '443', lastCheck: '20:00:11', status: 'ok' },
        ],
      },
      {
        name: 'lb-secondary.dc2.infra',
        addresses: [
          { ip: '10.2.0.1', port: '80', lastCheck: '20:00:08', status: 'ok' },
          { ip: '10.2.0.2', port: '80', lastCheck: '20:00:07', status: 'warning' },
          { ip: '10.2.0.3', port: '443', lastCheck: '20:00:10', status: 'ok' },
        ],
      },
      {
        name: 'lb-failover.dc3.infra',
        addresses: [
          { ip: '10.3.0.1', port: '80', lastCheck: '19:58:30', status: 'error' },
          { ip: '10.3.0.2', port: '443', lastCheck: '19:58:30', status: 'error' },
        ],
      },
    ],
  },
  {
    id: 'policy-4',
    name: 'Кэширование',
    servers: [
      {
        name: 'redis-master.cache.prod',
        addresses: [
          { ip: '10.5.0.10', port: '6379', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.5.0.11', port: '6379', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
      {
        name: 'redis-replica.cache.prod',
        addresses: [
          { ip: '10.5.1.10', port: '6379', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.5.1.11', port: '6379', lastCheck: '20:00:03', status: 'ok' },
          { ip: '10.5.1.12', port: '6379', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.5.1.13', port: '6380', lastCheck: '19:59:50', status: 'warning' },
        ],
      },
      {
        name: 'memcached.cache.prod',
        addresses: [
          { ip: '10.5.2.10', port: '11211', lastCheck: '20:00:00', status: 'ok' },
          { ip: '10.5.2.11', port: '11211', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.5.2.12', port: '11211', lastCheck: '19:59:58', status: 'ok' },
        ],
      },
    ],
  },
  {
    id: 'policy-5',
    name: 'Микросервисы',
    servers: [
      {
        name: 'user-service.ms.prod',
        addresses: [
          { ip: '10.8.1.10', port: '3000', lastCheck: '20:00:04', status: 'ok' },
          { ip: '10.8.1.11', port: '3000', lastCheck: '20:00:05', status: 'ok' },
          { ip: '10.8.1.12', port: '3001', lastCheck: '20:00:03', status: 'error' },
        ],
      },
      {
        name: 'order-service.ms.prod',
        addresses: [
          { ip: '10.8.2.10', port: '3000', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.8.2.11', port: '3000', lastCheck: '20:00:01', status: 'ok' },
        ],
      },
      {
        name: 'payment-gateway.ms.prod',
        addresses: [
          { ip: '10.8.3.10', port: '4000', lastCheck: '20:00:06', status: 'ok' },
          { ip: '10.8.3.11', port: '4000', lastCheck: '20:00:05', status: 'ok' },
          { ip: '10.8.3.12', port: '4000', lastCheck: '20:00:04', status: 'ok' },
          { ip: '10.8.3.13', port: '4001', lastCheck: '19:59:59', status: 'warning' },
        ],
      },
      {
        name: 'notification-service.ms.prod',
        addresses: [
          { ip: '10.8.4.10', port: '5000', lastCheck: '20:00:00', status: 'ok' },
          { ip: '10.8.4.11', port: '5000', lastCheck: '19:59:55', status: 'error' },
        ],
      },
    ],
  },
  {
    id: 'policy-6',
    name: 'Мониторинг',
    servers: [
      {
        name: 'prometheus.monitoring.local',
        addresses: [
          { ip: '10.20.0.10', port: '9090', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.20.0.11', port: '9090', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
      {
        name: 'grafana.monitoring.local',
        addresses: [
          { ip: '10.20.1.10', port: '3000', lastCheck: '20:00:00', status: 'ok' },
        ],
      },
      {
        name: 'alertmanager.monitoring.local',
        addresses: [
          { ip: '10.20.2.10', port: '9093', lastCheck: '20:00:03', status: 'ok' },
          { ip: '10.20.2.11', port: '9093', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.20.2.12', port: '9093', lastCheck: '19:59:48', status: 'warning' },
        ],
      },
    ],
  },
  {
    id: 'policy-7',
    name: 'Логирование',
    servers: [
      {
        name: 'elasticsearch-hot.logs.prod',
        addresses: [
          { ip: '10.30.0.10', port: '9200', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.30.0.11', port: '9200', lastCheck: '20:00:03', status: 'ok' },
          { ip: '10.30.0.12', port: '9200', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.30.0.13', port: '9300', lastCheck: '20:00:04', status: 'ok' },
          { ip: '10.30.0.14', port: '9300', lastCheck: '19:59:50', status: 'error' },
        ],
      },
      {
        name: 'elasticsearch-warm.logs.prod',
        addresses: [
          { ip: '10.30.1.10', port: '9200', lastCheck: '20:00:00', status: 'ok' },
          { ip: '10.30.1.11', port: '9200', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.30.1.12', port: '9200', lastCheck: '20:00:02', status: 'warning' },
        ],
      },
      {
        name: 'kibana.logs.prod',
        addresses: [
          { ip: '10.30.2.10', port: '5601', lastCheck: '20:00:05', status: 'ok' },
        ],
      },
      {
        name: 'logstash.logs.prod',
        addresses: [
          { ip: '10.30.3.10', port: '5044', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.30.3.11', port: '5044', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
    ],
  },
  {
    id: 'policy-8',
    name: 'CI/CD Pipeline',
    servers: [
      {
        name: 'gitlab-runner-01.ci.local',
        addresses: [
          { ip: '10.40.0.10', port: '8093', lastCheck: '20:00:00', status: 'ok' },
          { ip: '10.40.0.11', port: '8093', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.40.0.12', port: '8093', lastCheck: '19:59:40', status: 'error' },
        ],
      },
      {
        name: 'gitlab-runner-02.ci.local',
        addresses: [
          { ip: '10.40.1.10', port: '8093', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.40.1.11', port: '8093', lastCheck: '20:00:03', status: 'ok' },
        ],
      },
      {
        name: 'artifact-registry.ci.local',
        addresses: [
          { ip: '10.40.2.10', port: '5000', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.40.2.11', port: '5000', lastCheck: '20:00:00', status: 'ok' },
          { ip: '10.40.2.12', port: '5001', lastCheck: '20:00:04', status: 'ok' },
        ],
      },
    ],
  },
  {
    id: 'policy-9',
    name: 'Message Broker',
    servers: [
      {
        name: 'kafka-broker-01.mq.prod',
        addresses: [
          { ip: '10.50.0.10', port: '9092', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.50.0.11', port: '9092', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.50.0.12', port: '9092', lastCheck: '20:00:00', status: 'ok' },
        ],
      },
      {
        name: 'kafka-broker-02.mq.prod',
        addresses: [
          { ip: '10.50.1.10', port: '9092', lastCheck: '20:00:03', status: 'ok' },
          { ip: '10.50.1.11', port: '9092', lastCheck: '20:00:01', status: 'warning' },
          { ip: '10.50.1.12', port: '9092', lastCheck: '20:00:04', status: 'ok' },
        ],
      },
      {
        name: 'zookeeper.mq.prod',
        addresses: [
          { ip: '10.50.2.10', port: '2181', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.50.2.11', port: '2181', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.50.2.12', port: '2181', lastCheck: '20:00:03', status: 'ok' },
        ],
      },
      {
        name: 'rabbitmq.mq.prod',
        addresses: [
          { ip: '10.50.3.10', port: '5672', lastCheck: '20:00:00', status: 'ok' },
          { ip: '10.50.3.11', port: '5672', lastCheck: '19:59:45', status: 'error' },
          { ip: '10.50.3.12', port: '15672', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
    ],
  },
  {
    id: 'policy-10',
    name: 'DNS & Service Discovery',
    servers: [
      {
        name: 'consul-server.sd.prod',
        addresses: [
          { ip: '10.60.0.10', port: '8500', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.60.0.11', port: '8500', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.60.0.12', port: '8500', lastCheck: '20:00:00', status: 'ok' },
        ],
      },
      {
        name: 'coredns.sd.prod',
        addresses: [
          { ip: '10.60.1.10', port: '53', lastCheck: '20:00:03', status: 'ok' },
          { ip: '10.60.1.11', port: '53', lastCheck: '20:00:01', status: 'ok' },
        ],
      },
    ],
  },
  {
    id: 'policy-11',
    name: 'Object Storage',
    servers: [
      {
        name: 'minio-01.storage.prod',
        addresses: [
          { ip: '10.70.0.10', port: '9000', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.70.0.11', port: '9000', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.70.0.12', port: '9000', lastCheck: '20:00:03', status: 'ok' },
          { ip: '10.70.0.13', port: '9001', lastCheck: '20:00:00', status: 'ok' },
        ],
      },
      {
        name: 'minio-02.storage.prod',
        addresses: [
          { ip: '10.70.1.10', port: '9000', lastCheck: '20:00:04', status: 'ok' },
          { ip: '10.70.1.11', port: '9000', lastCheck: '19:59:52', status: 'warning' },
          { ip: '10.70.1.12', port: '9000', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
      {
        name: 'nfs-gateway.storage.prod',
        addresses: [
          { ip: '10.70.2.10', port: '2049', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.70.2.11', port: '2049', lastCheck: '19:59:30', status: 'error' },
        ],
      },
    ],
  },
  {
    id: 'policy-12',
    name: 'VPN & Security',
    servers: [
      {
        name: 'wireguard.vpn.edge',
        addresses: [
          { ip: '10.80.0.10', port: '51820', lastCheck: '20:00:00', status: 'ok' },
          { ip: '10.80.0.11', port: '51820', lastCheck: '20:00:01', status: 'ok' },
        ],
      },
      {
        name: 'openvpn.vpn.edge',
        addresses: [
          { ip: '10.80.1.10', port: '1194', lastCheck: '20:00:02', status: 'ok' },
          { ip: '10.80.1.11', port: '1194', lastCheck: '19:59:55', status: 'warning' },
          { ip: '10.80.1.12', port: '1194', lastCheck: '20:00:03', status: 'ok' },
        ],
      },
      {
        name: 'vault.security.prod',
        addresses: [
          { ip: '10.80.2.10', port: '8200', lastCheck: '20:00:01', status: 'ok' },
          { ip: '10.80.2.11', port: '8200', lastCheck: '20:00:00', status: 'ok' },
          { ip: '10.80.2.12', port: '8200', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
    ],
  },
];

export const sidebarSections: SidebarSection[] = [
  {
    id: 'events',
    label: 'Events',
    icon: 'events',
  },
  {
    id: 'metrics',
    label: 'Metrics',
    icon: 'metrics',
    children: [
      { id: 'nginx-metrics', label: 'Nginx Metrics', path: '/metrics/nginx' },
      { id: 'backend-monitoring', label: 'Backend Monitoring', path: '/metrics/backend', isActive: true },
    ],
    isExpanded: true,
  },
  {
    id: 'waf',
    label: 'WAF',
    icon: 'waf',
    children: [
      { id: 'policies', label: 'Policies', path: '/waf/policies' },
      { id: 'security-rules', label: 'Security rules', path: '/waf/security-rules' },
      { id: 'custom-security-rules', label: 'Custom security rules', path: '/waf/custom-security-rules' },
      { id: 'limit-connection-zones', label: 'Limit connection zones', path: '/waf/limit-connection-zones' },
      { id: 'limit-request-zones', label: 'Limit request zones', path: '/waf/limit-request-zones' },
    ],
    isExpanded: true,
  },
  {
    id: 'certificates',
    label: 'Certificates',
    icon: 'certificates',
    children: [
      { id: 'certificates-list', label: 'Certificates', path: '/certificates' },
      { id: 'cas', label: 'Cas', path: '/certificates/cas' },
    ],
    isExpanded: true,
  },
  {
    id: 'network',
    label: 'Network',
    icon: 'network',
    children: [
      { id: 'interfaces', label: 'Interfaces', path: '/network/interfaces' },
      { id: 'virtual-ips', label: 'Virtual IPs', path: '/network/virtual-ips' },
    ],
    isExpanded: true,
  },
];
