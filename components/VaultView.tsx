import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { 
  Search, 
  Filter, 
  MoreHorizontal,
  FolderOpen,
  Folder,
  FileText,
  Upload,
  Download,
  Share2,
  Trash2,
  ArrowLeft,
  Plus,
  File,
  Archive
} from 'lucide-react';

interface VaultFile {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  modifiedAt: string;
  path: string;
}

interface VaultViewProps {
  onSelectFile?: (file: VaultFile) => void;
}

export function VaultView({ onSelectFile }: VaultViewProps) {
  const [currentPath, setCurrentPath] = useState('/');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock vault structure
  const vaultStructure: { [key: string]: VaultFile[] } = {
    '/': [
      { id: '1', name: 'Financial Analysis Q3', type: 'folder', modifiedAt: '2 hours ago', path: '/financial-analysis-q3' },
      { id: '2', name: 'Market Research Report', type: 'folder', modifiedAt: '1 day ago', path: '/market-research-report' },
      { id: '3', name: 'Customer Analysis', type: 'folder', modifiedAt: '3 days ago', path: '/customer-analysis' },
      { id: '4', name: 'Product Development Review', type: 'folder', modifiedAt: '5 hours ago', path: '/product-development-review' }
    ],
    '/financial-analysis-q3': [
      { id: '11', name: 'INPUTS', type: 'folder', modifiedAt: '3 hours ago', path: '/financial-analysis-q3/inputs' },
      { id: '13', name: 'OUTPUTS', type: 'folder', modifiedAt: '1 hour ago', path: '/financial-analysis-q3/outputs' }
    ],
    '/financial-analysis-q3/inputs': [
      { id: '21', name: 'financial_data_q3.xlsx', type: 'file', size: '2.4 MB', modifiedAt: '2025-08-10', path: '/financial-analysis-q3/inputs/financial_data_q3.xlsx' },
      { id: '22', name: 'market_analysis.pdf', type: 'file', size: '1.8 MB', modifiedAt: '2025-08-09', path: '/financial-analysis-q3/inputs/market_analysis.pdf' },
      { id: '23', name: 'revenue_breakdown.csv', type: 'file', size: '0.5 MB', modifiedAt: '2025-08-08', path: '/financial-analysis-q3/inputs/revenue_breakdown.csv' },
      { id: '24', name: 'competitor_data.json', type: 'file', size: '0.3 MB', modifiedAt: '2025-08-07', path: '/financial-analysis-q3/inputs/competitor_data.json' }
    ],
    '/financial-analysis-q3/output-templates': [
      { id: '31', name: 'financial_report_template.md', type: 'file', size: '12 KB', modifiedAt: '2025-08-13', path: '/financial-analysis-q3/output-templates/financial_report_template.md' },
      { id: '32', name: 'executive_summary_template.md', type: 'file', size: '5 KB', modifiedAt: '2025-08-10', path: '/financial-analysis-q3/output-templates/executive_summary_template.md' },
      { id: '33', name: 'charts_template.html', type: 'file', size: '8 KB', modifiedAt: '2025-08-05', path: '/financial-analysis-q3/output-templates/charts_template.html' }
    ],
    '/financial-analysis-q3/outputs': [
      { id: '41', name: 'Q3_Financial_Report_v2.1.pdf', type: 'file', size: '3.2 MB', modifiedAt: '2025-08-13', path: '/financial-analysis-q3/outputs/Q3_Financial_Report_v2.1.pdf' },
      { id: '42', name: 'Q3_Financial_Report_v2.0.pdf', type: 'file', size: '3.1 MB', modifiedAt: '2025-08-10', path: '/financial-analysis-q3/outputs/Q3_Financial_Report_v2.0.pdf' },
      { id: '43', name: 'Executive_Summary_Q3.docx', type: 'file', size: '0.8 MB', modifiedAt: '2025-08-12', path: '/financial-analysis-q3/outputs/Executive_Summary_Q3.docx' },
      { id: '44', name: 'Financial_Charts_Q3.html', type: 'file', size: '1.2 MB', modifiedAt: '2025-08-11', path: '/financial-analysis-q3/outputs/Financial_Charts_Q3.html' }
    ],
    '/market-research-report': [
      { id: '51', name: 'INPUTS', type: 'folder', modifiedAt: '2 days ago', path: '/market-research-report/inputs' },
      { id: '53', name: 'OUTPUTS', type: 'folder', modifiedAt: '1 day ago', path: '/market-research-report/outputs' }
    ]
  };

  const currentFiles = vaultStructure[currentPath] || [];
  
  const filteredFiles = currentFiles.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getFileIcon = (file: VaultFile) => {
    if (file.type === 'folder') {
      // Special styling for standard folders
      if (['INPUTS', 'OUTPUT_TEMPLATES', 'OUTPUTS'].includes(file.name)) {
        return <Archive className="w-5 h-5 text-blue-500" />;
      }
      return <FolderOpen className="w-5 h-5 text-yellow-500" />;
    }
    
    // File type icons based on extension
    const ext = file.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf':
        return <FileText className="w-5 h-5 text-red-500" />;
      case 'xlsx':
      case 'csv':
        return <FileText className="w-5 h-5 text-green-500" />;
      case 'md':
        return <FileText className="w-5 h-5 text-blue-500" />;
      case 'html':
        return <FileText className="w-5 h-5 text-orange-500" />;
      case 'docx':
        return <FileText className="w-5 h-5 text-blue-600" />;
      case 'json':
        return <FileText className="w-5 h-5 text-yellow-600" />;
      default:
        return <File className="w-5 h-5 text-gray-500" />;
    }
  };

  const getBreadcrumbs = () => {
    const parts = currentPath.split('/').filter(Boolean);
    const breadcrumbs = [{ name: 'Vault', path: '/' }];
    
    let currentBreadcrumbPath = '/';
    parts.forEach(part => {
      currentBreadcrumbPath += (currentBreadcrumbPath === '/' ? '' : '/') + part;
      breadcrumbs.push({
        name: part.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        path: currentBreadcrumbPath
      });
    });
    
    return breadcrumbs;
  };

  const handleNavigate = (file: VaultFile) => {
    if (file.type === 'folder') {
      setCurrentPath(file.path);
    } else {
      onSelectFile?.(file);
    }
  };

  const handleBreadcrumbClick = (path: string) => {
    setCurrentPath(path);
  };

  const getFolderTypeDescription = (folderName: string) => {
    switch (folderName) {
      case 'INPUTS':
        return 'Source files and data for processing';
      case 'OUTPUT_TEMPLATES':
        return 'Templates used to generate outputs';
      case 'OUTPUTS':
        return 'Generated documents and reports';
      default:
        return '';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Vault</h1>
          <p className="text-muted-foreground">Organize and manage your project files</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Upload Files
          </Button>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            New Folder
          </Button>
        </div>
      </div>

      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-sm">
        {getBreadcrumbs().map((crumb, index) => (
          <div key={crumb.path} className="flex items-center gap-2">
            {index > 0 && <span className="text-muted-foreground">/</span>}
            <button
              onClick={() => handleBreadcrumbClick(crumb.path)}
              className={`hover:text-primary transition-colors ${
                crumb.path === currentPath ? 'text-primary font-medium' : 'text-muted-foreground'
              }`}
            >
              {crumb.name}
            </button>
          </div>
        ))}
      </div>

      {/* Search and Actions */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search files and folders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-input-background"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
        {currentPath !== '/' && (
          <Button variant="outline" size="sm" onClick={() => handleBreadcrumbClick('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Vault
          </Button>
        )}
      </div>

      {/* File Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredFiles.map((file) => (
          <Card
            key={file.id}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleNavigate(file)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getFileIcon(file)}
                  {file.type === 'folder' && ['INPUTS', 'OUTPUT_TEMPLATES', 'OUTPUTS'].includes(file.name) && (
                    <Badge variant="secondary" className="text-xs">
                      Standard
                    </Badge>
                  )}
                </div>
                <Button variant="ghost" size="sm" onClick={(e) => {
                  e.stopPropagation();
                }}>
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-2">
                <h3 className="font-medium text-sm line-clamp-2">{file.name}</h3>
                
                {file.type === 'folder' && getFolderTypeDescription(file.name) && (
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {getFolderTypeDescription(file.name)}
                  </p>
                )}
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{file.size || 'Folder'}</span>
                  <span>{file.modifiedAt}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredFiles.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No files found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your search criteria
          </p>
          <Button onClick={() => setSearchQuery('')}>
            Clear Search
          </Button>
        </div>
      )}

      {/* Empty Folder State */}
      {filteredFiles.length === 0 && !searchQuery && currentFiles.length === 0 && (
        <div className="text-center py-12">
          <FolderOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Empty folder</h3>
          <p className="text-muted-foreground mb-6">
            This folder doesn't contain any files or subfolders yet
          </p>
          <div className="flex gap-3 justify-center">
            <Button>
              <Upload className="w-4 h-4 mr-2" />
              Upload Files
            </Button>
            <Button variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              New Folder
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}