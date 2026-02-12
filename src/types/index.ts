export type AddressStatus = 'ok' | 'error' | 'warning';

export interface BackendAddress {
  ip: string;
  port: string;
  lastCheck: string;
  status: AddressStatus;
}

export interface Server {
  name: string;
  addresses: BackendAddress[];
}

export interface Policy {
  id: string;
  name: string;
  servers: Server[];
}

export interface SidebarSection {
  id: string;
  label: string;
  icon: string;
  children?: SidebarItem[];
  isExpanded?: boolean;
}

export interface SidebarItem {
  id: string;
  label: string;
  path: string;
  isActive?: boolean;
}
