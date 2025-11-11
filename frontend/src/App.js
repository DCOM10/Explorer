import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Filter, BookOpen, Clock, Tag, GraduationCap, Wrench, ClipboardList } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [curriculum, setCurriculum] = useState([]);
  const [filters, setFilters] = useState({ grades: [], modules: [], tools: [], boards: [] });
  const [selectedFilters, setSelectedFilters] = useState({ grade: "", module: "", tool: "", board: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedCurriculum, setSelectedCurriculum] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchFilters();
    fetchCurriculum();
  }, []);

  useEffect(() => {
    fetchCurriculum();
  }, [selectedFilters, searchTerm]);

  const fetchFilters = async () => {
    try {
      const response = await axios.get(`${API}/filters`);
      setFilters(response.data);
    } catch (error) {
      console.error("Error fetching filters:", error);
      toast.error("Failed to load filters");
    }
  };

  const fetchCurriculum = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedFilters.grade) params.append("grade", selectedFilters.grade);
      if (selectedFilters.module) params.append("module", selectedFilters.module);
      if (selectedFilters.tool) params.append("tool", selectedFilters.tool);
      if (selectedFilters.board) params.append("board", selectedFilters.board);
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

  const handleFilterChange = (key, value) => {
    setSelectedFilters(prev => ({ ...prev, [key]: value === "all" ? "" : value }));
  };

  const clearFilters = () => {
    setSelectedFilters({ grade: "", module: "", tool: "", board: "" });
    setSearchTerm("");
  };

  const activeFilterCount = Object.values(selectedFilters).filter(v => v !== "").length + (searchTerm ? 1 : 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">ICT360</h1>
                <p className="text-sm sm:text-base text-slate-600">Curriculum Explorer</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-slate-400" />
              <Input
                data-testid="search-input"
                type="text"
                placeholder="Search curriculum..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 sm:pl-12 pr-4 py-2 sm:py-3 text-base sm:text-lg border-slate-200 focus:ring-2 focus:ring-blue-500 rounded-xl"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Filter Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4">
            <Button
              data-testid="toggle-filters-btn"
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2 border-slate-300 hover:bg-blue-50 rounded-lg px-4 py-2 sm:px-5 sm:py-3 text-base sm:text-lg"
            >
              <Filter className="h-4 w-4 sm:h-5 sm:w-5" />
              Filters
              {activeFilterCount > 0 && (
                <Badge className="ml-2 bg-blue-600 text-white rounded-full px-2 py-1">{activeFilterCount}</Badge>
              )}
            </Button>

            {activeFilterCount > 0 && (
              <Button
                data-testid="clear-filters-btn"
                variant="ghost"
                onClick={clearFilters}
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg text-base sm:text-lg"
              >
                Clear All
              </Button>
            )}
          </div>

          {/* Filter Dropdowns */}
          {showFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 bg-white rounded-xl shadow-md border border-slate-200">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Grade
                </label>
                <Select
                  value={selectedFilters.grade || "all"}
                  onValueChange={(value) => handleFilterChange("grade", value)}
                >
                  <SelectTrigger data-testid="grade-filter" className="rounded-lg text-base">
                    <SelectValue placeholder="All Grades" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Grades</SelectItem>
                    {filters.grades.map(grade => (
                      <SelectItem key={grade} value={grade}>{grade}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <ClipboardList className="h-4 w-4" />
                  Module
                </label>
                <Select
                  value={selectedFilters.module || "all"}
                  onValueChange={(value) => handleFilterChange("module", value)}
                >
                  <SelectTrigger data-testid="module-filter" className="rounded-lg text-base">
                    <SelectValue placeholder="All Modules" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Modules</SelectItem>
                    {filters.modules.map(module => (
                      <SelectItem key={module} value={module}>{module}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Wrench className="h-4 w-4" />
                  Tool
                </label>
                <Select
                  value={selectedFilters.tool || "all"}
                  onValueChange={(value) => handleFilterChange("tool", value)}
                >
                  <SelectTrigger data-testid="tool-filter" className="rounded-lg text-base">
                    <SelectValue placeholder="All Tools" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tools</SelectItem>
                    {filters.tools.map(tool => (
                      <SelectItem key={tool} value={tool}>{tool}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Board
                </label>
                <Select
                  value={selectedFilters.board || "all"}
                  onValueChange={(value) => handleFilterChange("board", value)}
                >
                  <SelectTrigger data-testid="board-filter" className="rounded-lg text-base">
                    <SelectValue placeholder="All Boards" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Boards</SelectItem>
                    {filters.boards.map(board => (
                      <SelectItem key={board} value={board}>{board}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4 sm:mb-6">
          <p className="text-base sm:text-lg text-slate-600">
            {loading ? "Loading..." : `${curriculum.length} curriculum ${curriculum.length === 1 ? 'item' : 'items'} found`}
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
                  />
                  <div className="absolute top-3 right-3 flex gap-2">
                    <Badge className="bg-blue-600 text-white shadow-lg px-3 py-1 rounded-full text-sm">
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
                    <span className="text-sm sm:text-base">{item.sessions} sessions</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-xs sm:text-sm border-blue-300 text-blue-700 rounded-md px-2 py-1">
                      {item.tool}
                    </Badge>
                    <Badge variant="outline" className="text-xs sm:text-sm border-indigo-300 text-indigo-700 rounded-md px-2 py-1">
                      {item.module}
                    </Badge>
                    <Badge variant="outline" className="text-xs sm:text-sm border-purple-300 text-purple-700 rounded-md px-2 py-1">
                      {item.board}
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
                    <p className="text-sm font-medium text-slate-500">Grade</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.grade}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Sessions</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.sessions} sessions</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Tool</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.tool}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Module</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.module}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500">Board</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">{selectedCurriculum.board}</p>
                  </div>
                </div>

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
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
