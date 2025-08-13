import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Plus, 
  MoreHorizontal, 
  FolderOpen,
  FileText,
  Calendar,
  Clock,
  TrendingUp,
  Users,
  Activity
} from 'lucide-react';

interface DashboardViewProps {
  onNavigateToProjects?: () => void;
  onSelectProject?: (projectId: string) => void;
}

export function DashboardView({ onNavigateToProjects, onSelectProject }: DashboardViewProps) {
  // Mock data for dashboard
  const recentProjects = [
    {
      id: '1',
      name: 'Financial Analysis Q3',
      status: 'active',
      lastModified: '2 hours ago',
      outputCount: 12,
      templateVersion: 'v2.1'
    },
    {
      id: '2',
      name: 'Market Research Report',
      status: 'draft',
      lastModified: '1 day ago',
      outputCount: 3,
      templateVersion: 'v1.0'
    },
    {
      id: '3',
      name: 'Customer Analysis',
      status: 'completed',
      lastModified: '3 days ago',
      outputCount: 8,
      templateVersion: 'v1.5'
    }
  ];

  const stats = [
    {
      title: 'Total Projects',
      value: '12',
      icon: FolderOpen,
      change: '+2 this month'
    },
    {
      title: 'Generated Reports',
      value: '847',
      icon: FileText,
      change: '+23 this week'
    },
    {
      title: 'Active Templates',
      value: '18',
      icon: Activity,
      change: '+1 this week'
    },
    {
      title: 'Processing Time',
      value: '2.3m',
      icon: Clock,
      change: '-12% faster'
    }
  ];

  const getStatusColor = (status: string) => {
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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your projects.</p>
        </div>
        <Button onClick={onNavigateToProjects}>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-semibold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <Icon className="w-8 h-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-lg">Recent Projects</CardTitle>
            <Button variant="ghost" size="sm" onClick={onNavigateToProjects}>
              View All
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentProjects.map((project) => (
              <div 
                key={project.id} 
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent cursor-pointer transition-colors"
                onClick={() => onSelectProject?.(project.id)}
              >
                <div className="flex items-center gap-3">
                  <FolderOpen className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <h3 className="font-medium">{project.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {project.outputCount} outputs • {project.templateVersion}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                  <div className="text-xs text-muted-foreground text-right">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {project.lastModified}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start" onClick={onNavigateToProjects}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Project
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="w-4 h-4 mr-2" />
              Import Template
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users className="w-4 h-4 mr-2" />
              Manage Team Access
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <TrendingUp className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'Generated new output', project: 'Financial Analysis Q3', time: '2 hours ago' },
              { action: 'Updated template', project: 'Market Research Report', time: '1 day ago' },
              { action: 'Uploaded input files', project: 'Customer Analysis', time: '2 days ago' },
              { action: 'Created new project', project: 'Product Development', time: '3 days ago' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <div>
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.project}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}