
import React from 'react';
import { STUDENTS } from './constants';
import DashboardFrame from './DashboardFrame';

const BastiDashboard: React.FC = () => {
  const data = STUDENTS.basti;
  return <DashboardFrame name={data.name} quote={data.quote} pbiUrl={data.pbiUrl} />;
};

export default BastiDashboard;
