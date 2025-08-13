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
  FileText,
  Edit,
  Search,
  Filter,
  Copy,
  Trash2,
  Eye
} from 'lucide-react';

interface Template {
  id: string;
  name: string;
  outputType: string;
  description: string;
  lastModified: string;
  author: string;
  isActive: boolean;
  usageCount: number;
}

interface TemplatesViewProps {
  onSelectTemplate?: (templateId: string) => void;
}

export function TemplatesView({ onSelectTemplate }: TemplatesViewProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock templates data organized by output type
  const templates: Template[] = [
    {
      id: '1',
      name: 'Standard Investment Memo',
      outputType: 'Investment Memo',
      description: 'Comprehensive investment analysis and recommendation template',
      lastModified: '2025-08-13',
      author: 'John Doe',
      isActive: true,
      usageCount: 24
    },
    {
      id: '2',
      name: 'Growth Investment Memo',
      outputType: 'Investment Memo',
      description: 'Focused on growth companies and expansion opportunities',
      lastModified: '2025-08-10',
      author: 'Jane Smith',
      isActive: true,
      usageCount: 18
    },
    {
      id: '3',
      name: 'Quarterly Financial Report',
      outputType: 'Financial Report',
      description: 'Standard quarterly financial performance analysis',
      lastModified: '2025-08-12',
      author: 'Mike Johnson',
      isActive: true,
      usageCount: 32
    },
    {
      id: '4',
      name: 'Annual Financial Summary',
      outputType: 'Financial Report',
      description: 'Comprehensive annual financial review and analysis',
      lastModified: '2025-08-05',
      author: 'Sarah Wilson',
      isActive: false,
      usageCount: 12
    },
    {
      id: '5',
      name: 'Market Analysis Standard',
      outputType: 'Market Analysis',
      description: 'Market trends, competitive analysis, and opportunities',
      lastModified: '2025-08-11',
      author: 'David Brown',
      isActive: true,
      usageCount: 19
    },
    {
      id: '6',
      name: 'Due Diligence Report',
      outputType: 'Due Diligence',
      description: 'Comprehensive due diligence analysis template',
      lastModified: '2025-08-08',
      author: 'Emily Chen',
      isActive: true,
      usageCount: 15
    }
  ];

  const outputTypes = [...new Set(templates.map(t => t.outputType))];

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.outputType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTemplatesByOutputType = (outputType: string) => {
    return filteredTemplates.filter(t => t.outputType === outputType);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Templates</h1>
          <p className="text-muted-foreground">Manage templates for different output types</p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Template
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>Create New Template</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Template Name</Label>
                <Input id="name" placeholder="Enter template name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="outputType">Output Type</Label>
                <Input id="outputType" placeholder="e.g., Investment Memo, Financial Report" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe the template's purpose..."
                  rows={3}
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateModalOpen(false)}>
                  Create Template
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
            placeholder="Search templates..."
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

      {/* Templates by Output Type */}
      <div className="space-y-8">
        {outputTypes.map((outputType) => {
          const typeTemplates = getTemplatesByOutputType(outputType);
          if (typeTemplates.length === 0) return null;

          return (
            <div key={outputType} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-semibold">{outputType}</h2>
                  <Badge variant="secondary">
                    {typeTemplates.length} template{typeTemplates.length !== 1 ? 's' : ''}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {typeTemplates.map((template) => (
                  <Card 
                    key={template.id} 
                    className="hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => onSelectTemplate?.(template.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-5 h-5 text-muted-foreground" />
                          <Badge 
                            variant={template.isActive ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {template.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                      <div>
                        <CardTitle className="text-base">{template.name}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {template.description}
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        {/* Usage Stats */}
                        <div className="text-sm">
                          <p className="text-muted-foreground">Usage</p>
                          <p className="font-medium">{template.usageCount} projects</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectTemplate?.(template.id);
                            }}
                          >
                            <Edit className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Eye className="w-3 h-3" />
                          </Button>
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                          <span>{template.author}</span>
                          <span>{template.lastModified}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Add New Template Card for each output type */}
                <Card className="border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors cursor-pointer">
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full min-h-[200px]">
                    <Plus className="w-8 h-8 text-muted-foreground mb-2" />
                    <p className="text-sm font-medium mb-1">New {outputType} Template</p>
                    <p className="text-xs text-muted-foreground">
                      Create a new template for this output type
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No templates found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your search criteria or create a new template
          </p>
          <Button onClick={() => setSearchQuery('')}>
            Clear Search
          </Button>
        </div>
      )}

      {/* Empty State for no templates */}
      {templates.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No templates yet</h3>
          <p className="text-muted-foreground mb-6">
            Create your first template to get started with standardized outputs
          </p>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Template
          </Button>
        </div>
      )}
    </div>
  );
}