import { createContext, useContext } from 'react';

const TableContext = createContext();

export function TableProvider({ children, value }) {
  return <TableContext.Provider value={value}>{children}</TableContext.Provider>;
}

export function useTable() {
  const context = useContext(TableContext);
  if (context === undefined) {
    throw new Error('useTable must be used within a TableProvider');
  }
  return context;
}
