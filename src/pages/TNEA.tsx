import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Download,
  Filter,
  GraduationCap,
  X,
  Maximize,
  Minimize,
  ArrowDown,
  ArrowUp,
  Save,
  Eraser,
  Check,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  Plus,
  Lock,
  Unlock,
  ChevronDown
} from 'lucide-react';
import TNEATable from '../components/TNEATable';
import tneaData from '../assets/constants/TNEAColleges.json';

interface TNEAProps {
  onFullScreenChange: (isFullScreen: boolean) => void;
}

// Define the types for better type safety
type FilterTab = 'visibility' | 'filters';
type CollegeCategory = 'all' | 'government' | 'autonomous' | 'university';

interface FilterValue {
  type: 'text' | 'dropdown' | 'multi-value-range';
  value: string | { min: number | ''; max: number | ''; exact: string };
  mode?: 'exact' | 'range';
}

interface FilterConfig {
  [key: string]: {
    type: 'text' | 'dropdown' | 'multi-value-range';
    options?: string[];
  };
}

interface ColumnWishlist {
  id: string;
  name: string;
  columns: string[];
  isLocked: boolean;
}

interface FilterPreset {
  id: string;
  name: string;
  filters: Record<string, FilterValue>;
  isLocked: boolean;
}

const TNEA: React.FC<TNEAProps> = ({ onFullScreenChange }) => {
  const commonHeaders = [
    "College Code",
    "Name",
    "District",
    "Region",
    "NIRF",
    "Governance",
    "Type"
  ];

  const [selectedCategory, setSelectedCategory] = useState<CollegeCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: string | null;
    direction: 'asc' | 'desc' | null;
  }>({ key: null, direction: null });
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false);
  const [activeFilterTab, setActiveFilterTab] = useState<FilterTab>('visibility');
  const [activeFilters, setActiveFilters] = useState<Record<string, FilterValue>>({});
  const [visibleColumns, setVisibleColumns] = useState<string[]>([]);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showExitMessage, setShowExitMessage] = useState(false);

  const [columnWishlists, setColumnWishlists] = useState<ColumnWishlist[]>([]);
  const [wishlistName, setWishlistName] = useState<string>('');
  const [filterPresets, setFilterPresets] = useState<FilterPreset[]>([]);
  const [filterPresetName, setFilterPresetName] = useState<string>('');
  const [isPresetDropdownOpen, setIsPresetDropdownOpen] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [activeWishlistId, setActiveWishlistId] = useState<string | null>(null);
  const [visiblePresetIds, setVisiblePresetIds] = useState<string[]>([]);
  const [visibleWishlistIds, setVisibleWishlistIds] = useState<string[]>([]);
  const [filterMessage, setFilterMessage] = useState<Record<string, string>>({});

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [itemsPerPageInput, setItemsPerPageInput] = useState('10');
  const [expandedPages, setExpandedPages] = useState<number[]>([]);
  
  // Memoized filtered data
  const governmentColleges = useMemo(() => tneaData.filter((item) => item.Type === 'Government' || item.Type === 'Central Government'), []);
  const autonomousColleges = useMemo(() => tneaData.filter((item) => item.Governance === 'Autonomous'), []);
  const universityColleges = useMemo(() => tneaData.filter((item) => item.Governance === 'University'), []);

  const categories = useMemo(() => [
    { id: 'all', label: 'All Colleges', count: tneaData.length, data: tneaData },
    { id: 'government', label: 'Government', count: governmentColleges.length, data: governmentColleges },
    { id: 'autonomous', label: 'Autonomous', count: autonomousColleges.length, data: autonomousColleges },
    { id: 'university', label: 'Universities', count: universityColleges.length, data: universityColleges },
  ], [governmentColleges, autonomousColleges, universityColleges]);

  const currentCategoryData = useMemo(() => {
    const category = categories.find(cat => cat.id === selectedCategory);
    return category ? category.data : tneaData;
  }, [selectedCategory, categories]);
  
  const filterConfig = useMemo(() => {
    const config: FilterConfig = {
      "College Code": { type: 'text' },
      "Name": { type: 'text' },
      "District": { type: 'text' },
      "Region": { type: 'text' },
      "NIRF": { type: 'multi-value-range' },
      "Governance": { type: 'text' },
      "Type": { type: 'text' }
    };
    return config;
  }, []);

  useEffect(() => {
    setVisibleColumns(commonHeaders);
  }, []);

  useEffect(() => {
    onFullScreenChange(isFullScreen);

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isFullScreen) {
        setIsFullScreen(false);
      }
    };

    if (isFullScreen) {
      document.addEventListener('keydown', handleEscape);
      setShowExitMessage(true);
      const timer = setTimeout(() => setShowExitMessage(false), 3000);
      return () => {
        clearTimeout(timer);
        document.removeEventListener('keydown', handleEscape);
      };
    } else {
      document.removeEventListener('keydown', handleEscape);
    }
  }, [isFullScreen, onFullScreenChange]);

  const handleCollegeChange = (id: CollegeCategory) => {
    setSelectedCategory(id);
    setSearchQuery('');
    setCurrentPage(1);
    setExpandedPages([]);
    
    const lockedPreset = filterPresets.find(p => p.isLocked);
    if (lockedPreset) {
        setActiveFilters(lockedPreset.filters);
        setActivePresetId(lockedPreset.id);
    } else {
        setActiveFilters({});
        setActivePresetId(null);
    }

    const lockedWishlist = columnWishlists.find(w => w.isLocked);
    if (lockedWishlist) {
        setVisibleColumns(lockedWishlist.columns);
        setActiveWishlistId(lockedWishlist.id);
    } else {
        setVisibleColumns(commonHeaders);
        setActiveWishlistId(null);
    }
  };


  const getFilteredData = useMemo(() => {
    const dataToFilter = currentCategoryData;

    const filteredBySearch = dataToFilter.filter(item => {
      if (!searchQuery) return true;
      const lowerCaseQuery = searchQuery.toLowerCase();
      return Object.values(item).some(value =>
        String(value).toLowerCase().includes(lowerCaseQuery)
      );
    });

    const filteredByDialog = filteredBySearch.filter(item => {
      if (Object.keys(activeFilters).length === 0) {
        return true;
      }

      return Object.keys(activeFilters).every(key => {
        const filter = activeFilters[key];
        const itemValue = item[key];

        if (filter.type === 'text') {
          const searchValues = (filter.value as string).toLowerCase().split(',').map(s => s.trim()).filter(s => s !== '');
          if (searchValues.length === 0) return true;
          return searchValues.some(searchValue => String(itemValue).toLowerCase().includes(searchValue));
        }

        if (filter.type === 'multi-value-range') {
          const filterValue = (filter.value || {}) as { min: number | ''; max: number | ''; exact: string };
          const numValue = parseFloat(String(itemValue));

          if (isNaN(numValue)) {
            return !(filterValue.min || filterValue.max || filterValue.exact);
          }
          
          if (filter.mode === 'exact') {
            if (!filterValue.exact || filterValue.exact.trim() === '') {
              return true;
            }
            const exactValues = filterValue.exact.split(',').map(s => parseFloat(s.trim())).filter(s => !isNaN(s));
            return exactValues.includes(numValue);
          }

          if (filter.mode === 'range') {
            let passesRange = true;
            if (filterValue.min !== '') {
              passesRange = passesRange && numValue >= (filterValue.min as number);
            }
            if (filterValue.max !== '') {
              passesRange = passesRange && numValue <= (filterValue.max as number);
            }
            if (filterValue.min === '' && filterValue.max === '') {
                return true;
            }
            return passesRange;
          }

          return true;
        }

        return true;
      });
    });

    return filteredByDialog;
  }, [searchQuery, activeFilters, currentCategoryData]);

  const sortedData = useMemo(() => {
    const currentData = [...getFilteredData];
    if (!sortConfig.key) {
      return currentData;
    }

    return currentData.sort((a, b) => {
      let aValue = a[sortConfig.key!];
      let bValue = b[sortConfig.key!];
      let direction = sortConfig.direction === 'asc' ? 1 : -1;

      if (sortConfig.key === 'NIRF') {
        aValue = (aValue === "NIL" || aValue === "N/A" || aValue === null || aValue === undefined) ? (direction === 1 ? Infinity : -Infinity) : parseFloat(aValue as string);
        bValue = (bValue === "NIL" || bValue === "N/A" || bValue === null || bValue === undefined) ? (direction === 1 ? Infinity : -Infinity) : parseFloat(bValue as string);
        return (aValue - bValue) * direction;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return aValue.localeCompare(bValue) * direction;
      }
      return String(aValue).localeCompare(String(bValue)) * direction;
    });
  }, [getFilteredData, sortConfig]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return sortedData.slice(startIndex, endIndex);
  }, [sortedData, currentPage, itemsPerPage]);

  const displayData = useMemo(() => {
    let combinedData = [...paginatedData];
    const expandedData = expandedPages.flatMap(pageNumber => {
      const startIndex = (pageNumber - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      return sortedData.slice(startIndex, endIndex);
    });
    return [...combinedData, ...expandedData];
  }, [paginatedData, expandedPages, sortedData, itemsPerPage]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const onSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    setCurrentPage(1);
    setExpandedPages([]);
  };

  const handleFilterChange = useCallback((key: string, value: any, type: string, mode?: 'exact' | 'range') => {
    setActiveFilters(prev => {
      const newFilterState = { ...prev };
      const currentFilter = prev[key] || { value: { min: '', max: '', exact: '' }, type, mode: mode || 'exact' };
      const filterValue = currentFilter.value as { min: number | ''; max: number | ''; exact: string };

      let updatedValue = filterValue;
      let updatedMode = mode || currentFilter.mode;

      if (type === 'multi-value-range') {
          if (updatedMode === 'exact') {
              updatedValue = { min: '', max: '', exact: value };
          } else if (updatedMode === 'range') {
              updatedValue = { ...filterValue, ...value, exact: '' };
          } else {
              updatedValue = value;
          }
      } else {
        updatedValue = value;
      }

      if (
        (type === 'text' && !updatedValue) ||
        (type === 'dropdown' && !updatedValue) ||
        (type === 'multi-value-range' && !((updatedValue as any).min || (updatedValue as any).max || (updatedValue as any).exact))
      ) {
        delete newFilterState[key];
      } else {
        newFilterState[key] = {
          type: type as 'text' | 'dropdown' | 'multi-value-range',
          value: updatedValue,
          mode: updatedMode,
        };
      }

      return newFilterState;
    });
    setActivePresetId(null);
    setFilterMessage({});
    setCurrentPage(1);
    setExpandedPages([]);
  }, []);

  const handleClearAllFilters = () => {
    setActiveFilters({});
    setFilterPresetName('');
    setActivePresetId(null);
    setFilterMessage({});
    setFilterPresets(filterPresets.map(p => ({ ...p, isLocked: false })));
    setCurrentPage(1);
    setExpandedPages([]);
  };

  const handleColumnToggle = (header: string) => {
    setVisibleColumns(prev => {
      const newVisible = prev.includes(header)
        ? prev.filter(col => col !== header)
        : [...prev, header];
      
      return commonHeaders.filter(h => newVisible.includes(h));
    });
    setActiveWishlistId(null);
  };
  
  const handleSelectAllColumns = () => {
    setVisibleColumns(commonHeaders);
    setActiveWishlistId(null);
  };

  const handleClearAllColumns = () => {
    setVisibleColumns([]);
    setActiveWishlistId(null);
  };

  const handleSaveWishlist = () => {
    if (wishlistName.trim() === '') {
      alert('Please enter a name for the wishlist.');
      return;
    }
    const newWishlist: ColumnWishlist = {
      id: Date.now().toString(),
      name: wishlistName,
      columns: visibleColumns,
      isLocked: false,
    };
    setColumnWishlists([...columnWishlists, newWishlist]);
    setVisibleWishlistIds(prev => [...prev, newWishlist.id]);
    setActiveWishlistId(newWishlist.id);
    setWishlistName('');
  };

  const handleLoadWishlist = (columns: string[], wishlistId: string) => {
    setVisibleColumns(columns);
    setActiveWishlistId(wishlistId);
  };
  
  const handleToggleWishlistVisibility = (id: string) => {
    setVisibleWishlistIds(prev =>
      prev.includes(id) ? prev.filter(wishlistId => wishlistId !== id) : [...prev, id]
    );
  };

  const handleDeleteWishlist = (id: string) => {
    setColumnWishlists(columnWishlists.filter(list => list.id !== id));
    setVisibleWishlistIds(prev => prev.filter(wishlistId => wishlistId !== id));
    if (activeWishlistId === id) {
      setActiveWishlistId(null);
    }
  };
  
  const handleRenameWishlist = (id: string, newName: string) => {
    setColumnWishlists(columnWishlists.map(list => list.id === id ? { ...list, name: newName } : list));
  };
  
  const handleToggleWishlistLock = (id: string) => {
    setColumnWishlists(prev =>
      prev.map(w => ({ ...w, isLocked: w.id === id ? !w.isLocked : false }))
    );
  };

  const handleSaveFilterPreset = () => {
    if (filterPresetName.trim() === '') {
      alert('Please enter a name for the filter preset.');
      return;
    }
    const newPreset: FilterPreset = {
      id: Date.now().toString(),
      name: filterPresetName,
      filters: activeFilters,
      isLocked: false,
    };
    setFilterPresets([...filterPresets, newPreset]);
    setVisiblePresetIds(prev => [...prev, newPreset.id]);
    setActivePresetId(newPreset.id);
    setFilterPresetName('');
  };

  const handleLoadFilterPreset = (filters: Record<string, FilterValue>, presetId: string) => {
    setActiveFilters(filters);
    setActivePresetId(presetId);
    setCurrentPage(1);
    setExpandedPages([]);
  };
  
  const handleTogglePresetVisibility = (id: string) => {
    setVisiblePresetIds(prev =>
      prev.includes(id) ? prev.filter(presetId => presetId !== id) : [...prev, id]
    );
  };

  const handleDeleteFilterPreset = (id: string) => {
    setFilterPresets(filterPresets.filter(preset => preset.id !== id));
    setVisiblePresetIds(prev => prev.filter(presetId => presetId !== id));
    if (activePresetId === id) {
      setActivePresetId(null);
    }
  };

  const handleRenameFilterPreset = (id: string, newName: string) => {
    setFilterPresets(filterPresets.map(preset => preset.id === id ? { ...preset, name: newName } : preset));
  };

  const handleTogglePresetLock = (id: string) => {
    setFilterPresets(prev =>
      prev.map(p => ({ ...p, isLocked: p.id === id ? !p.isLocked : false }))
    );
  };

  const handleDownload = useCallback(() => {
    const headers = visibleColumns;
    const csvContent = "data:text/csv;charset=utf-8," +
      headers.join(',') + '\n' +
      sortedData.map(row => 
        headers.map(header => `"${row[header as keyof typeof row]}"`).join(',')
      ).join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'TNEA_Colleges.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [sortedData, visibleColumns]);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    setExpandedPages([]);
  };
  
  const handleToggleExpandedPage = (pageNumber: number) => {
    setExpandedPages(prev =>
      prev.includes(pageNumber)
        ? prev.filter(p => p !== pageNumber)
        : [...prev, pageNumber].sort((a, b) => a - b)
    );
  };

  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setItemsPerPageInput(value);
    const numValue = Number(value);
    if (numValue > 0) {
      setItemsPerPage(numValue);
      setCurrentPage(1);
      setExpandedPages([]);
    }
  };

  const handleTabClick = (item: any) => {
    if (item.type === 'filter') {
      handleLoadFilterPreset(item.filters, item.id);
    } else {
      handleLoadWishlist(item.columns, item.id);
    }
  };

  const handleCloseTab = (id: string, type: 'filter' | 'column') => {
    if (type === 'filter') {
      handleTogglePresetVisibility(id);
    } else {
      handleToggleWishlistVisibility(id);
    }
  };

  const cardColors: Record<CollegeCategory, string> = {
    'all': 'bg-gradient-to-br from-indigo-500 to-purple-600',
    'government': 'bg-gradient-to-br from-cyan-500 to-blue-500',
    'autonomous': 'bg-gradient-to-br from-green-500 to-emerald-500',
    'university': 'bg-gradient-to-br from-orange-500 to-red-500',
  };

  const dialogTabStyles = (tab: FilterTab) =>
    `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
      activeFilterTab === tab
        ? 'border-primary text-primary'
        : 'border-transparent text-muted-foreground hover:text-foreground'
    }`;

  const getTableTitle = () => {
    const selectedTab = categories.find(tab => tab.id === selectedCategory);
    return `List of ${selectedTab?.label}`;
  };

  const hasActiveFilters = Object.values(activeFilters).some(filter =>
    (filter.type === 'text' && filter.value) ||
    (filter.type === 'dropdown' && filter.value) ||
    (filter.type === 'multi-value-range' && ((filter.value as any).min || (filter.value as any).max || (filter.value as any).exact))
  );
  
  const visibleFilterPresets = filterPresets.filter(p => visiblePresetIds.includes(p.id));
  const visibleColumnWishlists = columnWishlists.filter(c => visibleWishlistIds.includes(c.id));

  const paginationButtons = useMemo(() => {
    const pageNumbers = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (startPage > 1) {
      pageNumbers.push(1);
      if (startPage > 2) pageNumbers.push('...');
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) pageNumbers.push('...');
      pageNumbers.push(totalPages);
    }
    return pageNumbers;
  }, [currentPage, totalPages]);

  const lastExpandedPage = expandedPages.length > 0 ? expandedPages[expandedPages.length - 1] : currentPage;
  const nextExpandablePage = lastExpandedPage + 1;
  const isNextPageExpandable = nextExpandablePage <= totalPages;


  return (
    <div className={`min-h-screen bg-background text-foreground p-8`}>
      {showExitMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-secondary text-foreground px-4 py-2 rounded-lg shadow-lg z-[101] transition-opacity duration-300">
          Press 'Esc' to exit full screen
        </div>
      )}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">TNEA Counselling Colleges</h2>
        <p className="text-muted-foreground mb-8">
          A comprehensive list of various colleges participating in the TNEA counselling process.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCollegeChange(category.id as CollegeCategory)}
              className={`
                ${cardColors[category.id as CollegeCategory]}
                p-6 rounded-xl text-white shadow-elegant hover-lift transition-spring cursor-pointer
              `}
            >
              <div className="flex items-center justify-between mb-4">
                <GraduationCap size={32} />
                <span className="text-lg font-bold bg-white bg-opacity-20 px-3 rounded-full">{category.count}</span>
              </div>
              <h3 className="text-xl font-bold">{category.label}</h3>
              <p className="text-sm opacity-80 mt-1">
                Explore institutes in this category
              </p>
            </div>
          ))}
        </div>
        
        <div className={`sticky top-0 z-10 bg-background pt-4 ${isFullScreen ? 'bg-background/90 backdrop-blur' : ''}`}>
          <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4 px-1">
            <div>
              <h2 className="text-2xl font-semibold mb-1">{getTableTitle()}</h2> 
              <p className="text-muted-foreground">
                Find specific institutes or programs
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <input
                type="text"
                placeholder="Search institutes..."
                className="flex-1 min-w-[200px] px-4 py-2 bg-secondary rounded-lg border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-smooth"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                className="bg-secondary text-foreground p-2 rounded-lg shadow-sm hover:bg-secondary/80 transition-smooth flex items-center gap-2 relative"
                onClick={() => setIsFilterDialogOpen(true)}
              >
                <Filter size={16} />
                Filters
                {hasActiveFilters && (
                  <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                )}
              </button>
              <button
                className="bg-secondary text-foreground p-2 rounded-lg shadow-sm hover:bg-secondary/80 transition-smooth flex items-center gap-2"
                onClick={handleDownload}
              >
                <Download size={16} />
                CSV
              </button>
              <button
                className="bg-secondary text-foreground p-2 rounded-lg shadow-sm hover:bg-secondary/80 transition-smooth flex items-center gap-2"
                onClick={() => setIsFullScreen(!isFullScreen)}
              >
                {isFullScreen ? <Minimize size={16} /> : <Maximize size={16} />}
              </button>
            </div>
          </div>
          <div className="flex w-full items-center px-4 py-3 pb-2 border bg-secondary relative mt-8 justify-center rounded-t-sm">
            <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                  Columns :
                </span>
                <div className="flex items-center gap-1.5">
                  {visibleColumnWishlists.map((wishlist) => {
                    const isActive = activeWishlistId === wishlist.id;
                    const isLocked = wishlist.isLocked;
                    return (
                      <div
                        key={wishlist.id}
                        className={`group flex items-center px-2 py-1 text-xs font-medium border border-border transition-colors cursor-pointer
                          ${isActive
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-card text-secondary-foreground hover:text-foreground hover:bg-secondary'
                          }`}
                        onClick={() => handleTabClick({ ...wishlist, type: 'column' })}
                      >
                        <span className="truncate">{wishlist.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleWishlistLock(wishlist.id);
                          }}
                          className="ml-2 transition-all text-current"
                          title={isLocked ? "Unlock columns" : "Lock columns"}
                        >
                          {isLocked ?<Lock size={10} strokeWidth={3} />: <Unlock size={12} />}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCloseTab(wishlist.id, 'column');
                          }}
                          className="ml-2 transition-opacity opacity-95 group-hover:opacity-100 text-current"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    );
                  })}
                  <button
                    onClick={() => { setIsFilterDialogOpen(true); setActiveFilterTab('visibility'); }}
                    className="flex items-center justify-center px-3 py-2 text-xs font-medium border border-border bg-card text-secondary-foreground hover:bg-secondary transition-colors"
                  >
                    <Plus className="h-3 w-4" />
                  </button>
                </div>
              </div>

              <div className="w-px h-6 bg-muted-foreground absolute left-1/2 -translate-x-1/2"></div>

              <div className="absolute left-1/2 ml-6 flex items-center gap-3">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                  Filterations :
                </span>
                <div className="flex items-center gap-1.5">
                  {visibleFilterPresets.map((preset) => {
                    const isActive = activePresetId === preset.id;
                    const isLocked = preset.isLocked;
                    return (
                      <div
                        key={preset.id}
                        className={`group flex items-center px-2 py-1 text-xs font-medium border border-border transition-colors cursor-pointer
                          ${isActive
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-card text-secondary-foreground hover:text-foreground hover:bg-secondary'
                          }`}
                        onClick={() => handleTabClick({ ...preset, type: 'filter' })}
                      >
                        <span className="truncate">{preset.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTogglePresetLock(preset.id);
                          }}
                          className="ml-2 transition-all text-current"
                          title={isLocked ? "Unlock filters" : "Lock filters"}
                        >
                          {isLocked ?<Lock size={10} strokeWidth={3} />: <Unlock size={12} />}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCloseTab(preset.id, 'filter');
                          }}
                          className="ml-2 transition-opacity opacity-95 group-hover:opacity-100 text-current"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    );
                  })}
                  <button
                    onClick={() => { setIsFilterDialogOpen(true); setActiveFilterTab('filters'); }}
                    className="flex items-center justify-center px-3 py-2 text-xs font-medium border border-border bg-card text-secondary-foreground hover:bg-secondary transition-colors"
                  >
                    <Plus className="h-3 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 ml-auto">
              </div>
            </div>
        </div>

        <div className={`
          bg-card rounded-b-lg p-2 border border-border rounded-b-2xl shadow-elegant transition-smooth
          ${isFullScreen ? 'fixed inset-0 z-[100] bg-card overflow-y-auto mt-0' : ''}
        `}>
          {sortedData.length > 0 ? (
            <>
              <div className="mt-2">
                <TNEATable
                  data={displayData}
                  headers={visibleColumns}
                  onSort={onSort}
                  sortConfig={sortConfig}
                />
              </div>

             <div className="grid grid-cols-3 items-center w-full mt-4 px-2 gap-2 mt-10">
                <div className="flex items-center gap-2">
                  <span>Rows per page:</span>
                  <input
                    type="number"
                    value={itemsPerPageInput}
                    onChange={handleItemsPerPageChange}
                    min="1"
                    className="w-20 px-2 py-1 bg-secondary rounded-md text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div className="flex justify-center text-sm">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="px-2 py-1 rounded-md bg-secondary disabled:opacity-50 hover:bg-secondary/80"
                    >
                      Previous
                    </button>
                    {paginationButtons.map((page, index) => (
                      <button
                        key={index}
                        onClick={() => typeof page === 'number' && handlePageChange(page)}
                        disabled={page === '...'}
                        className={`px-2 py-1 rounded-md ${
                          currentPage === page
                            ? 'bg-primary text-white'
                            : 'bg-secondary hover:bg-secondary/80'
                        } ${page === '...' ? 'cursor-default' : ''}`}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="px-2 py-1 rounded-md bg-secondary disabled:opacity-50 hover:bg-secondary/80"
                    >
                      Next
                    </button>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  {expandedPages.length > 0 && (
                    <button
                      onClick={() =>
                        handleToggleExpandedPage(expandedPages[expandedPages.length - 1])
                      }
                      className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-smooth flex items-center gap-2 text-sm"
                    >
                      Collapse Page {expandedPages[expandedPages.length - 1]}
                      <ArrowUp size={16} />
                    </button>
                  )}

                  {isNextPageExpandable && (
                    <button
                      onClick={() => handleToggleExpandedPage(nextExpandablePage)}
                      className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-smooth flex items-center gap-2 text-sm"
                    >
                      Expand to Page {nextExpandablePage}
                      <ArrowDown size={16} />
                    </button>
                  )}
                </div>
              </div>

            </>
          ) : (
            <p className="text-center text-muted-foreground p-8">No matching institutes found.</p>
          )}
        </div>
      </div>

      {isFilterDialogOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card text-foreground rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl transform transition-all">
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1 flex justify-start space-x-2 ml-4">
                <button
                  className={dialogTabStyles('visibility')}
                  onClick={() => setActiveFilterTab('visibility')}
                >
                  Manage Columns
                </button>
                <button
                  className={dialogTabStyles('filters')}
                  onClick={() => setActiveFilterTab('filters')}
                >
                  Advanced Filtering
                </button>
              </div>
              <button onClick={() => setIsFilterDialogOpen(false)} className="p-2 rounded-full text-muted-foreground hover:bg-secondary/50 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6">
              {activeFilterTab === 'visibility' && (
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-3/5 space-y-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-lg font-medium">Choose Columns</h4>
                      <div className="flex gap-2">
                        <button
                          onClick={handleSelectAllColumns}
                          className="flex items-center gap-1 px-3 py-1 text-sm bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                        >
                          <Check size={16} /> Select All
                        </button>
                        <button
                          onClick={handleClearAllColumns}
                          className="flex items-center gap-1 px-3 py-1 text-sm bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                        >
                          <Eraser size={16} /> Clear All
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 p-4 border border-border rounded-md bg-secondary/30">
                      {commonHeaders.map(header => (
                        <div 
                          key={header} 
                          onClick={() => handleColumnToggle(header)}
                          className={`relative p-4 rounded-lg cursor-pointer transition-all border
                            ${visibleColumns.includes(header) 
                              ? 'bg-card border-primary shadow-lg scale-[1.03]' 
                              : 'bg-card hover:bg-secondary/50 border-border'}`}
                        >
                          <span className="font-medium text-sm text-foreground">{header}</span>
                          {visibleColumns.includes(header) && (
                            <span className="absolute top-2 right-2 h-6 w-6 rounded-full bg-green-500 flex items-center justify-center text-white">
                              <Check size={16} />
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <input 
                        type="text"
                        value={wishlistName}
                        onChange={(e) => setWishlistName(e.target.value)}
                        placeholder="Save Your Preference As..."
                        className="flex-1 px-3 py-2 bg-secondary rounded-md border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                      />
                      <button
                        onClick={handleSaveWishlist}
                        className="flex items-center gap-2 bg-primary text-white text-sm px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                      >
                        <Save size={16} /> Save
                      </button>
                    </div>
                  </div>

                  <div className="hidden md:block w-px bg-border my-2"></div>

                  <div className="md:w-2/5 space-y-4">
                    <h4 className="text-lg font-medium mb-2">Saved Preferences</h4>
                    <div className="flex flex-col gap-2">
                      {columnWishlists.length > 0 ? (
                        columnWishlists.map(list => (
                          <div key={list.id} className="bg-secondary rounded-md p-3 border border-border flex items-center gap-2">
                            <div className="flex-1 flex flex-col">
                              <span className="block text-sm font-medium">{list.name}</span>
                              <span className="text-xs text-muted-foreground">{list.columns.length} columns</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleLoadWishlist(list.columns, list.id)}
                                className="p-2 rounded-md hover:bg-background transition-colors"
                                title="Load Wishlist"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-square-arrow-down"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/></svg>
                              </button>
                              <button
                                onClick={() => {
                                  const newName = prompt('Enter a new name:', list.name);
                                  if (newName) handleRenameWishlist(list.id, newName);
                                }}
                                className="p-2 rounded-md hover:bg-background transition-colors"
                                title="Rename"
                              >
                                <Edit2 size={18} />
                              </button>
                              <button
                                onClick={() => handleToggleWishlistLock(list.id)}
                                className="p-2 rounded-md hover:bg-background transition-colors text-muted-foreground"
                                title={list.isLocked ? "Unlock" : "Lock"}
                              >
                                {list.isLocked ? <Lock size={18} /> : <Unlock size={18} />}
                              </button>
                              <button
                                onClick={() => handleDeleteWishlist(list.id)}
                                className="p-2 rounded-md text-destructive hover:bg-background transition-colors"
                                title="Delete"
                              >
                                <Trash2 size={18} />
                              </button>
                              <button
                                onClick={() => handleToggleWishlistVisibility(list.id)}
                                className="p-2 rounded-md hover:bg-background transition-colors"
                                title={visibleWishlistIds.includes(list.id) ? "Hide from tabs" : "Show in tabs"}
                              >
                                {visibleWishlistIds.includes(list.id) ? <Eye size={18} /> : <EyeOff size={18} />}
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-center text-muted-foreground p-4 bg-secondary rounded-md">No wishlists saved.</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
{activeFilterTab === 'filters' && (
  <div className="space-y-10 ">
    <div className="flex justify-between items-center">
      <h4 className="text-lg font-medium px-4">Customize Results</h4>
      <div className="flex items-center gap-2">
        <button
          onClick={handleClearAllFilters}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-secondary text-muted-foreground rounded-full hover:bg-secondary/80 transition-colors shadow-sm"
        >
          <Eraser size={16} /> Clear All
        </button>
        <div className="relative">
          <button
            className="flex items-center gap-2 px-4 py-2 text-sm bg-secondary text-muted-foreground rounded-full hover:bg-secondary/80 transition-colors shadow-sm"
            onClick={() => setIsPresetDropdownOpen(!isPresetDropdownOpen)}
          >
            View Preferences <ChevronDown size={16} />
          </button>
          {isPresetDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-lg z-10">
              <div className="flex flex-col p-2">
                {filterPresets.length > 0 ? (
                  filterPresets.map(preset => (
                    <div key={preset.id} className="flex items-center gap-2 p-2 rounded-md hover:bg-secondary cursor-pointer">
                      <span
                        className="flex-1 text-sm"
                        onClick={() => { handleLoadFilterPreset(preset.filters, preset.id); setIsPresetDropdownOpen(false); }}
                      >
                        {preset.name}
                      </span>
                      <button
                        onClick={() => {
                          const newName = prompt('Enter a new name:', preset.name);
                          if (newName) handleRenameFilterPreset(preset.id, newName);
                        }}
                        className="p-1 rounded-md text-muted-foreground hover:bg-background transition-colors"
                        title="Rename"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleTogglePresetLock(preset.id)}
                        className="p-1 rounded-md text-muted-foreground hover:bg-background transition-colors"
                        title={preset.isLocked ? "Unlock" : "Lock"}
                      >
                        {preset.isLocked ? <Lock size={16} /> : <Unlock size={16} />}
                      </button>
                      <button
                        onClick={() => handleDeleteFilterPreset(preset.id)}
                        className="p-1 rounded-md text-destructive hover:bg-background transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button
                        onClick={() => handleTogglePresetVisibility(preset.id)}
                        className="p-1 rounded-md hover:bg-background transition-colors"
                        title={visiblePresetIds.includes(preset.id) ? "Hide from tabs" : "Show in tabs"}
                      >
                        {visiblePresetIds.includes(preset.id) ? <Eye size={16} /> : <EyeOff size={16} />}
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="p-2 text-center text-muted-foreground text-sm">No presets saved.</div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 border border-border p-4 shadow-sm rounded-lg sm:grid-cols-2 md:grid-cols-4 gap-4">
      {/* NIRF Filter (now with adjusted spacing) */}
      <div className="col-span-1 row-span-2 space-y-1">
        <label className="block text-sm font-medium text-foreground ml-2">NIRF</label>
        {filterConfig['NIRF'] && (() => {
          const header = 'NIRF';
          const config = filterConfig[header];
          const filter = activeFilters[header] || { type: config.type, value: { min: '', max: '', exact: '' } };
          const filterValue = filter.value as { min: number | ''; max: number | ''; exact: string };
          const currentMode = filter.mode || 'exact';

          const handleModeSwitch = (mode: 'exact' | 'range') => {
            if (currentMode === mode) return;
            if (mode === 'exact' && (filterValue.min !== '' || filterValue.max !== '')) {
              setFilterMessage(prev => ({ ...prev, [header]: "Please clear Range inputs first before switching." }));
              return;
            }
            if (mode === 'range' && filterValue.exact) {
              setFilterMessage(prev => ({ ...prev, [header]: "Please clear Exact values first before switching." }));
              return;
            }
            setFilterMessage(prev => ({ ...prev, [header]: "" }));
            setActiveFilters(prev => ({
              ...prev,
              [header]: {
                ...prev[header],
                value: mode === 'exact' ? { min: '', max: '', exact: filterValue.exact } : { min: filterValue.min, max: filterValue.max, exact: '' },
                mode: mode,
              } as FilterValue
            }));
          };

          const handleRangeChange = (field: 'min' | 'max', value: string) => {
            const numValue = value === '' ? '' : Number(value);
            handleFilterChange(header, { ...filterValue, [field]: numValue }, 'multi-value-range', 'range');
          };

          const handleExactChange = (value: string) => {
            handleFilterChange(header, value, 'multi-value-range', 'exact');
          };

          return (
            <div key={`filter-${header}`} className="space-y-2 p-3.5 border border-border rounded-lg bg-secondary/50">
              <div className="flex gap-1 bg-background p-1 rounded-md mb-4">
                <button
                  onClick={() => handleModeSwitch('exact')}
                  className={`flex-1 text-xs font-medium px-2 py-1.5 rounded-md transition-all ${currentMode === 'exact' ? 'bg-primary text-white' : 'text-muted-foreground bg-secondary'}`}
                >
                  Exact
                </button>
                <button
                  onClick={() => handleModeSwitch('range')}
                  className={`flex-1 text-xs font-medium px-2 py-1.5 rounded-md transition-all ${currentMode === 'range' ? 'bg-primary text-white' : 'text-muted-foreground bg-secondary'}`}
                >
                  Range
                </button>
              </div>
              <div className="mt-2">
                {currentMode === 'exact' ? (
                  <input
                    type="text"
                    placeholder="e.g., 200, 300"
                    value={filterValue.exact || ''}
                    onChange={(e) => handleExactChange(e.target.value)}
                    className="w-full px-3 py-2 bg-background rounded-md border border-border text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  />
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filterValue.min || ''}
                      onChange={(e) => handleRangeChange('min', e.target.value)}
                      className="w-1/2 px-3 py-2 bg-background rounded-md border border-border text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filterValue.max || ''}
                      onChange={(e) => handleRangeChange('max', e.target.value)}
                      className="w-1/2 px-3 py-2 bg-background rounded-md border border-border text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                )}
              </div>
              {filterMessage[header] && (
                <p className="text-destructive text-xs mt-1">{filterMessage[header]}</p>
              )}
            </div>
          );
        })()}
      </div>

      {/* RENDER THE REST OF THE FILTERS */}
      {Object.keys(filterConfig).filter(header => header !== 'NIRF').map(header => {
        const config = filterConfig[header];
        const filter = activeFilters[header] || { type: config.type, value: config.type === 'multi-value-range' ? { min: '', max: '', exact: '' } : '' };

        const handleTextChange = (value: string) => {
          handleFilterChange(header, value, 'text');
        };

        if (config.type === 'text') {
          return (
            <div key={`filter-${header}`} className="space-y-1">
              <label htmlFor={`filter-input-${header}`} className="block text-sm font-medium text-foreground">{header}</label>
              <input
                id={`filter-input-${header}`}
                type="text"
                placeholder={`e.g., value1, value2`}
                value={(filter.value as string) || ''}
                onChange={(e) => handleTextChange(e.target.value)}
                className="w-full px-3 py-2 bg-secondary rounded-md border border-border text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition-all"
              />
            </div>
          );
        }

        if (config.type === 'multi-value-range') {
          const filterValue = filter.value as { min: number | ''; max: number | ''; exact: string };
          const currentMode = filter.mode || 'exact';

          const handleModeSwitch = (mode: 'exact' | 'range') => {
            if (currentMode === mode) return;
            if (mode === 'exact' && (filterValue.min !== '' || filterValue.max !== '')) {
              setFilterMessage(prev => ({ ...prev, [header]: "Please clear Range inputs first before switching." }));
              return;
            }
            if (mode === 'range' && filterValue.exact) {
              setFilterMessage(prev => ({ ...prev, [header]: "Please clear Exact values first before switching." }));
              return;
            }
            setFilterMessage(prev => ({ ...prev, [header]: "" }));
            setActiveFilters(prev => ({
              ...prev,
              [header]: {
                ...prev[header],
                value: mode === 'exact' ? { min: '', max: '', exact: filterValue.exact } : { min: filterValue.min, max: filterValue.max, exact: '' },
                mode: mode,
              } as FilterValue
            }));
          };

          const handleRangeChange = (field: 'min' | 'max', value: string) => {
            const numValue = value === '' ? '' : Number(value);
            handleFilterChange(header, { ...filterValue, [field]: numValue }, 'multi-value-range', 'range');
          };

          const handleExactChange = (value: string) => {
            handleFilterChange(header, value, 'multi-value-range', 'exact');
          };

          return (
            <div key={`filter-${header}`} className="space-y-2 col-span-1 p-3 border border-border rounded-lg bg-secondary/50">
              <label className="block text-sm font-medium text-foreground">{header}</label>
              <div className="flex gap-1 bg-background p-1 rounded-md">
                <button
                  onClick={() => handleModeSwitch('exact')}
                  className={`flex-1 text-xs font-medium px-2 py-1 rounded-md transition-all ${currentMode === 'exact' ? 'bg-primary text-white' : 'text-muted-foreground hover:bg-secondary'}`}
                >
                  Exact
                </button>
                <button
                  onClick={() => handleModeSwitch('range')}
                  className={`flex-1 text-xs font-medium px-2 py-1 rounded-md transition-all ${currentMode === 'range' ? 'bg-primary text-white' : 'text-muted-foreground hover:bg-secondary'}`}
                >
                  Range
                </button>
              </div>
              <div className="mt-2">
                {currentMode === 'exact' ? (
                  <input
                    type="text"
                    placeholder="e.g., 200, 300"
                    value={filterValue.exact || ''}
                    onChange={(e) => handleExactChange(e.target.value)}
                    className="w-full px-3 py-2 bg-background rounded-md border border-border text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  />
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filterValue.min || ''}
                      onChange={(e) => handleRangeChange('min', e.target.value)}
                      className="w-1/2 px-3 py-2 bg-background rounded-md border border-border text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filterValue.max || ''}
                      onChange={(e) => handleRangeChange('max', e.target.value)}
                      className="w-1/2 px-3 py-2 bg-background rounded-md border border-border text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                )}
              </div>
              {filterMessage[header] && (
                <p className="text-destructive text-xs mt-1">{filterMessage[header]}</p>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>

    <div className="w-full flex justify-center mt-6">
      <div className="flex items-center gap-2 max-w-sm w-full">
        <input
          type="text"
          value={filterPresetName}
          onChange={(e) => setFilterPresetName(e.target.value)}
          placeholder="Save Your Preference As..."
          className="flex-1 px-3 py-2 bg-secondary rounded-md border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-all"
        />
        <button
          onClick={handleSaveFilterPreset}
          className="flex items-center gap-2 bg-primary text-primary-foreground text-sm px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Save size={16} /> Save
        </button>
      </div>
    </div>
  </div>
)}
            </div>
            
            <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
              <button
                onClick={() => {
                  handleClearAllFilters();
                }}
                className="bg-secondary text-muted-foreground px-4 py-2 rounded-lg border border-border hover:bg-background transition-colors"
              >
                Clear Filters
              </button>
              <button
                onClick={() => setIsFilterDialogOpen(false)}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TNEA;