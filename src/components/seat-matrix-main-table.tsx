import React from 'react';

// Define the type for a single JoSAA item
interface JoSAAItem {
  program: string;
  category: string;
  openingRank: number;
  closingRank: number;
  round: number;
  [key: string]: any; // Allows for dynamic properties
}

interface SeatMatrixMainTableProps {
  data: JoSAAItem[];
}

export const SeatMatrixMainTable: React.FC<SeatMatrixMainTableProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        No data available to display.
      </div>
    );
  }

  // Headers for the first row of the table
  const mainHeaders = ["Program", "Category", "Opening Rank", "Closing Rank", "Round"];
  
  return (
    <div className="overflow-x-auto rounded-lg border border-border shadow-elegant transition-smooth bg-card">
      <table className="min-w-full table-auto border-separate border-spacing-0">
        <thead className="bg-secondary">
          <tr className="bg-secondary">
            {mainHeaders.map((header, index) => (
              <th
                key={index}
                className={`px-4 py-3 text-center text-sm font-semibold text-foreground/80
                  ${index === 0 ? 'rounded-tl-lg' : ''} ${index === mainHeaders.length - 1 ? 'rounded-tr-lg' : ''}`}
              >
                <div className="flex items-center justify-center">
                  {header}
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
                {row.program}
              </td>
              <td className="px-4 py-2 text-center text-sm text-foreground">
                {row.category}
              </td>
              <td className="px-4 py-2 text-center text-sm text-foreground">
                {row.openingRank}
              </td>
              <td className="px-4 py-2 text-center text-sm text-foreground">
                {row.closingRank}
              </td>
              <td className="px-4 py-2 text-center text-sm text-foreground">
                {row.round}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SeatMatrixMainTable;