"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  data: ChartData<"pie">;
  options?: ChartOptions<"pie">;
  className?: string;
}

export function PieChart({ data, options, className }: PieChartProps) {
  const defaultOptions: ChartOptions<"pie"> = {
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
      <Pie options={defaultOptions} data={data} />
    </div>
  );
}
