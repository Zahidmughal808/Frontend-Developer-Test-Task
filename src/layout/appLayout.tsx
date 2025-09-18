import React, { ReactNode } from 'react';

type AppLayoutProps = {
  children: ReactNode;
};

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="app-layout">
      {children}
    </div>
  );
};

export default AppLayout;
