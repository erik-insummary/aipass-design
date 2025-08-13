import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { TableView } from './TableView';
import { 
  Plus, 
  MoreHorizontal, 
  Filter,
  FileText,
  Calendar,
  User,
  Tag,
  Grid3X3,
  List
} from 'lucide-react';

interface Report {
  id: string;
  title: string;
  type: string;
  status: 'completed' | 'processing' | 'draft';
  createdAt: string;
  author: string;
  tags: string[];
}

interface ReportsViewProps {
  onSelectReport?: (reportId: string) => void;
}

export function ReportsView({ onSelectReport }: ReportsViewProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Mock data based on screenshots
  const reports: Report[] = [
    {
      id: '1',
      title: 'Quarterly Financial Analysis',
      type: 'Financial Report',
      status: 'completed',
      createdAt: '2025-08-10',
      author: 'John Doe',
      tags: ['Q3', 'Finance', 'Analysis']
    },
    {
      id: '2',
      title: 'Market Research Summary',
      type: 'Market Analysis',
      status: 'processing',
      createdAt: '2025-08-12',
      author: 'Jane Smith',
      tags: ['Market', 'Research']
    },
    {
      id: '3',
      title: 'Product Development Report',
      type: 'Product Report',
      status: 'draft',
      createdAt: '2025-08-13',
      author: 'Mike Johnson',
      tags: ['Product', 'Development']
    },
    {
      id: '4',
      title: 'Customer Feedback Analysis',
      type: 'Customer Report',
      status: 'completed',
      createdAt: '2025-08-09',
      author: 'Sarah Wilson',
      tags: ['Customer', 'Feedback']
    }
  ];

  const getStatusColor = (status: Report['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (viewMode === 'table') {
    return <TableView />;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">My Reports</h1>
          <p className="text-muted-foreground">Manage and view your AI-generated reports</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center border rounded-lg p-1">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('table')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create New Report
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Create New Report</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Report Title</Label>
                  <Input id="title" placeholder="Enter report title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Report Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="financial">Financial Report</SelectItem>
                      <SelectItem value="market">Market Analysis</SelectItem>
                      <SelectItem value="product">Product Report</SelectItem>
                      <SelectItem value="customer">Customer Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Describe what you want the AI to analyze..."
                    rows={4}
                  />
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsCreateModalOpen(false)}>
                    Create Report
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <Card 
            key={report.id} 
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSelectReport?.(report.id)}
          >
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                    <Badge className={getStatusColor(report.status)}>
                      {report.status}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="font-medium line-clamp-2">{report.title}</h3>
                  <p className="text-sm text-muted-foreground">{report.type}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {report.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {report.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {report.createdAt}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State for new users */}
      {reports.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No reports yet</h3>
          <p className="text-muted-foreground mb-6">Create your first AI-powered report to get started</p>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Report
          </Button>
        </div>
      )}
    </div>
  );
}