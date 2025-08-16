import React, { useState, useMemo } from "react";
import { Filter, SlidersHorizontal, ArrowUp, ArrowDown } from "lucide-react";

interface JoSAAItem {
  [key: string]: string | number | null;
  "Institute Name": string;
  "Program Name": string;
}

interface SeatMatrixSectionProps {
  seatMatrixData: JoSAAItem[];
}

export const SeatMatrixSection: React.FC<SeatMatrixSectionProps> = ({ seatMatrixData }) => {
  const [search, setSearch] = useState<string>("");
  const [selectedBranch, setSelectedBranch] = useState<string>("All Branches");
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(
    null
  );

  // Memoize the cleaned data to prevent re-calculation on every render
  const cleanData = useMemo(() => {
    const seenPrograms = new Set<string>();

    return seatMatrixData
      .filter((row) => {
        const institute = row["Institute Name"]?.toString().trim();
        const program = row["Program Name"]?.toString().trim();

        // Helper function to identify invalid values
        const isInvalid = (val: string | undefined): boolean =>
          !val ||
          val === "0" ||
          /^[0-9]+$/.test(val) ||
          val.includes("Program-Total") ||
          val.includes("Seat Capacity") ||
          val.includes("Female Supernumerary") ||
          val === "Female-only (including Supernumerary)";

        // Filter out unwanted rows
        if (isInvalid(institute) || isInvalid(program)) {
          return false;
        }

        // Filter out duplicate program names for a cleaner list
        if (seenPrograms.has(program as string)) {
          return false;
        }
        seenPrograms.add(program as string);

        return true;
      })
      .map((row) => {
        // Replace empty strings or nulls with 0 for numerical columns
        const newRow: JoSAAItem = { ...row };
        Object.keys(newRow).forEach((key) => {
          if (newRow[key] === "" || newRow[key] === null) {
            newRow[key] = 0;
          }
        });
        return newRow;
      });
  }, [seatMatrixData]);

  // Memoize the list of unique branches for the dropdown filter
  const branches = useMemo(() => {
    const branchNames = [...new Set(cleanData.map((item) => item["Program Name"]))].filter(Boolean) as string[];
    return ["All Branches", ...branchNames];
  }, [cleanData]);

  // Memoize the filtered and sorted data for the table
  const filteredData = useMemo(() => {
    let data = [...cleanData];

    // Filter by selected branch
    if (selectedBranch !== "All Branches") {
      data = data.filter((row) => row["Program Name"] === selectedBranch);
    }

    // Filter by search query
    if (search.trim() !== "") {
      data = data.filter((row) =>
        Object.values(row).some((value) =>
          value?.toString().toLowerCase().includes(search.toLowerCase())
        )
      );
    }

    // Sort the data based on the sortConfig
    if (sortConfig) {
      data.sort((a, b) => {
        const valA = a[sortConfig.key]?.toString() || "";
        const valB = b[sortConfig.key]?.toString() || "";

        // Check if values are numeric
        const isNumeric = !isNaN(Number(valA)) && !isNaN(Number(valB));
        
        if (isNumeric) {
            return sortConfig.direction === "asc"
                ? Number(valA) - Number(valB)
                : Number(valB) - Number(valA);
        } else {
             return sortConfig.direction === "asc"
                ? valA.localeCompare(valB)
                : valB.localeCompare(valA);
        }
      });
    }

    return data;
  }, [cleanData, selectedBranch, search, sortConfig]);

  // Handle sort request from a table header
  const requestSort = (key: string) => {
    setSortConfig((prev) => {
      // If a new key is selected, sort ascending
      if (!prev || prev.key !== key) {
        return { key, direction: "asc" };
      }
      // If the same key is selected, toggle direction
      if (prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      // If the same key is selected again, remove sorting
      return null;
    });
  };

  const getSortIcon = (key: string) => {
    if (!sortConfig || sortConfig.key !== key) {
      return null;
    }
    return sortConfig.direction === "asc" ? <ArrowUp size={14} className="ml-1" /> : <ArrowDown size={14} className="ml-1" />;
  };

  // Prepare the ordered and filtered headers
  const allHeaders = Object.keys(cleanData[0] || {});
  const filteredHeaders = allHeaders.filter(
    (key) => !key.toLowerCase().includes("female") && !key.toLowerCase().includes("supernumerary")
  );
  const orderedHeaders = ["Institute Name", "Program Name", ...filteredHeaders.filter(key => key !== "Institute Name" && key !== "Program Name")];


  return (
    <section id="seat-matrix" className="animate-fade-in p-6 bg-background rounded-xl shadow-lg border border-border">
      <h2 className="text-3xl font-bold text-foreground mb-6">
        JoSAA Seat Matrix
      </h2>

      {/* Search & Filter */}
      <div className="flex flex-wrap gap-4 mb-6 items-center">
        {/* Branch Filter Dropdown */}
        <div className="flex items-center px-4 py-2 rounded-lg shadow-sm border border-border bg-card">
          <Filter size={18} className="mr-3 text-muted-foreground" />
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="bg-transparent outline-none text-foreground w-full"
          >
            {branches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search..."
          className="px-4 py-2 rounded-lg shadow-sm border border-border bg-card text-foreground flex-1 min-w-[200px]"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-md border border-border">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-secondary">
            <tr>
              {orderedHeaders.map((key) => (
                <th
                  key={key}
                  className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer select-none"
                  onClick={() => requestSort(key)}
                >
                  <div className="flex items-center">
                    {key}
                    {getSortIcon(key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border text-foreground">
            {filteredData.map((row, idx) => (
              <tr key={idx} className="hover:bg-accent/10 transition-colors">
                {orderedHeaders.map((key) => (
                  <td key={key} className="px-6 py-4 whitespace-nowrap text-sm">
                    {row[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <div className="p-8 text-center text-muted-foreground italic bg-card">
            No matching data found.
          </div>
        )}
      </div>
    </section>
  );
};
