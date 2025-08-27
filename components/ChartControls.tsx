
import React from 'react';
import { ChartConfig, ChartType } from '../types.ts';

interface ChartControlsProps {
  headers: string[];
  config: ChartConfig;
  setConfig: React.Dispatch<React.SetStateAction<ChartConfig>>;
}

const SelectInput: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & {label: string}> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <select 
            {...props}
            className="block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        >
            {props.children}
        </select>
    </div>
);


const ChartControls: React.FC<ChartControlsProps> = ({ headers, config, setConfig }) => {
  const handleConfigChange = <K extends keyof ChartConfig,>(key: K, value: ChartConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg space-y-6">
        <h2 className="text-xl font-bold text-white">Chart Configuration</h2>
        
        <SelectInput
            label="Chart Type"
            value={config.chartType}
            onChange={e => handleConfigChange('chartType', e.target.value as ChartType)}
        >
            {Object.values(ChartType).map(type => (
                <option key={type} value={type}>{type}</option>
            ))}
        </SelectInput>

        <SelectInput
            label="X-Axis (Category)"
            value={config.xAxis}
            onChange={e => handleConfigChange('xAxis', e.target.value)}
        >
            {headers.map(header => (
                <option key={header} value={header}>{header}</option>
            ))}
        </SelectInput>

        <SelectInput
            label="Y-Axis (Value)"
            value={config.yAxis}
            onChange={e => handleConfigChange('yAxis', e.target.value)}
        >
            {headers.map(header => (
                <option key={header} value={header}>{header}</option>
            ))}
        </SelectInput>
        
        {config.chartType === ChartType.SCATTER_3D && (
            <SelectInput
                label="Z-Axis (Value)"
                value={config.zAxis || ''}
                onChange={e => handleConfigChange('zAxis', e.target.value)}
            >
                {headers.map(header => (
                    <option key={header} value={header}>{header}</option>
                ))}
            </SelectInput>
        )}
    </div>
  );
};

export default ChartControls;