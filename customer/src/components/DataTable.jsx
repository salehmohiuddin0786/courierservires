"use client";

import { useState } from "react";

export default function DataTable({ rows, columns, onRowClick, emptyMessage = "No data found" }) {
  const [hoveredRow, setHoveredRow] = useState(null);

  if (!rows || rows.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 rounded-xl bg-[#f4f7f1] border-2 border-dashed border-[#2B5748]/20">
        <svg className="w-12 h-12 text-[#2B5748]/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <p className="text-sm font-medium text-[#273338]/60">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#2B5748]/15 bg-white shadow-sm">
      <div className="divide-y divide-[#2B5748]/10">
        {rows.map((row, rowIndex) => {
          const rowKey = Array.isArray(row) ? row.join("-") : `row-${rowIndex}`;
          
          return (
            <div
              className={`
                grid gap-3 p-4 text-sm transition-all duration-200 
                ${columns} 
                ${rowIndex !== rows.length - 1 ? 'border-b border-[#2B5748]/10' : ''}
                ${onRowClick ? 'cursor-pointer hover:bg-gradient-to-r hover:from-[#9CB080]/10 hover:to-transparent' : 'hover:bg-[#9CB080]/5'}
                group
              `}
              key={rowKey}
              onClick={() => onRowClick && onRowClick(row, rowIndex)}
              onMouseEnter={() => setHoveredRow(rowIndex)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              {row.map((cell, cellIndex) => {
                // Check if cell is a React element (for custom rendering)
                const isReactElement = typeof cell === 'object' && cell !== null && cell.$$typeof;
                
                return (
                  <div 
                    key={`${rowKey}-${cellIndex}`} 
                    className={`
                      flex items-center gap-2
                      ${cellIndex === 0 ? 'font-semibold text-[#2B5748]' : 'text-[#273338]/80'}
                      ${hoveredRow === rowIndex && cellIndex === 0 ? 'text-[#2B5748]' : ''}
                    `}
                  >
                    {/* Status indicator for first column */}
                    {cellIndex === 0 && !isReactElement && (
                      <div className="w-1.5 h-1.5 rounded-full bg-[#9CB080] opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                    
                    {/* Render cell content */}
                    {isReactElement ? cell : (
                      <span className="break-words">
                        {cell}
                      </span>
                    )}
                    
                    {/* Action indicator for clickable rows */}
                    {onRowClick && cellIndex === row.length - 1 && (
                      <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 text-[#2B5748]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}