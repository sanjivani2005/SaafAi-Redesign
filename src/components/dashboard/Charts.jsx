'use client';

import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { useEffect, useState } from 'react';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Helper function to get CSS variable value as HSL string
const getCSSVariable = (variableName) => {
  if (typeof window === 'undefined') return '';
  const root = document.documentElement;
  const value = getComputedStyle(root).getPropertyValue(variableName).trim();
  // If value is just HSL numbers (e.g., "192 58% 67%"), wrap it in hsl()
  if (value && !value.startsWith('hsl(') && !value.startsWith('#') && !/^\d+\.?\d*$/.test(value)) {
    return `hsl(${value})`;
  }
  return value || '';
};

// Helper to get numeric CSS variable (for opacity, etc.)
const getNumericCSSVariable = (variableName, defaultValue = '0') => {
  if (typeof window === 'undefined') return defaultValue;
  const root = document.documentElement;
  const value = getComputedStyle(root).getPropertyValue(variableName).trim();
  return value || defaultValue;
};

// Helper to get chart colors based on theme
const getChartColors = () => {
  return {
    primary: getCSSVariable('--chart-primary'),
    primaryDark: getCSSVariable('--chart-primary-dark'),
    secondary: getCSSVariable('--chart-secondary'),
    accent: getCSSVariable('--chart-accent'),
    tooltipBg: getCSSVariable('--chart-tooltip-bg'),
    tooltipTitle: getCSSVariable('--chart-tooltip-title'),
    tooltipBody: getCSSVariable('--chart-tooltip-body'),
    tooltipBorder: getCSSVariable('--chart-tooltip-border'),
    grid: getCSSVariable('--chart-grid'),
    text: getCSSVariable('--chart-text'),
    chartBg: getCSSVariable('--chart-bg'),
    chartBorder: getCSSVariable('--chart-border'),
    gradientStart: getCSSVariable('--chart-gradient-start'),
    gradientEnd: getCSSVariable('--chart-gradient-end'),
    gradientOpacityStart: getNumericCSSVariable('--chart-gradient-opacity-start', '0.2'),
    gradientOpacityEnd: getNumericCSSVariable('--chart-gradient-opacity-end', '0.4'),
  };
};

// Washroom Cleanliness Impact Chart
export function WashroomCleanlinessChart() {
  const [chartColors, setChartColors] = useState(getChartColors());

  useEffect(() => {
    // Update colors when theme changes
    const updateColors = () => setChartColors(getChartColors());
    updateColors();
    
    // Watch for theme changes
    const observer = new MutationObserver(updateColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    
    return () => observer.disconnect();
  }, []);

  const data = {
    labels: ['Budhawar Bazaar', 'Narendra Nagar', 'Sakkardara Bridge'],
    datasets: [
      {
        label: 'Before Cleaning',
        data: [4.2, 3.8, 4.5],
        backgroundColor: chartColors.secondary || 'hsl(229 20% 90%)',
        borderRadius: 6,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
      {
        label: 'After Cleaning',
        data: [9.1, 8.8, 9.4],
        backgroundColor: chartColors.primaryDark || 'hsl(218 43% 37%)',
        borderRadius: 6,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          boxWidth: 12,
          padding: 16,
          usePointStyle: true,
          pointStyle: 'circle',
          color: chartColors.text || 'hsl(215 16% 47%)',
        },
      },
      title: {
        display: true,
        text: 'Washroom Cleanliness Impact',
        font: {
          size: 16,
          weight: 600,
        },
        padding: {
          bottom: 16,
        },
        color: chartColors.text || 'hsl(215 16% 47%)',
      },
      tooltip: {
        backgroundColor: chartColors.tooltipBg || 'hsl(0 0% 100%)',
        titleColor: chartColors.tooltipTitle || 'hsl(215 28% 17%)',
        bodyColor: chartColors.tooltipBody || 'hsl(215 16% 35%)',
        borderColor: chartColors.tooltipBorder || 'hsl(220 13% 91%)',
        borderWidth: 1,
        padding: 12,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context) => {
            return `Score: ${context.raw}`;
          },
        },
      },
      datalabels: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: chartColors.text || 'hsl(215 16% 47%)',
        },
      },
      y: {
        grid: {
          color: chartColors.grid || 'hsl(210 20% 96%)',
          drawBorder: false,
        },
        ticks: {
          color: chartColors.text || 'hsl(215 16% 47%)',
          stepSize: 2,
          max: 10,
        },
      },
    },
  };

  return (
    <div className="bg-card dark:bg-card rounded-2xl border border-border dark:border-border shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.65)] p-5 h-full">
      <Bar 
        data={data} 
        options={options}
        plugins={[{
          id: 'customDataLabels',
          afterDatasetsDraw(chart, args, options) {
            const { ctx, data, chartArea: { top, bottom, left, right, width, height } } = chart;
            
            data.datasets.forEach((dataset, i) => {
              const meta = chart.getDatasetMeta(i);
              meta.data.forEach((bar, index) => {
                const data = dataset.data[index];
                // Use chart text color for first dataset, white for second
                ctx.fillStyle = i === 0 ? (chartColors.tooltipBody || 'hsl(215 16% 35%)') : chartColors.tooltipBg || 'white';
                ctx.font = '500 12px Inter';
                ctx.textAlign = 'center';
                ctx.fillText(data, bar.x, bar.y - 8);
              });
            });
          }
        }]}
      />
    </div>
  );
}

// Cleaner Performance Chart
export function CleanerPerformanceChart() {
  const [chartColors, setChartColors] = useState(getChartColors());

  useEffect(() => {
    // Update colors when theme changes
    const updateColors = () => setChartColors(getChartColors());
    updateColors();
    
    // Watch for theme changes
    const observer = new MutationObserver(updateColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    
    return () => observer.disconnect();
  }, []);

  // Helper to convert HSL string to rgba with opacity
  const hslToRgba = (hslString, opacity) => {
    if (!hslString || !hslString.includes('hsl(')) {
      // Fallback to chart primary color
      const fallbackColor = chartColors.primary || chartColors.gradientStart || 'hsl(192 58% 67%)';
      if (fallbackColor.includes('hsl(')) {
        return hslToRgba(fallbackColor, opacity);
      }
      return `rgba(127, 199, 217, ${opacity})`; // Default primary color in RGB
    }
    // Extract HSL values: hsl(192 58% 67%) -> ['192', '58', '67']
    const match = hslString.match(/hsl\((\d+)\s+(\d+)%\s+(\d+)%\)/);
    if (!match) {
      const fallbackColor = chartColors.primary || 'hsl(192 58% 67%)';
      return hslToRgba(fallbackColor, opacity);
    }
    
    const [, h, s, l] = match;
    // Simple HSL to RGB conversion
    const hNum = parseInt(h) / 360;
    const sNum = parseInt(s) / 100;
    const lNum = parseInt(l) / 100;
    
    const c = (1 - Math.abs(2 * lNum - 1)) * sNum;
    const x = c * (1 - Math.abs((hNum * 6) % 2 - 1));
    const m = lNum - c / 2;
    
    let r, g, b;
    if (hNum < 1/6) { r = c; g = x; b = 0; }
    else if (hNum < 2/6) { r = x; g = c; b = 0; }
    else if (hNum < 3/6) { r = 0; g = c; b = x; }
    else if (hNum < 4/6) { r = 0; g = x; b = c; }
    else if (hNum < 5/6) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }
    
    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);
    
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Tasks Completed',
        data: [12, 15, 18, 14, 20, 22, 24],
        borderColor: 'transparent',
        backgroundColor: (context) => {
          const primaryColor = chartColors.gradientStart || chartColors.primary || 'hsl(192 58% 67%)';
          const opacityStart = parseFloat(chartColors.gradientOpacityStart || '0.2');
          const opacityEnd = parseFloat(chartColors.gradientOpacityEnd || '0.4');
          const bgColor = [
            hslToRgba(primaryColor, opacityStart),
            hslToRgba(primaryColor, opacityEnd),
          ];
          if (!context.chart.chartArea) return bgColor[0];
          const { ctx, chartArea: { top, bottom } } = context.chart;
          const gradient = ctx.createLinearGradient(0, top, 0, bottom);
          gradient.addColorStop(0, bgColor[0]);
          gradient.addColorStop(1, bgColor[1]);
          return gradient;
        },
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: chartColors.tooltipBg || 'white',
        pointBorderColor: chartColors.primary || 'hsl(192 58% 67%)',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  // Find the index of the highest value
  const maxValueIndex = data.datasets[0].data.indexOf(Math.max(...data.datasets[0].data));
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Cleaner Performance This Week',
        font: {
          size: 16,
          weight: 600,
        },
        padding: {
          bottom: 16,
        },
        color: chartColors.text || 'hsl(215 16% 47%)',
      },
      tooltip: {
        backgroundColor: chartColors.tooltipBg || 'hsl(0 0% 100%)',
        titleColor: chartColors.tooltipTitle || 'hsl(215 28% 17%)',
        bodyColor: chartColors.tooltipBody || 'hsl(215 16% 35%)',
        borderColor: chartColors.tooltipBorder || 'hsl(220 13% 91%)',
        borderWidth: 1,
        padding: 12,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context) => {
            return `${context.parsed.y} tasks`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: chartColors.text || 'hsl(215 16% 47%)',
        },
      },
      y: {
        grid: {
          color: chartColors.grid || 'hsl(210 20% 96%)',
          drawBorder: false,
        },
        ticks: {
          color: chartColors.text || 'hsl(215 16% 47%)',
          stepSize: 5,
        },
        min: 0,
        max: 30,
      },
    },
  };

  return (
    <div className="bg-card dark:bg-card rounded-2xl border border-border dark:border-border shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.65)] p-5 h-full relative">
      <div className="absolute right-4 top-4 bg-[hsl(var(--bg-very-light-cyan))] dark:bg-[hsl(var(--muted))] text-[hsl(var(--chart-primary))] dark:text-[hsl(var(--chart-primary))] text-xs font-medium px-2.5 py-1 rounded-full flex items-center">
        <span className="mr-1">▲</span> Tasks +27%
      </div>
      <Line data={data} options={options} />
      {data.labels.map((label, i) => (
        <div 
          key={i}
          className={`absolute ${i === maxValueIndex ? 'block' : 'hidden'}`}
          style={{
            left: `${(i / (data.labels.length - 1)) * 100}%`,
            top: '50%',
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div className="bg-[hsl(var(--chart-accent))] text-white text-xs font-medium px-2 py-1 rounded-full flex items-center">
            <span className="mr-1">★</span> {data.datasets[0].data[i]} tasks
          </div>
        </div>
      ))}
    </div>
  );
}
