import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, BookOpen, Clock, ArrowLeft, Layers, X, Wrench, ClipboardList, GraduationCap } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Board Selection Page
const BoardSelection = () => {
  const navigate = useNavigate();
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const response = await axios.get(`${API}/filters`);
      setBoards(response.data.boards);
    } catch (error) {
      console.error("Error fetching boards:", error);
      toast.error("Failed to load boards");
    } finally {
      setLoading(false);
    }
  };

  const boardData = {
    "CBSE": {
      label: "CBSE",
      description: "National education board in India for public and private schools.",
      color: "#0891b2",
      bgColor: "#0e7490"
    },
    "ICT360": {
      label: "ICT360",
      description: "Integrated Technology Curriculum for 21st century education",
      color: "#1e40af",
      bgColor: "#1e3a8a"
    },
    "CAMBRIDGE": {
      label: "CAMBRIDGE",
      description: "International qualification offered by Cambridge Assessment International Education.",
      color: "#ea580c",
      bgColor: "#c2410c"
    },
    "STATE BOARD": {
      label: "STATE",
      description: "Education boards managed by individual states in India to oversee and implement tailored curricula for schools.",
      color: "#dc2626",
      bgColor: "#b91c1c"
    }
  };

  // Sort boards to display in the order: CBSE, ICT360, CAMBRIDGE, STATE BOARD
  const sortedBoards = boards.sort((a, b) => {
    const order = ["CBSE", "ICT360", "CAMBRIDGE", "STATE BOARD"];
    return order.indexOf(a) - order.indexOf(b);
  });

  return (
    <div className="min-h-screen bg-[#0f172a] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header with Logo */}
        <header className="pt-8 sm:pt-12 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-xl px-8 py-4 shadow-2xl">
                <h1 className="text-3xl sm:text-4xl font-bold text-[#1e40af]">ICT360</h1>
                <p className="text-sm text-slate-600 text-center">TechED Ecosystem</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="text-center mb-12 sm:mb-16">
            <div className="bg-[#1e40af] rounded-2xl px-6 py-4 inline-block shadow-xl">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white">
                Select and Explore the ICT Curriculum Aligned with Your National Education Board / Standards.
              </h2>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 max-w-3xl mx-auto">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-72 bg-white/10 rounded-3xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 max-w-3xl mx-auto">
              {boards.map((board) => {
                const data = boardData[board] || boardData["ICT360"];
                return (
                  <div
                    key={board}
                    data-testid={`board-card-${board.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => navigate(`/curriculum?board=${encodeURIComponent(board)}`)}
                    className="cursor-pointer group"
                    style={{
                      transform: 'translateZ(0)',
                      backfaceVisibility: 'hidden'
                    }}
                  >
                    <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl h-full flex flex-col" style={{ transition: 'all 0.3s ease' }}>
                      {/* Board Label */}
                      <div className="relative">
                        <div 
                          className="text-center py-2 px-5 rounded-br-3xl inline-block"
                          style={{ backgroundColor: data.color }}
                        >
                          <h3 className="text-lg sm:text-xl font-bold text-white">{data.label}</h3>
                        </div>
                      </div>

                      {/* Logo Area */}
                      <div className="flex-1 flex items-center justify-center py-4 px-4">
                        {board === 'ICT360' && (
                          <img 
                            src="/ict360-logo.png" 
                            alt="ICT360 Logo"
                            className="w-36 h-36 sm:w-40 sm:h-40 object-contain group-hover:scale-110"
                            style={{ transition: 'transform 0.3s ease' }}
                          />
                        )}
                        {board === 'CBSE' && (
                          <img 
                            src="/cbse-logo.png" 
                            alt="CBSE Logo"
                            className="w-32 h-32 sm:w-36 sm:h-36 object-contain group-hover:scale-110"
                            style={{ transition: 'transform 0.3s ease' }}
                          />
                        )}
                        {board === 'CAMBRIDGE' && (
                          <img 
                            src="/cambridge-logo.png" 
                            alt="Cambridge Logo"
                            className="w-32 h-32 sm:w-36 sm:h-36 object-contain group-hover:scale-110"
                            style={{ transition: 'transform 0.3s ease' }}
                          />
                        )}
                        {board === 'STATE BOARD' && (
                          <img 
                            src="/state-logo.png" 
                            alt="State Board Logo"
                            className="w-full h-32 sm:h-36 object-contain group-hover:scale-110 px-3"
                            style={{ transition: 'transform 0.3s ease' }}
                          />
                        )}
                        {!['CBSE', 'CAMBRIDGE', 'STATE BOARD', 'ICT360'].includes(board) && (
                          <div 
                            className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110"
                            style={{ 
                              backgroundColor: data.bgColor,
                              transition: 'transform 0.3s ease'
                            }}
                          >
                            <GraduationCap className="h-16 w-16 sm:h-20 sm:w-20 text-white" />
                          </div>
                        )}
                      </div>

                      {/* Description */}
                      <div className="px-4 pb-4 text-center">
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {data.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// Curriculum Page with Grade Tabs and Sidebar Filters
const CurriculumPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const boardParam = searchParams.get('board');
  
  const [curriculum, setCurriculum] = useState([]);
  const [allGrades, setAllGrades] = useState([]);
  const [selectedGrade, setSelectedGrade] = useState("");
  const [selectedModule, setSelectedModule] = useState("");
  const [selectedTool, setSelectedTool] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedCurriculum, setSelectedCurriculum] = useState(null);
  const [activeFilterType, setActiveFilterType] = useState(null);
  const [gradeModules, setGradeModules] = useState([]);
  const [gradeTools, setGradeTools] = useState([]);

  useEffect(() => {
    fetchGrades();
  }, []);

  useEffect(() => {
    if (selectedGrade) {
      fetchGradeSpecificFilters();
      fetchCurriculum();
    }
  }, [boardParam, selectedGrade]);

  useEffect(() => {
    if (selectedGrade) {
      fetchCurriculum();
    }
  }, [selectedModule, selectedTool, searchTerm]);

  const fetchGrades = async () => {
    try {
      const response = await axios.get(`${API}/filters`);
      const sortedGrades = response.data.grades.sort((a, b) => {
        const numA = parseInt(a.replace('Grade', ''));
        const numB = parseInt(b.replace('Grade', ''));
        return numA - numB;
      });
      setAllGrades(sortedGrades);
      if (sortedGrades.length > 0) {
        setSelectedGrade(sortedGrades[0]);
      }
    } catch (error) {
      console.error("Error fetching grades:", error);
      toast.error("Failed to load grades");
    }
  };

  const fetchGradeSpecificFilters = async () => {
    try {
      const params = new URLSearchParams();
      if (boardParam) params.append("board", boardParam);
      if (selectedGrade) params.append("grade", selectedGrade);

      const response = await axios.get(`${API}/curriculum?${params.toString()}`);
      const items = response.data;

      const modules = [...new Set(items.map(item => item.module))].sort();
      const tools = [...new Set(items.map(item => item.tool))].sort();

      setGradeModules(modules);
      setGradeTools(tools);
    } catch (error) {
      console.error("Error fetching grade-specific filters:", error);
    }
  };

  const fetchCurriculum = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (boardParam) params.append("board", boardParam);
      if (selectedGrade) params.append("grade", selectedGrade);
      if (selectedModule) params.append("module", selectedModule);
      if (selectedTool) params.append("tool", selectedTool);
      if (searchTerm) params.append("search", searchTerm);

      const response = await axios.get(`${API}/curriculum?${params.toString()}`);
      setCurriculum(response.data);
    } catch (error) {
      console.error("Error fetching curriculum:", error);
      toast.error("Failed to load curriculum");
    } finally {
      setLoading(false);
    }
  };

  const handleGradeChange = (grade) => {
    setSelectedGrade(grade);
    setSelectedModule("");
    setSelectedTool("");
    setActiveFilterType(null);
  };

  const toggleFilterType = (type) => {
    if (activeFilterType === type) {
      setActiveFilterType(null);
    } else {
      setActiveFilterType(type);
      if (type === 'module') {
        setSelectedTool("");
      } else {
        setSelectedModule("");
      }
    }
  };

  const handleModuleClick = (module) => {
    setSelectedModule(module === selectedModule ? "" : module);
  };

  const handleToolClick = (tool) => {
    setSelectedTool(tool === selectedTool ? "" : tool);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col gap-4">
            {/* Top row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  data-testid="back-to-boards-btn"
                  variant="ghost"
                  onClick={() => navigate('/')}
                  className="gap-2 hover:bg-blue-50 rounded-lg px-3 py-2"
                >
                  <ArrowLeft className="h-5 w-5" />
                  <span className="hidden sm:inline">Back</span>
                </Button>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-md">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-800">{boardParam}</h1>
                    <p className="text-sm text-slate-600">ICT360 Curriculum</p>
                  </div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative w-full max-w-xs hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  data-testid="search-input"
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border-slate-200 focus:ring-2 focus:ring-blue-500 rounded-lg"
                />
              </div>
            </div>

            {/* Mobile Search */}
            <div className="md:hidden">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  data-testid="search-input-mobile"
                  type="text"
                  placeholder="Search curriculum..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border-slate-200 focus:ring-2 focus:ring-blue-500 rounded-lg"
                />
              </div>
            </div>

            {/* Grade Tabs */}
            <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
              <Tabs value={selectedGrade} onValueChange={handleGradeChange} className="w-full">
                <TabsList className="inline-flex h-12 items-center justify-start rounded-lg bg-slate-100 p-1 gap-1">
                  {allGrades.map((grade) => (
                    <TabsTrigger
                      key={grade}
                      value={grade}
                      data-testid={`grade-tab-${grade.toLowerCase().replace(' ', '-')}`}
                      className="rounded-md px-4 sm:px-6 py-2 text-sm sm:text-base font-medium whitespace-nowrap data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
                    >
                      {grade}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                data-testid="module-filter-btn"
                variant={activeFilterType === 'module' ? 'default' : 'outline'}
                onClick={() => toggleFilterType('module')}
                className={`gap-2 rounded-lg px-4 py-2 ${activeFilterType === 'module' ? 'bg-blue-600 text-white' : 'border-slate-300 hover:bg-blue-50'}`}
              >
                <ClipboardList className="h-4 w-4" />
                Modules
                {selectedModule && <Badge className="ml-2 bg-white text-blue-600 rounded-full px-2">1</Badge>}
              </Button>

              <Button
                data-testid="tool-filter-btn"
                variant={activeFilterType === 'tool' ? 'default' : 'outline'}
                onClick={() => toggleFilterType('tool')}
                className={`gap-2 rounded-lg px-4 py-2 ${activeFilterType === 'tool' ? 'bg-blue-600 text-white' : 'border-slate-300 hover:bg-blue-50'}`}
              >
                <Wrench className="h-4 w-4" />
                Tools
                {selectedTool && <Badge className="ml-2 bg-white text-blue-600 rounded-full px-2">1</Badge>}
              </Button>

              {(selectedModule || selectedTool) && (
                <Button
                  data-testid="clear-filters-btn"
                  variant="ghost"
                  onClick={() => {
                    setSelectedModule("");
                    setSelectedTool("");
                    setActiveFilterType(null);
                  }}
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Sidebar */}
      <div className="flex">
        {/* Sidebar Filter */}
        {activeFilterType && (
          <aside className="w-64 lg:w-80 bg-white border-r border-slate-200 sticky top-[280px] sm:top-[260px] h-[calc(100vh-280px)] sm:h-[calc(100vh-260px)] overflow-y-auto shadow-lg z-30">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  {activeFilterType === 'module' ? (
                    <><ClipboardList className="h-5 w-5" /> Modules</>
                  ) : (
                    <><Wrench className="h-5 w-5" /> Tools</>
                  )}
                </h3>
                <Button
                  data-testid="close-sidebar-btn"
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveFilterType(null)}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <p className="text-sm text-slate-500 mb-4">
                Available in {selectedGrade}
              </p>

              <div className="space-y-2">
                {activeFilterType === 'module' ? (
                  gradeModules.length > 0 ? (
                    gradeModules.map((module) => (
                      <button
                        key={module}
                        data-testid={`module-item-${module.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => handleModuleClick(module)}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium border-2 ${
                          selectedModule === module
                            ? 'bg-blue-100 border-blue-500 text-blue-700'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                        style={{ transition: 'all 0.2s ease' }}
                      >
                        {module}
                      </button>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400 text-center py-8">No modules available</p>
                  )
                ) : (
                  gradeTools.length > 0 ? (
                    gradeTools.map((tool) => (
                      <button
                        key={tool}
                        data-testid={`tool-item-${tool.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => handleToolClick(tool)}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium border-2 ${
                          selectedTool === tool
                            ? 'bg-blue-100 border-blue-500 text-blue-700'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                        style={{ transition: 'all 0.2s ease' }}
                      >
                        {tool}
                      </button>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400 text-center py-8">No tools available</p>
                  )
                )}
              </div>
            </div>
          </aside>
        )}

        {/* Main Content Area */}
        <main className={`flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 ${activeFilterType ? 'max-w-5xl' : 'max-w-7xl mx-auto'}`}>
          {/* Results Count */}
          <div className="mb-4 sm:mb-6">
            <p className="text-base sm:text-lg text-slate-600">
              {loading ? "Loading..." : `${curriculum.length} item${curriculum.length === 1 ? '' : 's'} found in ${selectedGrade}`}
              {selectedModule && ` - ${selectedModule}`}
              {selectedTool && ` - ${selectedTool}`}
            </p>
          </div>

          {/* Curriculum Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-96 bg-white rounded-xl animate-pulse" />
              ))}
            </div>
          ) : curriculum.length === 0 ? (
            <div className="text-center py-16 sm:py-20">
              <BookOpen className="h-16 w-16 sm:h-20 sm:w-20 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-700 mb-2">No curriculum found</h3>
              <p className="text-base sm:text-lg text-slate-500">Try adjusting your filters or search term</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              {curriculum.map((item) => (
                <Card
                  key={item.id}
                  data-testid={`curriculum-card-${item.id}`}
                  onClick={() => setSelectedCurriculum(item)}
                  className="overflow-hidden cursor-pointer hover:shadow-2xl border-slate-200 rounded-xl bg-white group"
                  style={{
                    transform: 'translateZ(0)',
                    backfaceVisibility: 'hidden',
                    willChange: 'transform, box-shadow'
                  }}
                >
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110"
                      style={{ transition: 'transform 0.5s ease' }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                      <Badge className={`shadow-lg px-3 py-1 rounded-full text-sm ${
                        item.type === 'Project' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-blue-600 text-white'
                      }`}>
                        {item.type}
                      </Badge>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-slate-800 text-white shadow-lg px-3 py-1 rounded-full text-sm">
                        {item.grade}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg sm:text-xl line-clamp-2 text-slate-800">{item.name}</CardTitle>
                    <CardDescription className="line-clamp-2 text-slate-600 text-base">{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm sm:text-base">{item.sessions} session{item.sessions > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs sm:text-sm border-blue-300 text-blue-700 rounded-md px-2 py-1">
                        {item.tool}
                      </Badge>
                      <Badge variant="outline" className="text-xs sm:text-sm border-indigo-300 text-indigo-700 rounded-md px-2 py-1">
                        {item.module}
                      </Badge>
                    </div>
                    <div className="pt-2">
                      <Button
                        data-testid={`view-details-btn-${item.id}`}
                        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg py-2 sm:py-3 text-base shadow-md"
                        style={{ transition: 'background-color 0.3s ease' }}
                      >
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Detail Modal */}
      <Dialog open={!!selectedCurriculum} onOpenChange={() => setSelectedCurriculum(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl">
          {selectedCurriculum && (
            <>
              <DialogHeader>
                <div className="relative h-64 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-xl bg-gradient-to-br from-blue-100 to-indigo-100">
                  <img
                    src={selectedCurriculum.thumbnail}
                    alt={selectedCurriculum.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <DialogTitle className="text-2xl sm:text-3xl text-slate-800">{selectedCurriculum.name}</DialogTitle>
                <DialogDescription className="text-base sm:text-lg text-slate-600">
                  {selectedCurriculum.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Type</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.type}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Grade</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.grade}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Board</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.board}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Sessions</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.sessions} session{selectedCurriculum.sessions > 1 ? 's' : ''}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Tool</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.tool}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Module</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.module}</p>
                  </div>
                </div>

                {selectedCurriculum.concepts && selectedCurriculum.concepts.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-slate-500">Concepts Covered</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedCurriculum.concepts.map((concept, idx) => (
                        <Badge key={idx} className="bg-blue-100 text-blue-800 rounded-lg px-3 py-2 text-sm sm:text-base">
                          {concept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Toaster position="top-right" />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BoardSelection />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
