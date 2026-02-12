import type { Policy, SidebarSection } from '../types';

export const policies: Policy[] = [
  {
    id: 'policy-1',
    name: 'Политика',
    servers: [
      {
        name: 'Serexample.com',
        addresses: [
          { ip: '3321.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'ok' },
          { ip: '3321.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'ok' },
          { ip: '3321.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'error' },
        ],
      },
      {
        name: 'Serexample.com2',
        addresses: [
          { ip: '3322.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'warning' },
        ],
      },
      {
        name: 'Serexample.com3',
        addresses: [
          { ip: '6622.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
    ],
  },
  {
    id: 'policy-2',
    name: 'Политика2',
    servers: [
      {
        name: 'Serexample.com',
        addresses: [
          { ip: '3321.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'ok' },
          { ip: '3321.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'error' },
          { ip: '3321.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
      {
        name: 'Serexample.com2',
        addresses: [
          { ip: '3322.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'ok' },
        ],
      },
      {
        name: 'Serexample.com3',
        addresses: [
          { ip: '6622.323.323.32', port: '3213', lastCheck: '20:00:02', status: 'warning' },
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
