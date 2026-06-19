import React from 'react';

export default function SalesChart() {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-64 flex flex-col justify-between">
      <h5 className="font-bold text-gray-700 text-sm">Sales Performance Trends</h5>
      <div className="flex-1 flex items-end gap-3 justify-between pt-6 px-2">
        {/* Simplified purely computational component representation for visual clarity without charting packages */}
        <div className="bg-blue-100 hover:bg-blue-200 w-full h-[40%] rounded-t-md transition-all"></div>
        <div className="bg-blue-100 hover:bg-blue-200 w-full h-[65%] rounded-t-md transition-all"></div>
        <div className="bg-blue-600 w-full h-[85%] rounded-t-md transition-all"></div>
        <div className="bg-blue-100 hover:bg-blue-200 w-full h-[50%] rounded-t-md transition-all"></div>
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
        <span>wk 1</span><span>wk 2</span><span>wk 3</span><span>wk 4</span>
      </div>
    </div>
  );
}