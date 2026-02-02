
import React from 'react';
import { STUDENTS } from './constants';
import DashboardFrame from './DashboardFrame';

const CacheDashboard: React.FC = () => {
  const data = STUDENTS.cache;
  return <DashboardFrame name={data.name} quote={data.quote} pbiUrl={data.pbiUrl} />;
};

export default CacheDashboard;
