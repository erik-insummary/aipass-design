import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { TipTapEditor } from './TipTapEditor';
import { 
  ArrowLeft, 
  Upload, 
  Save, 
  Download, 
  Share2, 
  MoreHorizontal,
  FileText,
  Calendar,
  User,
  Clock,
  Eye,
  Edit,
  History,
  Play,
  FolderOpen,
  File,
  Plus
} from 'lucide-react';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
}

export function ProjectDetailView({ projectId, onBack }: ProjectDetailProps) {
  const [activeTab, setActiveTab] = useState('inputs');
  const [editorContent, setEditorContent] = useState(`
    <h1>Financial Analysis Q3 Report</h1>
    
    <h2>Executive Summary</h2>
    <p>This report provides a comprehensive analysis of our Q3 financial performance, highlighting key achievements and areas for improvement. The quarter demonstrated strong growth across multiple metrics, with particular strength in our core business segments.</p>
    
    <h2>Key Findings</h2>
    <ul>
      <li>Revenue increased by 23% compared to Q2</li>
      <li>Operating expenses were reduced by 8%</li>
      <li>Market share expanded in key segments</li>
      <li>Customer acquisition costs decreased by 15%</li>
    </ul>
    
    <h2>Financial Performance</h2>
    <p>The third quarter showed exceptional performance across all major financial indicators:</p>
    
    <blockquote>
      <p>"This quarter represents one of our strongest performances to date, with balanced growth across all business units." - CFO Statement</p>
    </blockquote>
    
    <h3>Revenue Analysis</h3>
    <p>Total revenue for Q3 reached $12.5M, representing a 40% year-over-year increase. This growth was driven primarily by:</p>
    <ol>
      <li>Expansion into new markets</li>
      <li>Increased customer retention rates</li>
      <li>Premium service tier adoption</li>
    </ol>
    
    <h2>Recommendations</h2>
    <p>Based on the analysis, we recommend the following strategic initiatives:</p>
    <ul>
      <li>Continue investment in high-performing segments</li>
      <li>Optimize operational efficiency in underperforming areas</li>
      <li>Explore new market opportunities in adjacent sectors</li>
    </ul>
  `);

  // Mock project data
  const project = {
    id: projectId,
    name: 'Financial Analysis Q3',
    description: 'Quarterly financial performance analysis with automated reporting',
    status: 'active',
    createdAt: '2025-08-01',
    lastModified: '2 hours ago',
    author: 'John Doe',
    outputVersion: 'v2.1'
  };

  const inputFiles = [
    { id: '1', name: 'financial_data_q3.xlsx', type: 'Excel', size: '2.4 MB', uploadedAt: '2025-08-10' },
    { id: '2', name: 'market_analysis.pdf', type: 'PDF', size: '1.8 MB', uploadedAt: '2025-08-09' },
    { id: '3', name: 'revenue_breakdown.csv', type: 'CSV', size: '0.5 MB', uploadedAt: '2025-08-08' },
    { id: '4', name: 'competitor_data.json', type: 'JSON', size: '0.3 MB', uploadedAt: '2025-08-07' }
  ];

  const outputVersionHistory = [
    { version: 'v2.1', date: '2025-08-13', author: 'John Doe', changes: 'Added risk assessment section and updated financial projections', status: 'current' },
    { version: 'v2.0', date: '2025-08-10', author: 'John Doe', changes: 'Restructured executive summary and improved data visualizations', status: 'previous' },
    { version: 'v1.5', date: '2025-08-05', author: 'Jane Smith', changes: 'Enhanced competitive analysis and market positioning', status: 'previous' },
    { version: 'v1.0', date: '2025-08-01', author: 'John Doe', changes: 'Initial output generation with comprehensive financial analysis', status: 'previous' }
  ];

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'excel':
      case 'csv':
        return '📊';
      case 'pdf':
        return '📄';
      case 'json':
        return '📋';
      default:
        return '📁';
    }
  };

  const handleSaveOutput = () => {
    // Save output logic here
    console.log('Saving output:', editorContent);
  };

  const handleGenerateOutput = () => {
    // Generate output logic here
    console.log('Generating output...');
  };

  const applyFormat = (format: string) => {
    document.execCommand(format, false, '');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-xl font-semibold">{project.name}</h1>
              <p className="text-sm text-muted-foreground">{project.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {project.status}
            </Badge>
            <Button variant="default" onClick={handleGenerateOutput}>
              <Play className="w-4 h-4 mr-2" />
              Generate Output
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Main Content */}
        <div className="flex-1">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <div className="border-b border-border px-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="inputs">Input Files</TabsTrigger>
                <TabsTrigger value="history">Output History</TabsTrigger>
                <TabsTrigger value="output">Output Editor</TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1">
              {/* Input Files Tab */}
              <TabsContent value="inputs" className="h-full m-0">
                <div className="p-6 h-full">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-lg font-semibold">Input Files</h2>
                      <p className="text-sm text-muted-foreground">Upload and manage files that will be processed by your template</p>
                    </div>
                    <Button>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Files
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {inputFiles.map((file) => (
                      <Card key={file.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{getFileIcon(file.type)}</span>
                              <Badge variant="secondary" className="text-xs">
                                {file.type}
                              </Badge>
                            </div>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                          <div>
                            <h3 className="font-medium text-sm line-clamp-2 mb-1">{file.name}</h3>
                            <p className="text-xs text-muted-foreground">{file.size}</p>
                            <p className="text-xs text-muted-foreground">Uploaded: {file.uploadedAt}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    
                    {/* Upload placeholder */}
                    <Card className="border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors cursor-pointer">
                      <CardContent className="p-4 flex flex-col items-center justify-center text-center h-full min-h-[120px]">
                        <Plus className="w-8 h-8 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">Upload new file</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Output History Tab */}
              <TabsContent value="history" className="h-full m-0">
                <div className="p-6 h-full">
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold">Output History</h2>
                    <p className="text-sm text-muted-foreground">Track changes to your output over time</p>
                  </div>

                  <div className="space-y-4">
                    {outputVersionHistory.map((version, index) => (
                      <Card key={version.version} className={version.status === 'current' ? 'border-primary' : ''}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className={`w-2 h-2 rounded-full mt-2 ${version.status === 'current' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-medium">{version.version}</h3>
                                  {version.status === 'current' && (
                                    <Badge variant="default" className="text-xs">Current</Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">{version.changes}</p>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <User className="w-3 h-3" />
                                    {version.author}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {version.date}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              {version.status !== 'current' && (
                                <Button variant="outline" size="sm">
                                  Restore
                                </Button>
                              )}
                              <Button variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Output Editor Tab */}
              <TabsContent value="output" className="h-full m-0">
                <div className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-lg font-semibold">Output Editor</h2>
                      <p className="text-sm text-muted-foreground">Review and edit the generated output</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                      <Button onClick={handleSaveOutput}>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                    </div>
                  </div>

                  <div className="flex-1">
                    <TipTapEditor 
                      content={editorContent}
                      onChange={setEditorContent}
                      className="h-full"
                    />
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Sidebar with project info */}
        <div className="w-80 bg-card border-l border-border p-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Project Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <FolderOpen className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Status</p>
                  <p className="text-sm text-muted-foreground">{project.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Created by</p>
                  <p className="text-sm text-muted-foreground">{project.author}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Created</p>
                  <p className="text-sm text-muted-foreground">{project.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Last modified</p>
                  <p className="text-sm text-muted-foreground">{project.lastModified}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <History className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Template Version</p>
                  <p className="text-sm text-muted-foreground">{project.outputVersion}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Upload className="w-4 h-4 mr-2" />
                Upload Files
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Play className="w-4 h-4 mr-2" />
                Generate Output
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Export Project
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Share2 className="w-4 h-4 mr-2" />
                Share Project
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}