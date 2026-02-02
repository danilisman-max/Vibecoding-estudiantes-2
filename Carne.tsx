
import React from 'react';
import { STUDENTS } from './constants';
import DashboardFrame from './DashboardFrame';

const CarneDashboard: React.FC = () => {
  const data = STUDENTS.carne;
  return <DashboardFrame name={data.name} quote={data.quote} pbiUrl={data.pbiUrl} />;
};

export default CarneDashboard;
