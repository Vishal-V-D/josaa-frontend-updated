// src/components/InstituteDetailsPage.tsx
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import {
  Card, CardContent, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Download, Building, Info, BookOpen, ListOrdered, Link2,
  GraduationCap, Award, Beaker, Users, MapPin, Maximize, X
} from "lucide-react";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.09,
      duration: 0.5,
    },
  },
  exit: { opacity: 0, y: -15, transition: { duration: 0.3 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38 }
  }
};

interface Option {
  value: string;
  name: string;
}

interface InstituteDetails {
  name: string;
  founded_year: string;
  overview: string;
  achievements: string[];
  centers_of_excellence: string[];
  facilities: string[];
  departments: string[];
  research_labs: string[];
  industry_collaborations: string[];
  backlinks: string[];
  source_url?: string;
}

interface InstituteDetailsPageProps {
  loading: boolean;
  error: string | null;
  instituteDetails: InstituteDetails | null;
  selectedInstituteName: string;
  branches: Option[];
  seatMatrix: string[][];
  displayingSeatMatrixForBranchName: string;
  onViewCourseDetails: (branchValue: string, branchName: string) => void;
  onViewSeatMatrixForSpecificBranch: (branchValue: string, branchName: string) => void;
  onDownloadCsv: () => void;
}

// Modern Section Header with uniform colors
const SectionHeader: React.FC<{ icon: React.ReactNode; title: string; subtitle?: string }> = ({
  icon, title, subtitle
}) => (
  <div className="flex items-center mb-8">
    <div className="mr-5 rounded-xl p-3 bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg">
      {React.cloneElement(icon as React.ReactElement, { className: "h-6 w-6 text-white" })}
    </div>
    <div>
      <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">{title}</h2>
      {subtitle && (
        <p className="text-base mt-1 text-purple-600 dark:text-purple-400 font-medium">{subtitle}</p>
      )}
    </div>
  </div>
);

// Info Card with uniform styling
const InfoCard: React.FC<{
  icon: React.ReactNode; title: string; items: string[]; columns?: boolean
}> = ({
  icon, title, items, columns = false
}) => (
  <motion.div variants={cardVariants}>
    <Card className="backdrop-blur-sm bg-white/95 dark:bg-slate-900/95 border border-purple-200/50 dark:border-purple-800/50 rounded-2xl mb-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <CardHeader className="pb-3 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 rounded-t-2xl">
        <CardTitle className="flex items-center space-x-3 font-bold text-lg text-slate-800 dark:text-white">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg shadow-md">
            {React.cloneElement(icon as React.ReactElement, { className: "h-5 w-5 text-white" })}
          </div>
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className={columns ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-3"}>
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start p-4 rounded-xl border border-purple-100 dark:border-purple-800/50 bg-gradient-to-r from-purple-50/50 to-blue-50/50 dark:from-purple-900/20 dark:to-blue-900/20 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200"
            >
              <span className="text-base text-slate-700 dark:text-slate-200">{item}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

const renderTopSection = (instituteDetails: InstituteDetails | null, selectedInstituteName: string) => {
  if (!instituteDetails) return null;

  const sourceLink = instituteDetails.source_url || instituteDetails.backlinks?.[0] || null;
  let sourceDisplay = "";
  if (sourceLink) {
    try {
      const url = new URL(sourceLink);
      sourceDisplay = url.hostname.replace('www.', '');
    } catch (e) {
      sourceDisplay = sourceLink;
    }
  }

  return (
    <motion.div variants={cardVariants} className="flex flex-col md:flex-row gap-8 px-8 mb-10">
      {/* Left Side: Hero Overview */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 relative rounded-3xl overflow-hidden backdrop-blur-xl border border-purple-200/50 dark:border-purple-800/50 bg-white/80 dark:bg-slate-900/80 shadow-2xl flex flex-col">
          <div className="relative h-48 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 flex items-center justify-center">
            <Building className="h-16 w-16 text-white/30" />
            <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" />
            <div className="absolute bottom-6 left-6">
              <h1 className="text-4xl font-bold text-white drop-shadow-2xl">{selectedInstituteName}</h1>
              {instituteDetails.founded_year && (
                <p className="text-white/90 text-lg mt-2 font-medium">Est. {instituteDetails.founded_year}</p>
              )}
            </div>
          </div>

          <div className="p-8 space-y-6 flex-1 flex flex-col">
            {instituteDetails.overview && (
              <div>
                <h3 className="flex items-center gap-3 text-xl font-semibold text-slate-800 dark:text-white mb-4">
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg">
                    <Info className="h-5 w-5 text-white" />
                  </div>
                  Overview
                </h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base">
                  {instituteDetails.overview}
                </p>
              </div>
            )}

            {sourceLink && (
              <div className="mt-auto">
                <a
                  href={sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-blue-600 dark:hover:text-blue-400 hover:underline transition-colors"
                >
                  <Link2 className="h-4 w-4" />
                  Source: {sourceDisplay}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Side: Reference Links */}
      {instituteDetails.backlinks?.length > 0 && (
        <div className="md:w-96 flex flex-col">
          <div className="flex-1 backdrop-blur-xl border border-purple-200/50 dark:border-purple-800/50 bg-white/80 dark:bg-slate-900/80 rounded-3xl shadow-2xl p-6 flex flex-col">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-white flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg">
                <Link2 className="h-5 w-5 text-white" />
              </div>
              Reference Links
            </h2>

            <div className="flex flex-wrap gap-3 overflow-auto">
              {instituteDetails.backlinks.map((link, i) => {
                let displayLink = link;
                try {
                  const url = new URL(link);
                  displayLink = url.hostname.replace('www.', '');
                } catch (e) {}
                return (
                  <a
                    key={i}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/50 dark:to-blue-900/50 text-sm text-slate-800 dark:text-slate-200 hover:from-purple-200 hover:to-blue-200 dark:hover:from-purple-800/50 dark:hover:to-blue-800/50 transition-all duration-200 border border-purple-200/50 dark:border-purple-700/50"
                    title={link}
                  >
                    <Link2 className="h-4 w-4" />
                    {displayLink}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

const renderInstituteInformationSection = (instituteDetails: InstituteDetails) => {
  const InfoCard = ({
    icon,
    title,
    items,
    type = 'list',
    customStyle = '',
  }: {
    icon: React.ReactNode;
    title: string;
    items: string[];
    type?: 'list' | 'pill' | 'description';
    customStyle?: string;
  }) => (
    <div className={`rounded-3xl bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-900/90 dark:to-slate-900/70 backdrop-blur-xl border border-purple-200/50 dark:border-purple-800/50 shadow-xl hover:shadow-2xl transition-all duration-300 p-8 flex flex-col gap-6 ${customStyle}`}>
      <div className="flex items-center gap-4">
        <div className="p-4 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl shadow-lg">
          {React.cloneElement(icon as React.ReactElement, { className: "h-6 w-6 text-white" })}
        </div>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white break-words">{title}</h3>
      </div>

      {type === 'pill' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-purple-100/80 to-blue-100/80 dark:from-purple-900/50 dark:to-blue-900/50 border border-purple-200/50 dark:border-purple-700/50 text-slate-800 dark:text-slate-200 text-sm break-words hover:scale-[1.02] transition-transform duration-200 shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      )}

      {type === 'list' && (
        <ul className="space-y-3 text-slate-800 dark:text-slate-200 text-base">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 break-words">
              <div className="w-2 h-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              {item}
            </li>
          ))}
        </ul>
      )}

      {type === 'description' && (
        <div className="text-slate-700 dark:text-slate-300 text-base leading-relaxed break-words">
          {items[0]}
        </div>
      )}
    </div>
  );

  return (
    <motion.div variants={containerVariants} className="px-8 py-10">
      {/* Section Header */}
      <div className="flex items-center gap-6 p-8 mb-12 rounded-3xl bg-gradient-to-br from-purple-100/80 to-blue-100/80 dark:from-purple-900/50 dark:to-blue-900/50 border border-purple-200/50 dark:border-purple-800/50 shadow-lg">
        <div className="p-4 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl shadow-lg text-white">
          <Info className="h-8 w-8" />
        </div>
        <div>
          <h2 className="text-4xl font-bold text-slate-800 dark:text-white">Institute Information</h2>
          <div className="mt-3 h-1.5 w-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full shadow-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-8">
          {instituteDetails.achievements?.length > 0 && (
            <InfoCard 
              icon={<Award />} 
              title="Notable Achievements" 
              items={instituteDetails.achievements} 
              type="list" 
            />
          )}

          {instituteDetails.departments?.length > 0 && (
            <InfoCard
              icon={<BookOpen />}
              title="Key Departments"
              items={instituteDetails.departments}
              type="pill"
            />
          )}

          {instituteDetails.research_labs?.length > 0 && (
            <InfoCard
              icon={<Beaker />}
              title="Research Labs & Innovation Centers"
              items={instituteDetails.research_labs}
              type="list"
            />
          )}
        </div>

        <div className="flex flex-col gap-8">
          {instituteDetails.centers_of_excellence?.length > 0 && (
            <InfoCard
              icon={<GraduationCap />}
              title="Centers of Excellence"
              items={instituteDetails.centers_of_excellence}
              type="pill"
            />
          )}

          {instituteDetails.facilities?.length > 0 && (
            <InfoCard
              icon={<MapPin />}
              title="Facilities"
              items={instituteDetails.facilities}
              type="pill"
            />
          )}

          {instituteDetails.industry_collaborations?.length > 0 && (
            <InfoCard
              icon={<Users />}
              title="Industry Collaborations & MOUs"
              items={instituteDetails.industry_collaborations}
              type="description"
            />
          )}
        </div>
      </div>
    </motion.div>
  );
};

const renderBranchesSection = (props: InstituteDetailsPageProps) => {
  const { branches, loading, onViewCourseDetails, onViewSeatMatrixForSpecificBranch } = props;
  return (
    <motion.div variants={containerVariants} className="px-8">
      <SectionHeader
        icon={<BookOpen />}
        title="Available Branches"
        subtitle="Academic programs offered"
      />
      <motion.div variants={cardVariants}>
        <Card className="bg-white/95 dark:bg-slate-900/95 border border-purple-200/50 dark:border-purple-800/50 rounded-2xl shadow-xl">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 rounded-t-2xl">
            <CardTitle className="flex items-center space-x-3 text-xl font-semibold text-slate-800 dark:text-white">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg shadow-md">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span>Branches & Programs</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading && branches.length === 0 ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-purple-200 border-t-purple-600 mr-4"></div>
                <span className="text-purple-600 dark:text-purple-400 text-lg font-semibold">Loading branches...</span>
              </div>
            ) : branches.length > 0 ? (
              <div className="overflow-hidden">
                <table className="w-full text-base">
                  <thead>
                    <tr className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                      <th className="px-6 py-4 text-left font-semibold">Branch Name</th>
                      <th className="px-6 py-4 text-left font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {branches.map((branch, i) => (
                      <tr
                        key={branch.value}
                        className={`border-b border-purple-100 dark:border-purple-800/50 transition-colors hover:bg-purple-50 dark:hover:bg-purple-900/30 ${
                          i % 2 === 0 
                            ? "bg-white/50 dark:bg-slate-900/50" 
                            : "bg-purple-50/30 dark:bg-purple-800/20"
                        }`}
                      >
                        <td className="px-6 py-4 text-slate-800 dark:text-slate-200 font-medium">{branch.name}</td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={e => { e.stopPropagation(); onViewCourseDetails(branch.value, branch.name); }}
                              className="border-purple-300 text-purple-600 dark:border-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/50 transition-colors"
                            >
                              <BookOpen className="h-4 w-4 mr-2" />
                              Details
                            </Button>
                            <Button
                              size="sm"
                              onClick={e => { e.stopPropagation(); onViewSeatMatrixForSpecificBranch(branch.value, branch.name); }}
                              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
                              disabled={loading}
                            >
                              <ListOrdered className="h-4 w-4 mr-2" />
                              Seat Matrix
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="p-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl w-fit mx-auto mb-4">
                  <BookOpen className="h-12 w-12 text-white" />
                </div>
                <p className="text-purple-600 dark:text-purple-400 font-medium">
                  No branch information available.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

const SeatMatrixTable: React.FC<{ seatMatrix: string[][]; isFullScreen: boolean }> = ({ seatMatrix, isFullScreen }) => {
  const groupedSeatMatrix = useMemo(() => {
    if (!seatMatrix || seatMatrix.length < 2) return [];
    const [, ...dataRows] = seatMatrix;
    const groups: { [key: string]: { [key: string]: string[][] } } = {};
    dataRows.forEach(row => {
      const instituteName = row[0];
      const programName = row[1];
      if (!groups[instituteName]) groups[instituteName] = {};
      if (!groups[instituteName][programName]) groups[instituteName][programName] = [];
      groups[instituteName][programName].push(row);
    });
    return Object.entries(groups).flatMap(([instituteName, programs]) =>
      Object.entries(programs).map(([programName, rows]) => ({
        instituteName, programName, rows,
      }))
    );
  }, [seatMatrix]);

  if (seatMatrix.length <= 1) {
    return (
      <div className="text-center py-12">
        <div className="p-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl w-fit mx-auto mb-4">
          <ListOrdered className="h-12 w-12 text-white" />
        </div>
        <p className="text-purple-600 dark:text-purple-400 font-medium">
          No seat matrix data available
        </p>
      </div>
    );
  }

  const tableContainerClass = isFullScreen ? "overflow-y-auto w-full h-full" : "overflow-x-auto w-full";
  const tableClass = isFullScreen ? "w-full text-xs border-collapse" : "w-full min-w-[1400px] border-collapse text-sm";
  const headerStickyClass = isFullScreen ? "sticky top-0" : "sticky top-0";
  const cellPaddingClass = isFullScreen ? "px-1 py-1" : "px-4 py-3";
  const smallCellPaddingClass = isFullScreen ? "px-1 py-1" : "px-2 py-2";

  return (
    <div className={tableContainerClass}>
      <table className={tableClass}>
        <thead>
          <tr className={`bg-gradient-to-r from-purple-700 to-blue-800 text-white z-10 ${headerStickyClass}`}>
            {seatMatrix[0]?.length > 0 && seatMatrix[0].slice(0, seatMatrix[0].length - 3).map((header, i) => (
              <th key={i} className={`${cellPaddingClass} font-bold uppercase text-center border-l border-purple-300/50 first:border-l-0`}>
                {header}
              </th>
            ))}
            <th colSpan={2} className={`${cellPaddingClass} font-bold uppercase text-center border-l border-purple-300/50`}>
              Program-Total
            </th>
          </tr>
          <tr className={`bg-gradient-to-r from-purple-700 to-blue-800 text-white z-10 ${headerStickyClass}`}>
            {seatMatrix[0]?.length > 0 && seatMatrix[0].slice(0, seatMatrix[0].length - 3).map((_, i) => (
              <th key={i} className="border-l border-purple-300/50 first:border-l-0"></th>
            ))}
            <th className={`${smallCellPaddingClass} font-bold uppercase text-xs text-center border-l border-purple-300/50`}>
              Seat Capacity
            </th>
            <th className={`${smallCellPaddingClass} font-bold uppercase text-xs text-center border-l border-purple-300/50`}>
              Female Supernumerary
            </th>
          </tr>
        </thead>
        <tbody>
          {groupedSeatMatrix.map((group, groupIdx) =>
            group.rows.map((row, rowIdx) => (
              <tr
                key={`${groupIdx}-${rowIdx}`}
                className={`border-b border-purple-200/50 dark:border-purple-800/50 ${
                  (groupIdx * group.rows.length + rowIdx) % 2 === 0
                    ? "bg-white dark:bg-slate-900"
                    : "bg-purple-50/50 dark:bg-purple-900/20"
                }`}
              >
                {rowIdx === 0 && (
                  <>
                    <td rowSpan={group.rows.length} className="px-3 py-4 font-semibold text-left align-top border border-purple-200/50 dark:border-purple-800/50">
                      {row[0]}
                    </td>
                    <td rowSpan={group.rows.length} className="px-3 py-4 font-semibold text-left align-top border border-purple-200/50 dark:border-purple-800/50">
                      {row[1]}
                    </td>
                  </>
                )}
                {row.slice(2, row.length - 3).map((cell, ci) => (
                  <td key={`${groupIdx}-${rowIdx}-${ci}`} className="px-3 py-3 text-center border-l border-purple-200/50 dark:border-purple-800/50">
                    {cell || "0"}
                  </td>
                ))}
                <td className="px-4 py-3 text-center border-l border-purple-200/50 dark:border-purple-800/50 font-medium">
                  {row[row.length - 2] || "0"}
                </td>
                <td className="px-4 py-3 text-center border-l border-purple-200/50 dark:border-purple-800/50 font-medium">
                  {row[row.length - 1] || "0"}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const renderSeatAllocationMatrix = (props: InstituteDetailsPageProps, setFullScreen: (value: boolean) => void) => {
  const { loading, seatMatrix, displayingSeatMatrixForBranchName, onDownloadCsv } = props;
  const resultsCount = seatMatrix.length > 0 ? seatMatrix.length - 1 : 0;

  return (
    <motion.div variants={cardVariants} className="px-8">
      <SectionHeader
        icon={<ListOrdered />}
        title="Seat Allocation Matrix"
        subtitle={displayingSeatMatrixForBranchName
          ? `Data for ${displayingSeatMatrixForBranchName}`
          : "Complete seat allocation data"}
      />
      <Card className="bg-white/95 dark:bg-slate-900/95 border border-purple-200/50 dark:border-purple-800/50 rounded-2xl shadow-xl">
        <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 px-8 py-6 rounded-t-2xl">
          <CardTitle className="flex items-center space-x-3 text-lg font-bold text-slate-800 dark:text-white">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg shadow-md">
              <ListOrdered className="h-6 w-6 text-white" />
            </div>
            <span>Seat Matrix Data</span>
          </CardTitle>
          {seatMatrix.length > 1 && (
            <div className="flex space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFullScreen(true)}
                className="border-purple-300 text-purple-600 dark:border-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/50 transition-colors"
                disabled={loading}
              >
                <Maximize className="h-4 w-4" />
              </Button>
              <Button
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={onDownloadCsv}
                disabled={loading}
                size="sm"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV ({resultsCount})
              </Button>
            </div>
          )}
        </CardHeader>
        <CardContent className="p-0">
          {loading && seatMatrix.length === 0 ? (
            <div className="flex items-center justify-center py-16">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-purple-200 border-t-purple-600 mr-4"></div>
              <span className="text-purple-600 dark:text-purple-400 font-bold text-lg">Loading seat matrix...</span>
            </div>
          ) : (
            <SeatMatrixTable seatMatrix={seatMatrix} isFullScreen={false} />
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

const FullScreenSeatMatrix: React.FC<InstituteDetailsPageProps & { onClose: () => void }> = (props) => {
  const { seatMatrix, onClose } = props;

  // Prevent background scrolling and remove body padding
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.body.style.padding = '0';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.padding = 'unset';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-white dark:bg-slate-900 flex flex-col items-center justify-center p-4"
    >
      <div className="absolute inset-0 overflow-y-auto">
        <SeatMatrixTable seatMatrix={seatMatrix} isFullScreen={true} />
      </div>
      <Button
        variant="ghost"
        onClick={onClose}
        className="absolute top-4 right-4 text-white bg-gradient-to-br from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 backdrop-blur-sm rounded-full w-12 h-12 p-0 transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        <X className="h-6 w-6" />
      </Button>
    </motion.div>
  );
};

export const InstituteDetailsPage: React.FC<InstituteDetailsPageProps> = (props) => {
  const { loading, instituteDetails, selectedInstituteName, error, seatMatrix } = props;
  const [isFullScreen, setFullScreen] = useState(false);

  return (
    <motion.div
      key="institute_details_page_component"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-purple-900/20 dark:to-blue-900/20 transition-colors duration-500 pt-6"
    >
      {loading && !instituteDetails ? (
        <div className="flex items-center justify-center min-h-[80vh]">
          <Card className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-purple-200/50 dark:border-purple-800/50 shadow-2xl rounded-3xl">
            <CardContent className="py-16 px-16">
              <div className="flex flex-col items-center space-y-6">
                <div className="animate-spin rounded-full bg-gradient-to-br from-purple-500 to-blue-500 h-16 w-16 border-4 border-purple-200 border-t-transparent shadow-lg" />
                <p className="text-xl text-purple-700 dark:text-purple-300 font-bold">Loading institute details...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : instituteDetails ? (
        <div className="space-y-12 pb-16">
          {renderTopSection(instituteDetails, selectedInstituteName)}
          {renderInstituteInformationSection(instituteDetails)}
          {renderBranchesSection(props)}
          {renderSeatAllocationMatrix(props, setFullScreen)}
        </div>
      ) : (
        <div className="flex items-center justify-center min-h-screen">
          <Card className="bg-white/95 dark:bg-slate-900/95 border border-purple-200/50 dark:border-purple-800/50 rounded-3xl shadow-2xl">
            <CardContent className="py-20 px-12">
              <div className="text-center">
                <div className="p-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-3xl w-fit mx-auto mb-8">
                  <Building className="h-20 w-20 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Institute Details Unavailable</h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-md">
                  Could not load detailed information for <span className="font-semibold text-purple-600 dark:text-purple-400">{selectedInstituteName}</span>.
                  <br />Please try again later or check your connection.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      <AnimatePresence>
        {isFullScreen && seatMatrix.length > 1 && (
          <FullScreenSeatMatrix {...props} onClose={() => setFullScreen(false)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};