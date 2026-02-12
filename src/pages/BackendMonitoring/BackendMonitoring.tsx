import { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Header from '../../components/Header/Header';
import SearchBar from '../../components/SearchBar/SearchBar';
import PolicyList from '../../components/PolicyList/PolicyList';
import PolicyListCards from '../../components/PolicyList/PolicyListCards';
import PolicyListTable from '../../components/PolicyList/PolicyListTable';
import { policies } from '../../data/mockData';
import styles from './BackendMonitoring.module.scss';

type ViewMode = 'list' | 'cards' | 'table';

const VIEW_LABELS: Record<ViewMode, string> = {
  list: 'List',
  cards: 'Cards',
  table: 'Table',
};

export default function BackendMonitoring() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  return (
    <div className={styles.page}>
      <Sidebar />
      <main className={styles.content}>
        <Header title="Backend Monitoring" />
        <div className={styles.body}>
          <div className={styles.toolbar}>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <div className={styles.viewToggle}>
              {(['list', 'cards', 'table'] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  className={`${styles.viewBtn} ${viewMode === mode ? styles.viewBtnActive : ''}`}
                  onClick={() => setViewMode(mode)}
                >
                  {VIEW_LABELS[mode]}
                </button>
              ))}
            </div>
          </div>

          {viewMode === 'list' && (
            <PolicyList policies={policies} searchQuery={searchQuery} />
          )}
          {viewMode === 'cards' && (
            <PolicyListCards policies={policies} searchQuery={searchQuery} />
          )}
          {viewMode === 'table' && (
            <PolicyListTable policies={policies} searchQuery={searchQuery} />
          )}
        </div>
      </main>
    </div>
  );
}
