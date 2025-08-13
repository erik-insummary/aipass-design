import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { 
  Search, 
  Filter, 
  MoreHorizontal,
  ArrowUpDown,
  Download,
  Share2,
  Trash2,
  Eye
} from 'lucide-react';

interface ReportData {
  id: string;
  title: string;
  type: string;
  status: 'completed' | 'processing' | 'draft';
  createdAt: string;
  author: string;
  size: string;
  lastModified: string;
}

export function TableView() {
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data matching the table view from screenshots
  const reports: ReportData[] = [
    {
      id: '1',
      title: 'Q3 Financial Performance Analysis',
      type: 'Financial Report',
      status: 'completed',
      createdAt: '2025-08-10',
      author: 'John Doe',
      size: '2.4 MB',
      lastModified: '2 hours ago'
    },
    {
      id: '2',
      title: 'Market Research: Consumer Trends',
      type: 'Market Analysis',
      status: 'processing',
      createdAt: '2025-08-12',
      author: 'Jane Smith',
      size: '1.8 MB',
      lastModified: '1 day ago'
    },
    {
      id: '3',
      title: 'Product Development Roadmap',
      type: 'Product Report',
      status: 'draft',
      createdAt: '2025-08-13',
      author: 'Mike Johnson',
      size: '3.1 MB',
      lastModified: '3 hours ago'
    },
    {
      id: '4',
      title: 'Customer Satisfaction Survey Results',
      type: 'Customer Report',
      status: 'completed',
      createdAt: '2025-08-09',
      author: 'Sarah Wilson',
      size: '1.2 MB',
      lastModified: '5 hours ago'
    },
    {
      id: '5',
      title: 'Competitive Analysis Report',
      type: 'Market Analysis',
      status: 'completed',
      createdAt: '2025-08-08',
      author: 'David Brown',
      size: '4.2 MB',
      lastModified: '2 days ago'
    }
  ];

  const getStatusColor = (status: ReportData['status']) => {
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

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedReports(reports.map(r => r.id));
    } else {
      setSelectedReports([]);
    }
  };

  const handleSelectReport = (reportId: string, checked: boolean) => {
    if (checked) {
      setSelectedReports(prev => [...prev, reportId]);
    } else {
      setSelectedReports(prev => prev.filter(id => id !== reportId));
    }
  };

  const filteredReports = reports.filter(report =>
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Reports</h1>
          <p className="text-muted-foreground">
            {filteredReports.length} of {reports.length} reports
          </p>
        </div>
        <div className="flex items-center gap-3">
          {selectedReports.length > 0 && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {selectedReports.length} selected
              </Badge>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-input-background"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
        <Button variant="outline" size="sm">
          <ArrowUpDown className="w-4 h-4 mr-2" />
          Sort
        </Button>
      </div>

      {/* Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedReports.length === reports.length}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Last Modified</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports.map((report) => (
              <TableRow key={report.id} className="hover:bg-muted/50">
                <TableCell>
                  <Checkbox
                    checked={selectedReports.includes(report.id)}
                    onCheckedChange={(checked) => handleSelectReport(report.id, checked as boolean)}
                  />
                </TableCell>
                <TableCell>
                  <div className="font-medium">{report.title}</div>
                </TableCell>
                <TableCell>
                  <div className="text-muted-foreground">{report.type}</div>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(report.status)}>
                    {report.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="text-muted-foreground">{report.author}</div>
                </TableCell>
                <TableCell>
                  <div className="text-muted-foreground">{report.createdAt}</div>
                </TableCell>
                <TableCell>
                  <div className="text-muted-foreground">{report.size}</div>
                </TableCell>
                <TableCell>
                  <div className="text-muted-foreground">{report.lastModified}</div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Empty state */}
      {filteredReports.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No reports found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria or clear the search filter
          </p>
          <Button variant="outline" className="mt-4" onClick={() => setSearchQuery('')}>
            Clear Search
          </Button>
        </div>
      )}
    </div>
  );
}