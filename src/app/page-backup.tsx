'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Upload,
  Brain,
  Network,
  FlaskConical,
  BarChart3,
  FileText,
  Lightbulb,
  Microscope,
  TrendingUp
} from 'lucide-react';

// Import our custom components
import PaperUpload from '@/components/PaperUpload';
import KnowledgeGraph from '@/components/KnowledgeGraph';
import HypothesisGenerator from '@/components/HypothesisGenerator';
import ExperimentDesigner from '@/components/ExperimentDesigner';
import ResearchAnalytics from '@/components/ResearchAnalytics';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    papers: 0,
    entities: 0,
    hypotheses: 0,
    experiments: 0
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                AI Research Assistant
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                Autonomous research discovery through AI-driven knowledge synthesis
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="flex items-center p-4">
                <FileText className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{stats.papers}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Papers Analyzed</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-4">
                <Network className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{stats.entities}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Knowledge Entities</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-4">
                <Lightbulb className="h-8 w-8 text-yellow-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{stats.hypotheses}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Hypotheses Generated</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-4">
                <Microscope className="h-8 w-8 text-purple-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{stats.experiments}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Experiments Designed</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="papers" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Papers
            </TabsTrigger>
            <TabsTrigger value="knowledge" className="flex items-center gap-2">
              <Network className="h-4 w-4" />
              Knowledge Graph
            </TabsTrigger>
            <TabsTrigger value="hypotheses" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Hypotheses
            </TabsTrigger>
            <TabsTrigger value="experiments" className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4" />
              Experiments
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Research Pipeline Status
                  </CardTitle>
                  <CardDescription>
                    Current state of your research analysis pipeline
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                 <div className="flex items-center justify-between">
  <span>Paper Ingestion</span>
  {Badge ? (
    <Badge variant={stats.papers > 0 ? "default" : "secondary"}>
      {stats.papers > 0 ? "Active" : "Ready"}
    </Badge>
  ) : (
    <div className="text-red-500 text-xs">❗ Badge Missing</div>
  )}
</div>

                  <div className="flex items-center justify-between">
                    <span>Knowledge Extraction</span>
                    <Badge variant={stats.entities > 0 ? "default" : "secondary"}>
                      {stats.entities > 0 ? "Processing" : "Standby"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Hypothesis Generation</span>
                    <Badge variant={stats.hypotheses > 0 ? "default" : "secondary"}>
                      {stats.hypotheses > 0 ? "Generating" : "Ready"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Experiment Design</span>
                    <Badge variant={stats.experiments > 0 ? "default" : "secondary"}>
                      {stats.experiments > 0 ? "Designing" : "Available"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>
                    Start your research analysis workflow
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    onClick={() => setActiveTab('papers')}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Scientific Papers
                  </Button>
                  <Button
                    onClick={() => setActiveTab('knowledge')}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <Network className="h-4 w-4 mr-2" />
                    Explore Knowledge Graph
                  </Button>
                  <Button
                    onClick={() => setActiveTab('hypotheses')}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <Brain className="h-4 w-4 mr-2" />
                    Generate Hypotheses
                  </Button>
                  <Button
                    onClick={() => setActiveTab('experiments')}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <FlaskConical className="h-4 w-4 mr-2" />
                    Design Experiments
                  </Button>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Recent Research Insights
                  </CardTitle>
                  <CardDescription>
                    Latest discoveries from your research corpus
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                    Upload papers to begin generating research insights
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="papers">
            <PaperUpload onStatsUpdate={setStats} />
          </TabsContent>

          <TabsContent value="knowledge">
            <KnowledgeGraph />
          </TabsContent>

          <TabsContent value="hypotheses">
            <HypothesisGenerator />
          </TabsContent>

          <TabsContent value="experiments">
            <ExperimentDesigner />
          </TabsContent>

          <TabsContent value="analytics">
            <ResearchAnalytics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
