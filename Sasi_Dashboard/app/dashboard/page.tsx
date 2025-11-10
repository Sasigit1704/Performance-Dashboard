'use client';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import PerformanceMonitor from '../../components/ui/PerformanceMonitor';
import { useDataStream } from '../../hooks/useDataStream';
export default function DashboardPage(){
  const data = useDataStream(100);
  return (
    <div style={{padding:'20px',fontFamily:'Arial'}}>
      <h1>Real-Time Performance Dashboard</h1>
      <PerformanceMonitor/>
      <LineChart data={data}/>
      <BarChart data={data}/>
    </div>
  );
}
