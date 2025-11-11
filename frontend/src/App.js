import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Filter, BookOpen, Clock, ArrowLeft, Layers, X, Wrench, ClipboardList, GraduationCap, Menu, Home, Calendar } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Helper function to generate placeholder thumbnails
const getPlaceholderImage = (id) => {
  const colors = [
    'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1509966756634-9c23dd6e6815?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=300&fit=crop'
  ];
  // Use a simple hash of the id to consistently assign colors
  const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
};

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
    <div className="min-h-screen relative overflow-hidden bg-slate-900">
      {/* Background Image with 60% opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/background-vr-classroom.png)',
          opacity: 0.6
        }}
      ></div>
      
      {/* Overlay gradient for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/30 to-slate-900/60"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navbar */}
        <nav className="shadow-md h-16 relative" style={{ backgroundColor: '#182750' }}>
          <div className="max-w-7xl mx-auto px-4 h-full">
            <div className="flex items-center justify-between h-full">
              {/* Hamburger Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover:bg-white/10" data-testid="hamburger-menu-btn">
                    <Menu className="h-6 w-6 text-white" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64">
                  <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-2 mt-6">
                    <Button 
                      variant="ghost" 
                      className="justify-start gap-3 text-base py-6"
                      onClick={() => navigate('/')}
                      data-testid="menu-home-btn"
                    >
                      <Home className="h-5 w-5" />
                      Home
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="justify-start gap-3 text-base py-6"
                      onClick={() => toast.info("Book Demo feature coming soon!")}
                      data-testid="menu-book-demo-btn"
                    >
                      <Calendar className="h-5 w-5" />
                      Book Demo
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>

              {/* Center Logo */}
              <div 
                onClick={() => navigate('/')}
                className="absolute left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl px-6 py-3 flex flex-col items-center top-0 cursor-pointer hover:shadow-2xl transition-shadow"
                data-testid="navbar-logo-btn"
              >
                <img 
                  src="/ict360-logo.png" 
                  alt="ICT360" 
                  className="h-12 w-auto object-contain mb-1"
                />
                <p className="text-xs text-slate-600 font-medium">TechED Ecosystem</p>
              </div>

              {/* Right side spacer */}
              <div className="w-10"></div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-4 pt-20 pb-8">
          <div className="text-center mb-6">
            <div className="bg-[#1e40af] rounded-xl px-4 py-2 inline-block shadow-lg">
              <h2 className="text-base lg:text-lg font-medium text-white">
                Select and Explore the ICT Curriculum Aligned with Your National Education Board / Standards.
              </h2>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-52 w-52 bg-white/10 rounded-2xl animate-pulse mx-auto" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
              {sortedBoards.map((board) => {
                const data = boardData[board] || boardData["ICT360"];
                return (
                  <div
                    key={board}
                    data-testid={`board-card-${board.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => navigate(`/curriculum?board=${encodeURIComponent(board)}`)}
                    className="cursor-pointer group mx-auto"
                    style={{
                      transform: 'translateZ(0)',
                      backfaceVisibility: 'hidden'
                    }}
                  >
                    <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl flex flex-col h-52 w-52" style={{ transition: 'all 0.3s ease' }}>
                      {/* Board Label */}
                      <div className="relative">
                        <div 
                          className="text-center py-1 px-3 rounded-br-2xl inline-block"
                          style={{ backgroundColor: data.color }}
                        >
                          <h3 className="text-sm font-bold text-white">{data.label}</h3>
                        </div>
                      </div>

                      {/* Logo Area */}
                      <div className="flex-1 flex items-center justify-center py-2 px-2">
                        {board === 'ICT360' && (
                          <img 
                            src="/ict360-card-logo.png" 
                            alt="ICT360 Logo"
                            className="w-24 h-24 object-contain group-hover:scale-110"
                            style={{ transition: 'transform 0.3s ease' }}
                          />
                        )}
                        {board === 'CBSE' && (
                          <img 
                            src="/cbse-logo.png" 
                            alt="CBSE Logo"
                            className="w-20 h-20 object-contain group-hover:scale-110"
                            style={{ transition: 'transform 0.3s ease' }}
                          />
                        )}
                        {board === 'CAMBRIDGE' && (
                          <img 
                            src="/cambridge-logo.png" 
                            alt="Cambridge Logo"
                            className="w-20 h-20 object-contain group-hover:scale-110"
                            style={{ transition: 'transform 0.3s ease' }}
                          />
                        )}
                        {board === 'STATE BOARD' && (
                          <img 
                            src="/state-logo.png" 
                            alt="State Board Logo"
                            className="w-full h-20 object-contain group-hover:scale-110 px-2"
                            style={{ transition: 'transform 0.3s ease' }}
                          />
                        )}
                        {!['CBSE', 'CAMBRIDGE', 'STATE BOARD', 'ICT360'].includes(board) && (
                          <div 
                            className="w-20 h-20 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110"
                            style={{ 
                              backgroundColor: data.bgColor,
                              transition: 'transform 0.3s ease'
                            }}
                          >
                            <GraduationCap className="h-12 w-12 text-white" />
                          </div>
                        )}
                      </div>

                      {/* Description */}
                      <div className="px-2 pb-2 text-center">
                        <p className="text-xs text-slate-600 leading-tight line-clamp-3">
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
    <div className="min-h-screen relative overflow-hidden bg-slate-900">
      {/* Background Image with 60% opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/background-vr-classroom.png)',
          opacity: 0.6
        }}
      ></div>
      
      {/* Overlay gradient for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/30 to-slate-900/60"></div>
      
      <div className="relative z-10">
      {/* Navbar */}
      <nav className="border-b border-slate-700 sticky top-0 z-40 shadow-md h-16 relative" style={{ backgroundColor: '#182750' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Left side - Hamburger and Board name */}
            <div className="flex items-center gap-3">
              {/* Hamburger Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover:bg-white/10" data-testid="hamburger-menu-btn">
                    <Menu className="h-6 w-6 text-white" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64">
                  <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-2 mt-6">
                    <Button 
                      variant="ghost" 
                      className="justify-start gap-3 text-base py-6"
                      onClick={() => navigate('/')}
                      data-testid="menu-home-btn"
                    >
                      <Home className="h-5 w-5" />
                      Home
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="justify-start gap-3 text-base py-6"
                      onClick={() => toast.info("Book Demo feature coming soon!")}
                      data-testid="menu-book-demo-btn"
                    >
                      <Calendar className="h-5 w-5" />
                      Book Demo
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>

              {/* Board name */}
              <div>
                <h1 className="text-lg font-bold text-white">{boardParam} Curriculum</h1>
              </div>
            </div>
            
            {/* Center - Logo */}
            <div 
              onClick={() => navigate('/')}
              className="absolute left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl px-6 py-3 flex flex-col items-center top-0 cursor-pointer hover:shadow-2xl transition-shadow"
              data-testid="navbar-logo-btn"
            >
              <img 
                src="/ict360-logo.png" 
                alt="ICT360" 
                className="h-12 w-auto object-contain mb-1"
              />
              <p className="text-xs text-slate-600 font-medium">TechED Ecosystem</p>
            </div>
            
            {/* Right side - Search */}
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white" />
              <Input
                data-testid="search-input"
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border-white/20 bg-white/10 text-white placeholder:text-white/70 focus:ring-2 focus:ring-white/30 rounded-lg w-full"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Filters Section */}
      <div className="border-b border-white/20 shadow-sm pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col gap-4">
            {/* Back button */}
            <div>
              <Button
                data-testid="back-to-boards-btn"
                variant="ghost"
                onClick={() => navigate('/')}
                className="gap-2 hover:bg-white/10 rounded-lg px-2 py-2 text-white"
              >
                <ArrowLeft className="h-5 w-5 text-white" />
                <span className="hidden sm:inline text-white">Back</span>
              </Button>
            </div>

            {/* Grade Tabs */}
            <div className="overflow-x-auto scrollbar-hide">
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
                className={`gap-2 rounded-lg px-4 py-2 ${activeFilterType === 'module' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}
              >
                <ClipboardList className="h-4 w-4" />
                Modules
              </Button>

              <Button
                data-testid="tool-filter-btn"
                variant={activeFilterType === 'tool' ? 'default' : 'outline'}
                onClick={() => toggleFilterType('tool')}
                className={`gap-2 rounded-lg px-4 py-2 ${activeFilterType === 'tool' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}
              >
                <Wrench className="h-4 w-4" />
                Tools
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
                  className="text-blue-600 hover:text-blue-700 bg-white hover:bg-slate-50 rounded-lg border border-slate-300"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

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
        <main className={`flex-1 py-6 sm:py-8 ${activeFilterType ? 'px-4 sm:px-6 max-w-6xl' : 'px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto'}`}>
          {/* Results Count */}
          <div className="mb-4 sm:mb-6">
            <p className="text-base sm:text-lg text-white font-medium">
              {loading ? "Loading..." : `${curriculum.length} item${curriculum.length === 1 ? '' : 's'} found in ${selectedGrade}`}
              {selectedModule && ` - ${selectedModule}`}
              {selectedTool && ` - ${selectedTool}`}
            </p>
          </div>

          {/* Curriculum Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-80 bg-white rounded-xl animate-pulse" />
              ))}
            </div>
          ) : curriculum.length === 0 ? (
            <div className="text-center py-16 sm:py-20">
              <BookOpen className="h-16 w-16 sm:h-20 sm:w-20 text-white/50 mx-auto mb-4" />
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">No curriculum found</h3>
              <p className="text-base sm:text-lg text-white/80">Try adjusting your filters or search term</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
              {curriculum.map((item) => (
                <Card
                  key={item.id}
                  data-testid={`curriculum-card-${item.id}`}
                  onClick={() => setSelectedCurriculum(item)}
                  className="overflow-hidden cursor-pointer hover:shadow-xl border-slate-200 rounded-lg bg-white group flex flex-col"
                  style={{
                    transform: 'translateZ(0)',
                    backfaceVisibility: 'hidden',
                    willChange: 'transform, box-shadow'
                  }}
                >
                  <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100 flex-shrink-0">
                    <img
                      src={getPlaceholderImage(item.id)}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110"
                      style={{ transition: 'transform 0.5s ease' }}
                      onError={(e) => {
                        e.target.style.backgroundColor = '#3b82f6';
                      }}
                    />
                  </div>
                  <CardContent className="p-3 flex flex-col h-full">
                    {/* Project Name */}
                    <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 mb-2">{item.name}</h3>
                    
                    {/* Concepts - Fixed to 2 lines */}
                    <div className="text-xs text-slate-700 line-clamp-2 mb-2 flex-grow">
                      {item.concepts && item.concepts.length > 0 ? (
                        <>
                          {item.concepts.slice(0, 5).join(', ')}
                          {item.concepts.length > 5 && `, +${item.concepts.length - 5} more`}
                        </>
                      ) : (
                        <span className="text-slate-400">No concepts listed</span>
                      )}
                    </div>
                    
                    {/* Sessions */}
                    <div className="flex items-center gap-1 text-slate-600 mb-2">
                      <Clock className="h-3 w-3" />
                      <span className="text-xs">{item.sessions} session{item.sessions > 1 ? 's' : ''}</span>
                    </div>
                    
                    {/* View Details Button */}
                    <Button
                      data-testid={`view-details-btn-${item.id}`}
                      className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-md py-1.5 text-xs shadow-sm mt-auto"
                      style={{ transition: 'background-color 0.3s ease' }}
                    >
                      View Details
                    </Button>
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
