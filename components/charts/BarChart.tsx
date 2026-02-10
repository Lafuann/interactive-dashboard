"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface BarChartProps {
  data: ChartData<"bar">;
  options?: ChartOptions<"bar">;
  className?: string;
}

export function BarChart({ data, options, className }: BarChartProps) {
  const defaultOptions: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
    },
    ...options,
  };

  return (
    <div className={className}>
      <Bar options={defaultOptions} data={data} />
    </div>
  );
}
