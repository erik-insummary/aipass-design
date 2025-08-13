import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  Plus, 
  MoreHorizontal, 
  FolderOpen,
  FileText,
  Calendar,
  User,
  Filter,
  Search,
  Settings
} from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'draft';
  createdAt: string;
  lastModified: string;
  author: string;
  inputFiles: number;
  outputsGenerated: number;
  templateVersion: string;
}

interface ProjectsViewProps {
  onSelectProject?: (projectId: string) => void;
}

export function ProjectsView({ onSelectProject }: ProjectsViewProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock projects data
  const projects: Project[] = [
    {
      id: '1',
      name: 'Financial Analysis Q3',
      description: 'Quarterly financial performance analysis with automated reporting',
      status: 'active',
      createdAt: '2025-08-01',
      lastModified: '2 hours ago',
      author: 'John Doe',
      inputFiles: 15,
      outputsGenerated: 12,
      templateVersion: 'v2.1'
    },
    {
      id: '2',
      name: 'Market Research Report',
      description: 'Comprehensive market analysis and consumer trend reporting',
      status: 'draft',
      createdAt: '2025-08-05',
      lastModified: '1 day ago',
      author: 'Jane Smith',
      inputFiles: 8,
      outputsGenerated: 3,
      templateVersion: 'v1.0'
    },
    {
      id: '3',
      name: 'Customer Analysis',
      description: 'Customer feedback analysis and satisfaction reporting',
      status: 'completed',
      createdAt: '2025-07-28',
      lastModified: '3 days ago',
      author: 'Mike Johnson',
      inputFiles: 22,
      outputsGenerated: 8,
      templateVersion: 'v1.5'
    },
    {
      id: '4',
      name: 'Product Development Review',
      description: 'Product development milestone tracking and reporting',
      status: 'active',
      createdAt: '2025-08-10',
      lastModified: '5 hours ago',
      author: 'Sarah Wilson',
      inputFiles: 12,
      outputsGenerated: 6,
      templateVersion: 'v1.2'
    }
  ];

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Projects</h1>
          <p className="text-muted-foreground">Manage your AI-powered document generation projects</p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Project Name</Label>
                <Input id="name" placeholder="Enter project name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe your project..."
                  rows={3}
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateModalOpen(false)}>
                  Create Project
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-input-background"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card 
            key={project.id} 
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSelectProject?.(project.id)}
          >
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <FolderOpen className="w-5 h-5 text-muted-foreground" />
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </div>
                <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
              <div>
                <CardTitle className="text-lg">{project.name}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Input Files</p>
                    <p className="font-medium">{project.inputFiles}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Outputs</p>
                    <p className="font-medium">{project.outputsGenerated}</p>
                  </div>
                </div>

                {/* Template Version */}
                <div className="text-sm">
                  <p className="text-muted-foreground">Output Version</p>
                  <p className="font-medium">{project.templateVersion}</p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {project.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {project.lastModified}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No projects found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your search criteria or create a new project
          </p>
          <Button onClick={() => setSearchQuery('')}>
            Clear Search
          </Button>
        </div>
      )}

      {/* Empty State for no projects */}
      {projects.length === 0 && (
        <div className="text-center py-12">
          <FolderOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No projects yet</h3>
          <p className="text-muted-foreground mb-6">Create your first project to get started with AI-powered document generation</p>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Project
          </Button>
        </div>
      )}
    </div>
  );
}