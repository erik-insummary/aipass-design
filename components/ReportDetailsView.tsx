import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  MoreHorizontal,
  FileText,
  Calendar,
  User,
  Clock,
  Eye
} from 'lucide-react';

interface ReportDetailsProps {
  onBack: () => void;
}

export function ReportDetailsView({ onBack }: ReportDetailsProps) {
  // Mock report data based on the screenshots
  const report = {
    id: '1',
    title: 'CONFIDENTIAL MEMORANDUM',
    subtitle: 'Private placement of Georgetown Holdings Inc.',
    status: 'completed',
    createdAt: '2025-08-10',
    author: 'John Doe',
    type: 'Financial Report',
    content: `
1. EXECUTIVE SUMMARY

Greenwich Holdings Inc. ("the Company" or "Georgetown") is seeking to raise capital through private placement to accelerate growth in the financial technology sector. The Company has demonstrated strong operational metrics, with its current business model generating positive cash flows over the past fiscal year.

Key Investment Highlights:
• Strong financial performance with 40% year-over-year revenue growth
• Expanding market share in the competitive fintech landscape
• Experienced management team with proven track record
• Clear path to profitability and sustainable growth

The Company is offering equity participation to strategic investors who can add value beyond capital, including industry expertise, strategic partnerships, and market access.

2. COMPANY OVERVIEW

Georgetown Holdings Inc. was founded in 2020 and has rapidly established itself as a leading provider of innovative financial technology solutions. The company specializes in AI-powered financial analytics and automated reporting systems for enterprise clients.

Core Business Activities:
• Development and deployment of AI-driven financial analysis tools
• Automated reporting and compliance solutions
• Enterprise software licensing and subscription services
• Professional services and consulting

The Company serves over 150 enterprise clients across North America, with a particular focus on mid-market financial institutions and corporate treasury departments.

3. MARKET OPPORTUNITY

The global fintech market is experiencing unprecedented growth, driven by digital transformation initiatives and increasing demand for automated financial solutions. Recent market research indicates:

• Total Addressable Market (TAM) of $310 billion globally
• Compound Annual Growth Rate (CAGR) of 23.4% through 2028
• Strong adoption rates among target customer segments
• Limited direct competition in the Company's specific niche

Georgetown is well-positioned to capture significant market share through its differentiated technology platform and established customer relationships.

4. FINANCIAL PROJECTIONS

Based on current performance and market trends, the Company projects:

Revenue Growth:
• 2025: $12.5M (40% growth)
• 2026: $18.8M (50% growth)
• 2027: $26.3M (40% growth)

Profitability Timeline:
• Break-even expected in Q2 2026
• EBITDA positive by end of 2026
• Net income positive by Q4 2026

The financial model demonstrates strong unit economics and scalable revenue streams, with gross margins expected to improve from 65% to 75% over the projection period.
    `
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
              <h1 className="text-xl font-semibold">{report.title}</h1>
              <p className="text-sm text-muted-foreground">{report.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              {report.status}
            </Badge>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Sidebar with metadata */}
        <div className="w-80 bg-card border-r border-border p-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Report Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Type</p>
                  <p className="text-sm text-muted-foreground">{report.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Created by</p>
                  <p className="text-sm text-muted-foreground">{report.author}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Created</p>
                  <p className="text-sm text-muted-foreground">{report.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Last modified</p>
                  <p className="text-sm text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Eye className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Views</p>
                  <p className="text-sm text-muted-foreground">24</p>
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
                Generate Summary
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Create Presentation
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Schedule Review
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Export to PDF
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main content area */}
        <div className="flex-1">
          <ScrollArea className="h-full">
            <div className="p-8 max-w-4xl">
              <div className="prose prose-sm max-w-none">
                <div className="text-center mb-8">
                  <h1 className="text-2xl font-semibold mb-2">{report.title}</h1>
                  <p className="text-lg text-muted-foreground">{report.subtitle}</p>
                  <Separator className="my-6" />
                </div>
                
                <div className="whitespace-pre-line leading-relaxed">
                  {report.content}
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}