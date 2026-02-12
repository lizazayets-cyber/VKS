import { useState } from 'react';
import type { SidebarSection } from '../../types';
import { sidebarSections } from '../../data/mockData';
import {
  IconEvents,
  IconMetrics,
  IconWaf,
  IconCertificates,
  IconNetwork,
  IconChevronDown,
  IconChevronUp,
  IconCheck,
  IconCollapse,
} from '../Icons/Icons';
import styles from './Sidebar.module.scss';

const iconMap: Record<string, React.FC> = {
  events: IconEvents,
  metrics: IconMetrics,
  waf: IconWaf,
  certificates: IconCertificates,
  network: IconNetwork,
};

export default function Sidebar() {
  const [sections, setSections] = useState<SidebarSection[]>(sidebarSections);

  const toggleSection = (id: string) => {
    setSections((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, isExpanded: !s.isExpanded } : s
      )
    );
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoText}>THEWALL</span>
        <button className={styles.logoStatus} aria-label="Collapse sidebar">
          <IconCollapse />
        </button>
        <IconCheck />
      </div>

      <nav className={styles.nav}>
        {sections.map((section) => {
          const Icon = iconMap[section.icon] || IconEvents;
          return (
            <div key={section.id}>
              <button
                className={styles.sectionHeader}
                onClick={() => section.children && toggleSection(section.id)}
              >
                <span className={styles.sectionIcon}>
                  <Icon />
                </span>
                <span className={styles.sectionLabel}>{section.label}</span>
                {section.children && (
                  <span
                    className={`${styles.sectionToggle} ${
                      section.isExpanded ? '' : styles.sectionToggleRotated
                    }`}
                  >
                    {section.isExpanded ? <IconChevronUp /> : <IconChevronDown />}
                  </span>
                )}
              </button>

              {section.isExpanded && section.children && (
                <div className={styles.children}>
                  {section.children.map((child) => (
                    <button
                      key={child.id}
                      className={`${styles.childItem} ${
                        child.isActive ? styles.childItemActive : ''
                      }`}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className={styles.profile}>
        <div className={styles.profileLeft}>
          <div className={styles.profileAvatar}>A</div>
          <span className={styles.profileName}>Profile</span>
        </div>
        <span className={styles.profileVersion}>v.1.3.0</span>
      </div>
    </aside>
  );
}
