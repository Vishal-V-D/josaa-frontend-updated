// src/app/view.tsx
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Download,
  Building,
  GraduationCap,
  ListOrdered,
  ChevronLeft,
  Filter,
  Info,
  BookOpen,
  Search,
  School,
} from "lucide-react";
import { useNavigate, useSearchParams } from 'react-router-dom';

import { SelectCard } from '@/components/SelectCard';
import { InstituteDetailsPage } from '@/components/InstituteDetailsPage';

// Interface for selectable options (e.g., Institute Type, Institute, Branch)
interface Option {
  value: string;
  name: string;
}

// Interface for the backend state (viewstate and eventvalidation)
interface BackendState {
  viewstate: string;
  eventvalidation: string;
}

// Updated Interface for Institute Details to match backend response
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

// New Interface for Course Details
interface CourseDetails {
  course_name: string;
  institute_name: string;
  curriculum_overview: string;
  career_prospects: string;
  unique_features: string;
  source_url?: string;
}

// Define the base URL for the Flask backend
const API_BASE_URL = "http://localhost:5000/api";

// Animation variants for smooth transitions between steps
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
  exit: { opacity: 0, y: -30, transition: { duration: 0.4, ease: "easeIn" } }
};

// Animation variants for individual items within a step (e.g., each card)
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  },
};

// Enum to define the different steps in the multi-page flow
enum FormStep {
  SelectInstType = 1,
  SelectInstitute = 2,
  InstituteDetailsPage = 3,
  CourseDetails = 4,
}

const Results: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [backendState, setBackendState] = useState<BackendState>({
    viewstate: '',
    eventvalidation: ''
  });

  const [instTypes, setInstTypes] = useState<Option[]>([]);
  const [institutes, setInstitutes] = useState<Option[]>([]);
  const [branches, setBranches] = useState<Option[]>([]);
  const [seatMatrix, setSeatMatrix] = useState<string[][]>([]);

  const [instituteDetails, setInstituteDetails] = useState<InstituteDetails | null>(null);
  const [courseDetails, setCourseDetails] = useState<CourseDetails | null>(null);

  const [selectedInstType, setSelectedInstType] = useState<string>('');
  const [selectedInstitute, setSelectedInstitute] = useState<string>('');
  const [selectedInstituteName, setSelectedInstituteName] = useState<string>('');
  const [selectedBranch, setSelectedBranch] = useState<string>('');
  const [selectedBranchName, setSelectedBranchName] = useState<string>('');

  const [displayingSeatMatrixForBranchName, setDisplayingSeatMatrixForBranchName] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<FormStep>(FormStep.SelectInstType);

  const fetchInitialData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/get-initial-data`);
      const { viewstate, eventvalidation, inst_types } = response.data;
      setBackendState({ viewstate, eventvalidation });
      setInstTypes(inst_types);
      return { viewstate, eventvalidation, inst_types };
    } catch (err) {
      setError("Failed to fetch initial data. Please ensure the backend is running and check its logs.");
      console.error("Fetch initial data error:", err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchInstitutes = useCallback(async (instType: string, backendState: BackendState) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/get-institutes`, {
        ...backendState,
        inst_type: instType
      });
      const { viewstate, eventvalidation, institutes } = response.data;
      setBackendState({ viewstate, eventvalidation });
      setInstitutes(institutes);
      return { viewstate, eventvalidation, institutes };
    } catch (err) {
      setError("Failed to fetch institutes. Check backend logs for details.");
      console.error("Fetch institutes error:", err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchBranches = useCallback(async (instituteValue: string, backendState: BackendState, selectedInstType: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/get-branches`, {
        ...backendState,
        inst_type: selectedInstType,
        institute: instituteValue
      });
      const { viewstate, eventvalidation, branches } = response.data;
      setBackendState({ viewstate, eventvalidation });
      setBranches(branches);
      return { branches, viewstate, eventvalidation };
    } catch (err) {
      setError("Failed to fetch branches. Check backend logs for details.");
      console.error("Fetch branches error:", err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSeatMatrix = useCallback(async (instituteValue: string, branchValue: string, branchName: string, backendState: BackendState, selectedInstType: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/get-seat-matrix`, {
        ...backendState,
        inst_type: selectedInstType,
        institute: instituteValue,
        branch: branchValue
      });
      setSeatMatrix(response.data.seat_matrix);
      setDisplayingSeatMatrixForBranchName(branchName);
    } catch (err) {
      setError("Failed to fetch seat matrix data. Check backend logs for details.");
      console.error("Fetch seat matrix error:", err);
      setSeatMatrix([]);
      setDisplayingSeatMatrixForBranchName('');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchInstituteDetails = useCallback(async (instituteName: string) => {
    setLoading(true);
    setInstituteDetails(null);
    setError(null);
    try {
      const response = await axios.get<InstituteDetails>(`${API_BASE_URL}/get-institute-details`, {
        params: { institute_name: instituteName }
      });
      setInstituteDetails(response.data);
    } catch (err) {
      setError("Failed to fetch institute details. Ensure backend and Gemini API are configured correctly.");
      console.error("Fetch institute details error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCourseDetails = useCallback(async (instituteName: string, branchName: string) => {
    setLoading(true);
    setCourseDetails(null);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/get-course-details`, {
        params: { institute_name: instituteName, branch_name: branchName }
      });
      setCourseDetails(response.data);
    } catch (err) {
      setError("Failed to fetch course details. Ensure backend and Gemini API are configured correctly.");
      console.error("Fetch course details error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Effect to handle state persistence from URL on mount
  useEffect(() => {
    const restoreStateFromUrl = async () => {
      const instTypeParam = searchParams.get('instType');
      const instituteParam = searchParams.get('institute');
      const branchParam = searchParams.get('branch');

      if (instTypeParam && instituteParam) {
        // We have enough info to restore state
        const initialData = await fetchInitialData();
        if (!initialData) return;

        const selectedInstTypeName = initialData.inst_types.find(t => t.value === instTypeParam)?.name;
        if (!selectedInstTypeName) {
            setError("Invalid institute type in URL.");
            return;
        }
        setSelectedInstType(instTypeParam);

        const instituteData = await fetchInstitutes(instTypeParam, initialData);
        if (!instituteData) return;

        const selectedInstituteName = instituteData.institutes.find(i => i.value === instituteParam)?.name;
        if (!selectedInstituteName) {
            setError("Invalid institute in URL.");
            return;
        }
        setSelectedInstitute(instituteParam);
        setSelectedInstituteName(selectedInstituteName);
        setCurrentStep(FormStep.InstituteDetailsPage);

        await Promise.all([
          fetchInstituteDetails(selectedInstituteName),
          (async () => {
            const branchData = await fetchBranches(instituteParam, instituteData, instTypeParam);
            if (branchData && branchParam) {
                const selectedBranchName = branchData.branches.find(b => b.value === branchParam)?.name;
                if(selectedBranchName) {
                    setSelectedBranch(branchParam);
                    setSelectedBranchName(selectedBranchName);
                    await fetchSeatMatrix(instituteParam, branchParam, selectedBranchName, branchData, instTypeParam);
                }
            } else if (branchData && branchData.branches.length > 0) {
                const firstBranch = branchData.branches[0];
                setSelectedBranch(firstBranch.value);
                setSelectedBranchName(firstBranch.name);
                await fetchSeatMatrix(instituteParam, firstBranch.value, firstBranch.name, branchData, instTypeParam);
            }
          })(),
        ]);
      } else {
        fetchInitialData();
      }
    };
    restoreStateFromUrl();
  }, [searchParams, fetchInitialData, fetchInstitutes, fetchBranches, fetchSeatMatrix, fetchInstituteDetails]);


  const updateUrl = (newParams: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      }
    });
    setSearchParams(params);
  };

  const handleSelectInstType = async (instType: string) => {
    setSelectedInstType(instType);
    setSelectedInstitute('');
    setSelectedInstituteName('');
    setInstitutes([]);
    setBranches([]);
    setSeatMatrix([]);
    setInstituteDetails(null);
    setCourseDetails(null);
    setDisplayingSeatMatrixForBranchName('');

    const initialData = { viewstate: backendState.viewstate, eventvalidation: backendState.eventvalidation, inst_types: instTypes };
    const instituteData = await fetchInstitutes(instType, initialData);
    if(instituteData) {
        updateUrl({ instType });
        setCurrentStep(FormStep.SelectInstitute);
    }
  };

  const handleSelectInstitute = async (instituteValue: string, instituteName: string) => {
    setSelectedInstitute(instituteValue);
    setSelectedInstituteName(instituteName);
    setSelectedBranch('');
    setSelectedBranchName('');
    setBranches([]);
    setSeatMatrix([]);
    setCourseDetails(null);
    setDisplayingSeatMatrixForBranchName('');

    const currentBackendState = { viewstate: backendState.viewstate, eventvalidation: backendState.eventvalidation };
    const [branchData] = await Promise.all([
      fetchBranches(instituteValue, currentBackendState, selectedInstType),
      fetchInstituteDetails(instituteName),
    ]);

    if (branchData && branchData.branches.length > 0) {
      const firstBranch = branchData.branches[0];
      setSelectedBranch(firstBranch.value);
      setSelectedBranchName(firstBranch.name);
      await fetchSeatMatrix(instituteValue, firstBranch.value, firstBranch.name, branchData, selectedInstType);
      updateUrl({ instType: selectedInstType, institute: instituteValue, branch: firstBranch.value });
    } else {
      setSeatMatrix([]);
      setDisplayingSeatMatrixForBranchName('');
      updateUrl({ instType: selectedInstType, institute: instituteValue });
    }
    setCurrentStep(FormStep.InstituteDetailsPage);
  };

  const handleViewCourseDetails = async (branchValue: string, branchName: string) => {
    setSelectedBranch(branchValue);
    setSelectedBranchName(branchName);
    setCourseDetails(null);
    await fetchCourseDetails(selectedInstituteName, branchName);
    updateUrl({ instType: selectedInstType, institute: selectedInstitute, branch: branchValue, page: 'course' });
    setCurrentStep(FormStep.CourseDetails);
  };

  const handleViewSeatMatrixForSpecificBranch = async (branchValue: string, branchName: string) => {
    setSelectedBranch(branchValue);
    setSelectedBranchName(branchName);
    setSeatMatrix([]);
    const currentBackendState = { viewstate: backendState.viewstate, eventvalidation: backendState.eventvalidation };
    await fetchSeatMatrix(selectedInstitute, branchValue, branchName, currentBackendState, selectedInstType);
    updateUrl({ instType: selectedInstType, institute: selectedInstitute, branch: branchValue });
    setCurrentStep(FormStep.InstituteDetailsPage);
  };

  const handlePreviousStep = () => {
    setError(null);
    if (currentStep === FormStep.SelectInstitute) {
      setSelectedInstType('');
      setInstitutes([]);
      updateUrl({});
      setCurrentStep(FormStep.SelectInstType);
    } else if (currentStep === FormStep.InstituteDetailsPage) {
      setSelectedInstitute('');
      setSelectedInstituteName('');
      setBranches([]);
      setInstituteDetails(null);
      setSeatMatrix([]);
      setSelectedBranch('');
      setSelectedBranchName('');
      setDisplayingSeatMatrixForBranchName('');
      updateUrl({ instType: selectedInstType });
      setCurrentStep(FormStep.SelectInstitute);
    } else if (currentStep === FormStep.CourseDetails) {
      setSelectedBranch('');
      setSelectedBranchName('');
      setCourseDetails(null);
      if (branches.length > 0 && selectedInstitute) {
          const branchToReload = branches.find(b => b.value === selectedBranch) || branches[0];
          const currentBackendState = { viewstate: backendState.viewstate, eventvalidation: backendState.eventvalidation };
          fetchSeatMatrix(selectedInstitute, branchToReload.value, branchToReload.name, currentBackendState, selectedInstType);
      }
      updateUrl({ instType: selectedInstType, institute: selectedInstitute, branch: selectedBranch });
      setCurrentStep(FormStep.InstituteDetailsPage);
    }
  };

  const handleDownloadCsv = () => {
    if (seatMatrix.length > 0) {
      const csvContent = seatMatrix.map(row => row.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      const instituteNameForCsv = selectedInstituteName || 'N/A';
      const branchNameForCsv = displayingSeatMatrixForBranchName || 'N/A';
      link.setAttribute('download', `JOSAA_Results_${instituteNameForCsv.replace(/\s/g, '_')}_${branchNameForCsv.replace(/\s/g, '_')}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const currentInstTypeName = instTypes.find(t => t.value === selectedInstType)?.name || 'N/A';

  const LoadingComponent: React.FC<{ message: string }> = ({ message }) => (
    <div className="flex items-center justify-center py-16">
      <div className="flex flex-col items-center space-y-6">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600"></div>
          <div className="absolute inset-2 animate-pulse rounded-full bg-blue-100/50"></div>
        </div>
        <p className="text-center text-blue-700 dark:text-blue-300 font-semibold text-lg">{message}</p>
      </div>
    </div>
  );

  const ErrorComponent: React.FC<{ message: string }> = ({ message }) => (
    <div className="text-center py-12">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full mb-6">
        <Info className="h-8 w-8 text-red-600 dark:text-red-400" />
      </div>
      <p className="text-red-600 dark:text-red-400 font-semibold text-lg mb-2">Something went wrong</p>
      <p className="text-slate-600 dark:text-slate-400">{message}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 pt-20 pb-12">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        {loading && currentStep === FormStep.SelectInstType && (
          <div className="flex items-center justify-center min-h-[50vh]">
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-0 shadow-2xl hover:shadow-3xl transition-all duration-500">
              <CardContent className="py-12 px-16">
                <LoadingComponent message="Initializing application..." />
              </CardContent>
            </Card>
          </div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="bg-red-50/80 dark:bg-red-900/20 backdrop-blur-xl border-2 border-red-200 dark:border-red-800 shadow-xl">
              <CardContent className="py-8">
                <ErrorComponent message={error} />
              </CardContent>
            </Card>
          </motion.div>
        )}

        {currentStep !== FormStep.SelectInstType && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-8"
          >
            <Button
              onClick={handlePreviousStep}
              variant="outline"
              className="border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-slate-500 font-semibold px-6 py-3 transition-all duration-200 hover:scale-105 backdrop-blur-sm bg-white/80 dark:bg-slate-800/80"
              disabled={loading}
              size="lg"
            >
              <ChevronLeft className="h-5 w-5 mr-2" /> Back to Previous Step
            </Button>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {currentStep === FormStep.SelectInstType && (
            <motion.div key="step1" initial="hidden" animate="visible" exit="exit" variants={containerVariants} className="mb-12" >
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-0 shadow-2xl hover:shadow-3xl transition-all duration-500">
                <CardHeader className="bg-gradient-to-r from-slate-50/80 to-slate-100/80 dark:from-slate-800/80 dark:to-slate-700/80 backdrop-blur-sm pb-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg">
                      <Search className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent"> Step 1: Select Institute Type </CardTitle>
                      <CardDescription className="text-slate-600 dark:text-slate-400 text-lg mt-2"> Choose the type of institution you're interested in exploring </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-8 pb-12 px-8">
                  {loading ? (
                    <LoadingComponent message="Loading institute types..." />
                  ) : instTypes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {instTypes.map((type, index) => (
                        <motion.div key={type.value} variants={itemVariants} custom={index} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} >
                          <SelectCard title={type.name} description="Click to explore institutes of this type" onClick={() => handleSelectInstType(type.value)} selected={selectedInstType === type.value} icon={<Filter className="h-6 w-6" />} variants={itemVariants} />
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full mb-6">
                        <Search className="h-8 w-8 text-slate-400" />
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 text-lg">No institute types available. Please check backend connection.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {currentStep === FormStep.SelectInstitute && (
            <motion.div key="step2" initial="hidden" animate="visible" exit="exit" variants={containerVariants} className="mb-12" >
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-0 shadow-2xl hover:shadow-3xl transition-all duration-500">
                <CardHeader className="bg-gradient-to-r from-slate-50/80 to-slate-100/80 dark:from-slate-800/80 dark:to-slate-700/80 backdrop-blur-sm pb-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl shadow-lg">
                      <Building className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent"> Step 2: Select Institute </CardTitle>
                      <CardDescription className="text-slate-600 dark:text-slate-400 text-lg mt-2"> Selected Type: <span className="font-bold text-green-600 dark:text-green-400">{currentInstTypeName}</span>. Choose a specific institute to explore its details and programs. </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-8 pb-12 px-8">
                  {loading ? (
                    <LoadingComponent message="Loading institutes..." />
                  ) : institutes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {institutes.map((institute, index) => (
                        <motion.div key={institute.value} variants={itemVariants} custom={index} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} >
                          <SelectCard title={institute.name} description="Click to view details and seat matrix" onClick={() => handleSelectInstitute(institute.value, institute.name)} selected={selectedInstitute === institute.value} icon={<School className="h-6 w-6" />} variants={itemVariants} />
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-700 rounded-full mb-6">
                        <Building className="h-8 w-8 text-green-400" />
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 text-lg">No institutes found for this type.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {currentStep === FormStep.InstituteDetailsPage && (
            <motion.div key="step3" initial="hidden" animate="visible" exit="exit" variants={containerVariants}>
              <InstituteDetailsPage
                loading={loading}
                error={error}
                instituteDetails={instituteDetails}
                selectedInstituteName={selectedInstituteName}
                branches={branches}
                seatMatrix={seatMatrix}
                displayingSeatMatrixForBranchName={displayingSeatMatrixForBranchName}
                onViewCourseDetails={handleViewCourseDetails}
                onViewSeatMatrixForSpecificBranch={handleViewSeatMatrixForSpecificBranch}
                onDownloadCsv={handleDownloadCsv}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Results;