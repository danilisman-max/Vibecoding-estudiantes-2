
import React from 'react';
import { STUDENTS } from './constants';
import DashboardFrame from './DashboardFrame';

const MarinaDashboard: React.FC = () => {
  const data = STUDENTS.marina;
  return <DashboardFrame name={data.name} quote={data.quote} pbiUrl={data.pbiUrl} />;
};

export default MarinaDashboard;
