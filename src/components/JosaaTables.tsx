import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowDown, ArrowDownUp, X } from 'lucide-react';
import SeatMatrixTable from './seat-matrix-table';
import seatMatrixSampleData from '../assets/constants/seat-matrix-sample.json';

interface TableProps {
  data: Record<string, any>[];
  headers: string[];
  onSort: (key: string) => void;
  sortConfig: { key: string | null; direction: 'asc' | 'desc' | null };
}

const JosaaTables: React.FC<TableProps> = ({ data, headers, onSort, sortConfig }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogData, setDialogData] = useState<any[]>([]);
  const navigate = useNavigate();

  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        No data available to display.
      </div>
    );
  }

  const handleCellClick = (item: Record<string, any>) => {
    // Navigate to the institutes page, passing the college name in the state
    navigate('/institutes', { state: { collegeName: item.Name } });
  };

  const handleSeatMatrixClick = (item: Record<string, any>) => {
    // Keep this logic for the modal
    const sampleDataArray = Array.isArray(seatMatrixSampleData) ? seatMatrixSampleData : [seatMatrixSampleData];
    const instituteData = sampleDataArray.filter(d => d['Institute Name'] === item.Name);
    setDialogData(instituteData.length > 0 ? [instituteData[0]] : [sampleDataArray[0]]);
    setIsDialogOpen(true);
  };

  const getSortIcon = (header: string) => {
    if (sortConfig.key === header) {
      if (sortConfig.direction === 'asc') {
        return <ArrowUp size={16} className="ml-2 inline opacity-80" />;
      }
      return <ArrowDown size={16} className="ml-2 inline opacity-80" />;
    }
    return <ArrowDownUp size={16} className="ml-2 inline opacity-80" />;
  };

  const isSeatMatrixColumn = (header: string) => {
    return header === "B.Tech Seats" || header === "B.Tech Programmes";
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
              className={`${index % 2 === 0 ? 'bg-background' : 'bg-secondary'} hover:bg-secondary/70 transition-colors cursor-pointer`}
              onClick={() => handleCellClick(row)}
            >
              <td className="px-4 py-2 text-center text-sm text-foreground">
                {index + 1}
              </td>
              {headers.map((header, colIndex) => {
                const cellContent = row[header];

                if (header === 'Website' && cellContent) {
                  return (
                    <td key={colIndex} className="px-4 py-2 text-center text-sm text-foreground">
                      <a
                        href={cellContent}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Visit Website
                      </a>
                    </td>
                  );
                }

                if (isSeatMatrixColumn(header)) {
                  return (
                    <td
                      key={colIndex}
                      className="px-4 py-2 text-center text-sm text-foreground cursor-pointer hover:underline transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSeatMatrixClick(row);
                      }}
                    >
                      {cellContent}
                    </td>
                  );
                }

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

      {isDialogOpen && dialogData.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card text-foreground rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl transform transition-all">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Seat Matrix</h3>
              <button onClick={() => setIsDialogOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X size={24} />
              </button>
            </div>
            <SeatMatrixTable data={dialogData} />
          </div>
        </div>
      )}
    </div>
  );
};

export default JosaaTables;