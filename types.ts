
export interface UploadedFile {
  id: string;
  name: string;
  uploadDate: string;
  rowCount: number;
  columnCount: number;
}

export interface AnalysisData {
  fileName: string;
  headers: string[];
  data: Record<string, any>[];
}

export enum AppState {
  LOGIN,
  DASHBOARD,
  ANALYSIS,
  PROFILE,
}

export enum ChartType {
  BAR = 'Bar Chart',
  LINE = 'Line Chart',
  AREA = 'Area Chart',
  SCATTER = 'Scatter Plot (2D)',
  SCATTER_3D = 'Scatter Plot (3D)',
}

export interface ChartConfig {
  chartType: ChartType;
  xAxis: string;
  yAxis: string;
  zAxis?: string;
}

export interface AISummaryData {
    summary: string;
    trends: string[];
    outliers: string[];
    chartSuggestion: string;
}