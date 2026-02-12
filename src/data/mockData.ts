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
