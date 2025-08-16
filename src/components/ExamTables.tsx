// src/components/ExamTables.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { ChevronDown, ChevronUp } from 'lucide-react';

interface TableProps {
  data: Record<string, any>[];
  headers: string[];
  onSort: (key: string) => void;
  sortConfig: { key: string | null; direction: 'asc' | 'desc' | null };
}

const ExamTables: React.FC<TableProps> = ({ data, headers, onSort, sortConfig }) => {
  const navigate = useNavigate(); // Initialize the navigate hook

  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        No data available to display.
      </div>
    );
  }

  const handleRowClick = () => {
    // Navigate to the '/exam' page
    navigate('/exam');
  };

  const getCellData = (row: Record<string, any>, header: string) => {
    switch (header) {
      case 'S.No.':
        return data.indexOf(row) + 1;
      case 'Exam Code':
        return row['Exam Code'];
      case 'Name':
        return row['Name'];
      case 'Exam Type':
        return row['Exam Type'];
      case 'Organizing Body':
        return row['Organizing Body'];
      case 'State/Region':
        return row['State/Region'];
      case 'Eligibility':
        return row['Eligibility'];
      case 'Application Period':
        return row['Application Period'];
      case 'Exam Dates':
        return row['Exam Dates'];
      case 'Mode of Exam':
        return row['Mode of Exam'];
      case 'Fee':
        return row['Fee'];
      case 'Category':
        return row['Category'];
      case 'Official Website':
        return (
          <a
            href={`https://${row['Official Website']}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
            onClick={(e) => e.stopPropagation()} // Prevent row click from firing when clicking the link
          >
            {row['Official Website']}
          </a>
        );
      default:
        return 'N/A';
    }
  };

  return (
    <div className="overflow-x-auto rounded-lg shadow-elegant transition-smooth bg-card">
      <table className="min-w-full table-auto border-separate border-spacing-0">
        <thead>
          <tr className="bg-secondary/50">
            {headers.map((header, index) => (
              <th
                key={index}
                onClick={() => onSort(header)}
                className={`
                  px-4 py-3 text-left text-sm font-semibold text-foreground/80 cursor-pointer select-none
                  ${index === 0 ? 'rounded-tl-lg' : ''}
                  ${index === headers.length - 1 ? 'rounded-tr-lg' : ''}
                  ${sortConfig.key === header ? 'text-primary' : ''}
                  hover:bg-secondary/70
                `}
              >
                <div className="flex items-center gap-2">
                  <span>{header}</span>
                  {sortConfig.key === header && (
                    <span className="flex items-center">
                      {sortConfig.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              onClick={handleRowClick} // Add the onClick handler here
              className={`${
                index % 2 === 0 ? 'bg-background' : 'bg-secondary'
              } hover:bg-secondary/70 transition-colors cursor-pointer`} // Added cursor-pointer
            >
              {headers.map((header, colIndex) => (
                <td key={colIndex} className="px-4 py-2 text-sm text-foreground">
                  {getCellData(row, header)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExamTables;