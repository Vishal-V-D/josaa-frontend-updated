import React from 'react';
import { ArrowUp, ArrowDown, ArrowDownUp } from 'lucide-react';

// The data structure for the TNEA colleges
interface TNEACollege {
  "College Code": number;
  "Name": string;
  "District": string;
  "Region": string;
  "NIRF"?: number | string;
  "Governance": string;
  "Full Data": string;
  "Type": string;
   // NIRF can be a number or a string like "101-150"
}

interface TableProps {
  data: TNEACollege[];
  headers: string[];
  onSort: (key: string) => void;
  sortConfig: { key: string | null; direction: 'asc' | 'desc' | null };
}

const TNEATable: React.FC<TableProps> = ({ data, headers, onSort, sortConfig }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        No data available to display.
      </div>
    );
  }

  const getSortIcon = (header: string) => {
    if (sortConfig.key === header) {
      if (sortConfig.direction === 'asc') {
        return <ArrowUp size={16} className="ml-2 inline opacity-80" />;
      }
      return <ArrowDown size={16} className="ml-2 inline opacity-80" />;
    }
    return <ArrowDownUp size={16} className="ml-2 inline opacity-80" />;
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-border shadow-elegant transition-smooth bg-card">
      <table className="min-w-full table-auto border-separate border-spacing-0">
        <thead>
          <tr className="bg-secondary">
            <th className="px-4 py-3 text-center text-sm font-semibold text-foreground/80 rounded-tl-lg">
              S.No
            </th>
            {headers.map((header, index) => (
              <th
                key={index}
                className={`px-4 py-3 text-center text-sm font-semibold text-foreground/80 cursor-pointer
                  ${index === headers.length - 1 ? 'rounded-tr-lg' : ''}`}
                onClick={() => onSort(header)}
              >
                <div className="flex items-center justify-center">
                  {header}
                  {getSortIcon(header)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className={`${index % 2 === 0 ? 'bg-background' : 'bg-secondary'} hover:bg-secondary/70 transition-colors`}
            >
              <td className="px-4 py-2 text-center text-sm text-foreground">
                {index + 1}
              </td>
              {headers.map((header, colIndex) => {
                const cellContent = row[header as keyof TNEACollege];
                return (
                  <td key={colIndex} className="px-4 py-2 text-center text-sm text-foreground">
                    {cellContent}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TNEATable;
