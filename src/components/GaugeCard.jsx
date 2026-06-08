import React from "react";
import { 
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis
} from "recharts";
import { animations } from '../assets/dummyStyles';
import { TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';

const GaugeCard = ({
  gauge = {},
  colorInfo = {},
  timeFrameLabel = "",
  highlightNegative = false,
}) => {
  const { name = "Metric", value = 0, max = 100 } = gauge;
  const isNegative = value < 0;
  const absValue = Math.abs(value);
  
  // For negative values, we'll show the absolute value in the chart but indicate it's negative in text
  const chartValue = isNegative ? absValue : value;
  const percentage = Math.min((absValue / max) * 100, 100);

  // Determine colors based on whether value is negative
  const gradientStart = isNegative ? '#FF6347' : (colorInfo.gradientStart || '#4CAF50');
  const gradientEnd = isNegative ? '#EA6113' : (colorInfo.gradientEnd || '#66BB6A');
  
  // Texte vert foncé pour meilleure lisibilité
  const textColor = isNegative ? 'text-[#FF6347]' : 'text-[#2E7D32]'; // Vert foncé
  const percentColor = isNegative ? 'text-[#FF6347]/80' : 'text-[#2E7D32]/80';
  
  // Fond gris clair / blanc cassé
  const bgColor = isNegative ? '#FFF5F0' : '#F8F9FA'; // Blanc cassé / gris très clair
  const borderColor = isNegative ? 'border-[#FF6347]/30' : 'border-[#4CAF50]/30';
  
  // Background color for the radial bar (gris clair)
  const backgroundFill = isNegative ? '#FFE4DC' : '#E8F5E9';

  // Get the appropriate icon based on name
  const getIcon = () => {
    switch (name) {
      case "Income":
        return <TrendingUp className="w-5 h-5 text-[#2E7D32]" />;
      case "Spent":
        return <TrendingDown className="w-5 h-5 text-[#FF6347]" />;
      case "Savings":
        return <PiggyBank className="w-5 h-5 text-[#2E7D32]" />;
      default:
        return null;
    }
  };

  return (
    <div 
      className={`rounded-xl p-5 -mx-3 lg:-mx-0 md:-mx-5 shadow-md flex flex-col items-center border ${borderColor} ${animations.hoverLift} ${animations.fadeInUp}`}
      style={{ backgroundColor: bgColor }}
    >
      <h3 className={`text-lg font-semibold mb-4 ${textColor} flex items-center gap-2`}>
        {getIcon()}
        {name}
      </h3>
      <div className="w-full h-48">
        <ResponsiveContainer>
          <RadialBarChart
            data={[{...gauge, value: chartValue}]}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius="70%"
            outerRadius="100%"
          >
            <PolarAngleAxis
              type="number"
              domain={[0, max]}
              angleAxisId={0}
              tick={false}
              allowDataOverflow
            />

            <RadialBar
              minAngle={15}
              background={{ fill: backgroundFill }}
              dataKey="value"
              cornerRadius="50%"
              fill={`url(#${name}Gradient)`}
            />

            <text 
              x="50%" 
              y="50%" 
              textAnchor="middle" 
              dominantBaseline="middle"
              className={`text-2xl font-bold ${textColor}`}
            >
              {isNegative ? '-' : ''}${Math.round(absValue).toLocaleString()}
            </text>
            <text 
              x="50%" 
              y="65%" 
              textAnchor="middle" 
              dominantBaseline="middle"
              className={`text-sm ${percentColor}`}
            >
              {Math.round(percentage)}%
            </text>

            <defs>
              <linearGradient id={`${name}Gradient`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={gradientStart} />
                <stop offset="100%" stopColor={gradientEnd} />
              </linearGradient>
            </defs>
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
      <div className="text-center mt-3">
        {isNegative && highlightNegative && (
          <p className="text-sm text-[#FF6347] font-semibold mb-1 flex items-center justify-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#FF6347] animate-pulse"></span>
            Negative savings
          </p>
        )}
        <p className={`text-xs ${percentColor}`}>
          {timeFrameLabel} data
        </p>
      </div>
    </div>
  );
};

export default GaugeCard;