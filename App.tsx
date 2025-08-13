import { useState } from 'react';
import { AppLayout } from './components/AppLayout';
import { DashboardView } from './components/DashboardView';
import { ProjectsView } from './components/ProjectsView';
import { ProjectDetailView } from './components/ProjectDetailView';
import { TemplatesView } from './components/TemplatesView';
import { VaultView } from './components/VaultView';
import { SettingsView } from './components/SettingsView';

type ViewType = 'dashboard' | 'projects' | 'project-detail' | 'templates' | 'vault' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleNavigate = (section: string) => {
    setCurrentView(section as ViewType);
    // Reset selected project when navigating away from project details
    if (section !== 'project-detail') {
      setSelectedProjectId(null);
    }
  };

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentView('project-detail');
  };

  const handleBackToProjects = () => {
    setCurrentView('projects');
    setSelectedProjectId(null);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView 
            onNavigateToProjects={() => handleNavigate('projects')}
            onSelectProject={handleSelectProject}
          />
        );
      case 'projects':
        return <ProjectsView onSelectProject={handleSelectProject} />;
      case 'project-detail':
        return selectedProjectId ? (
          <ProjectDetailView 
            projectId={selectedProjectId} 
            onBack={handleBackToProjects} 
          />
        ) : (
          <ProjectsView onSelectProject={handleSelectProject} />
        );
      case 'templates':
        return <TemplatesView />;
      case 'vault':
        return <VaultView />;
      case 'settings':
        return <SettingsView />;
      default:
        return (
          <DashboardView 
            onNavigateToProjects={() => handleNavigate('projects')}
            onSelectProject={handleSelectProject}
          />
        );
    }
  };

  return (
    <AppLayout 
      activeSection={currentView} 
      onNavigate={handleNavigate}
    >
      {renderContent()}
    </AppLayout>
  );
}