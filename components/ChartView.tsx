import React, { forwardRef } from 'react';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ZAxis } from 'recharts';
import Plot from 'react-plotly.js';
import { ChartConfig, ChartType } from '../types.ts';

interface ChartViewProps {
  data: any[];
  config: ChartConfig;
}

const RechartsTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-gray-700 text-white p-3 rounded-md border border-gray-600 shadow-lg">
                <p className="font-bold">{`${label}`}</p>
                {payload.map((pld: any, index: number) => (
                    <p key={index} style={{ color: pld.color }}>{`${pld.name}: ${pld.value}`}</p>
                ))}
            </div>
        );
    }
    return null;
};


const ChartView = forwardRef<HTMLDivElement, ChartViewProps>(({ data, config }, ref) => {
  const renderChart = () => {
    if (!config.xAxis || !config.yAxis || data.length === 0) {
      return <div className="flex items-center justify-center h-full text-gray-500">Select X and Y axes to generate a chart.</div>;
    }

    switch (config.chartType) {
      case ChartType.BAR:
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
              <XAxis dataKey="name" stroke="#a0aec0" />
              <YAxis stroke="#a0aec0" />
              <Tooltip content={<RechartsTooltip />} cursor={{ fill: 'rgba(147, 197, 253, 0.1)' }} />
              <Legend wrapperStyle={{ color: '#a0aec0' }}/>
              <Bar dataKey={config.yAxis} fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        );
      case ChartType.LINE:
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
              <XAxis dataKey="name" stroke="#a0aec0" />
              <YAxis stroke="#a0aec0" />
              <Tooltip content={<RechartsTooltip />} />
              <Legend wrapperStyle={{ color: '#a0aec0' }}/>
              <Line type="monotone" dataKey={config.yAxis} stroke="#818cf8" strokeWidth={2} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        );
      case ChartType.AREA:
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
              <XAxis dataKey="name" stroke="#a0aec0" />
              <YAxis stroke="#a0aec0" />
              <Tooltip content={<RechartsTooltip />} />
              <Legend wrapperStyle={{ color: '#a0aec0' }}/>
              <Area type="monotone" dataKey={config.yAxis} stroke="#818cf8" fillOpacity={1} fill="url(#colorUv)" />
            </AreaChart>
          </ResponsiveContainer>
        );
      case ChartType.SCATTER:
        return (
            <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                    <XAxis type="category" dataKey="name" name={config.xAxis} stroke="#a0aec0" />
                    <YAxis type="number" dataKey={config.yAxis} name={config.yAxis} stroke="#a0aec0" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<RechartsTooltip />} />
                    <Legend wrapperStyle={{ color: '#a0aec0' }}/>
                    <Scatter name="Data points" data={data} fill="#8884d8" />
                </ScatterChart>
            </ResponsiveContainer>
        );
      case ChartType.SCATTER_3D:
        if (!config.zAxis) {
            return <div className="flex items-center justify-center h-full text-gray-500">Please select a Z-axis for the 3D Scatter Plot.</div>;
        }
        return (
          <Plot
            data={[
              {
                x: data.map(d => d.name),
                y: data.map(d => d[config.yAxis]),
                z: data.map(d => d[config.zAxis!]),
                mode: 'markers',
                type: 'scatter3d',
                marker: { color: '#818cf8', size: 5 },
              },
            ]}
            layout={{
                title: { text: `${config.xAxis} vs ${config.yAxis} vs ${config.zAxis}` },
                autosize: true,
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)',
                font: { color: '#a0aec0' },
                scene: {
                    xaxis: { title: { text: config.xAxis }, color: '#a0aec0', gridcolor: '#4a5568' },
                    yaxis: { title: { text: config.yAxis }, color: '#a0aec0', gridcolor: '#4a5568' },
                    zaxis: { title: { text: config.zAxis }, color: '#a0aec0', gridcolor: '#4a5568' },
                },
                margin: { l: 0, r: 0, b: 0, t: 40 }
            }}
            useResizeHandler={true}
            style={{ width: '100%', height: '100%' }}
            config={{ responsive: true }}
          />
        );
      default:
        return <div>Unsupported chart type</div>;
    }
  };

  return <div ref={ref} className="w-full h-full min-h-[450px]">{renderChart()}</div>;
});

export default ChartView;