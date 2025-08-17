import React from 'react';
import { ArrowUp, ArrowDown, ArrowDownUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface TNEACollege {
  "College Code": number;
  "Name": string;
  "District": string;
  "Region": string;
  "NIRF"?: number | string;
  "Governance": string;
  "Full Data": string;
  "Type": string;
}

interface TableProps {
  data: TNEACollege[];
  headers: string[];
  onSort: (key: string) => void;
  sortConfig: { key: string | null; direction: 'asc' | 'desc' | null };
}

const TNEATable: React.FC<TableProps> = ({ data, headers, onSort, sortConfig }) => {
  const navigate = useNavigate();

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
    return <ArrowDownUp size={16} className="ml-2 inline opacity-40" />;
  };

  const onRowClick = (collegeName: string) => {
    navigate('/tnea-colleges', { state: { collegeName } });
  };

  return (
    <div className="overflow-x-auto rounded-xl shadow-lg border border-border">
      <table className="min-w-full divide-y divide-border">
        <thead className="bg-secondary">
          <tr>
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
              className={`${index % 2 === 0 ? 'bg-background' : 'bg-secondary'} hover:bg-primary/20 transition-colors cursor-pointer`}
              onClick={() => onRowClick(row.Name)}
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