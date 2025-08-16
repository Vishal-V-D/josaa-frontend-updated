import React from 'react';

interface JoSAAItem {
  [key: string]: any;
}

interface SeatMatrixTableProps {
  data: JoSAAItem[];
}

export const SeatMatrixTable: React.FC<SeatMatrixTableProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="text-muted-foreground text-center">No seat matrix data available.</p>;
  }

  // Assuming data contains an array of program objects
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-border border-collapse">
        <thead className="bg-secondary">
          <tr>
            <th rowSpan={2} scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              Institute Name
            </th>
            <th rowSpan={2} scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              Program Name
            </th>
            <th rowSpan={2} scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              State/All India Seats
            </th>
            <th rowSpan={2} scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              Seat Pool
            </th>
            <th colSpan={10} className="px-3 py-2 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              Seat Distribution
            </th>
            <th colSpan={3} className="px-3 py-2 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Program Total
            </th>
          </tr>
          <tr>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              OPEN
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              OPEN-PwD
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              GEN-EWS
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              GEN-EWS-PwD
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              SC
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              SC-PwD
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              ST
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              ST-PwD
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              OBC-NCL
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              OBC-NCL-PwD
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              Total (incl. Female Supernumerary)
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r border-border">
              Seat Capacity
            </th>
            <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Female Supernumerary
            </th>
          </tr>
        </thead>
        <tbody className="bg-card divide-y divide-border">
          {data.map((item, programIndex) => (
            item["Seat Pool"].map((poolItem: any, poolIndex: number) => (
              <tr key={`${programIndex}-${poolIndex}`}>
                {poolIndex === 0 && (
                  <>
                    <td rowSpan={item["Seat Pool"].length} className="px-3 py-2 text-sm text-foreground align-top border-r border-border">
                      {item["Institute Name"]}
                    </td>
                    <td rowSpan={item["Seat Pool"].length} className="px-3 py-2 text-sm text-foreground align-top border-r border-border">
                      {item["Program Name"]}
                    </td>
                    <td rowSpan={item["Seat Pool"].length} className="px-3 py-2 text-sm text-foreground align-top border-r border-border">
                      {item["Seat Type"]}
                    </td>
                  </>
                )}
                <td className="px-3 py-2 text-sm text-foreground border-r border-border">
                  {poolItem.Type}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem.OPEN}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem["OPEN-PwD"]}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem["GEN-EWS"]}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem["GEN-EWS-PwD"]}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem.SC}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem["SC-PwD"]}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem.ST}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem["ST-PwD"]}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem["OBC-NCL"]}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem["OBC-NCL-PwD"]}
                </td>
                <td className="px-3 py-2 text-sm text-foreground text-center border-r border-border">
                  {poolItem["Total (includes Female Supernumerary)"] || poolItem.Total}
                </td>
                {poolIndex === 0 && (
                  <>
                    <td rowSpan={item["Seat Pool"].length} className="px-3 py-2 text-sm text-foreground align-top text-center border-r border-border">
                      {item["Program-Total"]["Seat Capacity"]}
                    </td>
                    <td rowSpan={item["Seat Pool"].length} className="px-3 py-2 text-sm text-foreground align-top text-center">
                      {item["Program-Total"]["Female Supernumerary"]}
                    </td>
                  </>
                )}
              </tr>
            ))
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SeatMatrixTable;