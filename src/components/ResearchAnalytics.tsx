'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  TrendingUp,
  BarChart3,
  PieChart,
  LineChart,
  Activity,
  Target,
  Zap,
  Layers,
  Network,
  AlertCircle,
  CheckCircle,
  Clock,
  Users
} from 'lucide-react';

interface AnalyticsData {
  research_velocity: {
    papers_per_month: number;
    entities_growth: number;
    hypotheses_generated: number;
    experiments_designed: number;
  };
  knowledge_coverage: {
    entity_types: Record<string, number>;
    relation_types: Record<string, number>;
    research_domains: Record<string, number>;
  };
  discovery_insights: {
    novel_connections: number;
    research_gaps: Array<{
      description: string;
      priority: 'high' | 'medium' | 'low';
      entities: string[];
    }>;
    trending_entities: Array<{
      entity: string;
      frequency: number;
      growth: number;
    }>;
  };
  collaboration_opportunities: Array<{
    domain: string;
    related_entities: string[];
    potential_impact: number;
  }>;
  prediction_accuracy: {
    hypothesis_validation_rate: number;
    experiment_success_rate: number;
    prediction_confidence: number;
  };
}

export default function ResearchAnalytics() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [timeframe, setTimeframe] = useState('30');

  useEffect(() => {
    loadAnalytics();
  }, [timeframe]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      // Mock analytics data - in real implementation, this would come from API
      const mockData: AnalyticsData = {
        research_velocity: {
          papers_per_month: 12,
          entities_growth: 45,
          hypotheses_generated: 23,
          experiments_designed: 8
        },
        knowledge_coverage: {
          entity_types: {
            'PROTEIN': 145,
            'GENE': 98,
            'CHEMICAL': 76,
            'DISEASE': 34,
            'METHOD': 23
          },
          relation_types: {
            'INHIBITS': 89,
            'ACTIVATES': 67,
            'INTERACTS_WITH': 156,
            'CAUSES': 45,
            'ASSOCIATED_WITH': 234
          },
          research_domains: {
            'Molecular Biology': 156,
            'Pharmacology': 89,
            'Genetics': 67,
            'Biochemistry': 45,
            'Cell Biology': 34
          }
        },
        discovery_insights: {
          novel_connections: 34,
          research_gaps: [
            {
              description: 'Limited research on protein-metabolite interactions in cancer',
              priority: 'high',
              entities: ['TP53', 'Glucose', 'Cancer']
            },
            {
              description: 'Unexplored relationship between gut microbiome and neurodegeneration',
              priority: 'medium',
              entities: ['Microbiome', 'Alzheimer', 'Inflammation']
            },
            {
              description: 'Gap in understanding of epigenetic regulation in aging',
              priority: 'medium',
              entities: ['DNA Methylation', 'Aging', 'Gene Expression']
            }
          ],
          trending_entities: [
            { entity: 'mRNA vaccines', frequency: 23, growth: 145 },
            { entity: 'CRISPR-Cas9', frequency: 19, growth: 89 },
            { entity: 'Immunotherapy', frequency: 17, growth: 67 },
            { entity: 'Biomarkers', frequency: 15, growth: 45 }
          ]
        },
        collaboration_opportunities: [
          {
            domain: 'AI in Drug Discovery',
            related_entities: ['Machine Learning', 'Drug Design', 'Molecular Docking'],
            potential_impact: 0.87
          },
          {
            domain: 'Personalized Medicine',
            related_entities: ['Genomics', 'Biomarkers', 'Patient Stratification'],
            potential_impact: 0.78
          },
          {
            domain: 'Regenerative Medicine',
            related_entities: ['Stem Cells', 'Tissue Engineering', 'Gene Therapy'],
            potential_impact: 0.71
          }
        ],
        prediction_accuracy: {
          hypothesis_validation_rate: 0.73,
          experiment_success_rate: 0.68,
          prediction_confidence: 0.81
        }
      };

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAnalytics(mockData);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatGrowth = (growth: number) => {
    return growth > 0 ? `+${growth}%` : `${growth}%`;
  };

  const getGrowthColor = (growth: number) => {
    return growth > 0 ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Research Analytics Dashboard
          </CardTitle>
          <CardDescription>
            Comprehensive insights into your research progress and discovery patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-500" />
              <span className="text-sm font-medium">Timeframe:</span>
            </div>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="px-3 py-1 border rounded-md text-sm"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 3 months</option>
              <option value="365">Last year</option>
            </select>
            <Button onClick={loadAnalytics} variant="outline" size="sm" disabled={loading}>
              {loading ? 'Refreshing...' : 'Refresh'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Loading analytics...</p>
        </div>
      ) : analytics ? (
        <>
          {/* Research Velocity */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="flex items-center p-4">
                <TrendingUp className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{analytics.research_velocity.papers_per_month}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Papers/Month</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-4">
                <Network className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{analytics.research_velocity.entities_growth}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Entities Growth</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-4">
                <Target className="h-8 w-8 text-purple-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{analytics.research_velocity.hypotheses_generated}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Hypotheses</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-4">
                <Activity className="h-8 w-8 text-orange-600 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{analytics.research_velocity.experiments_designed}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Experiments</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Knowledge Coverage */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Entity Type Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(analytics.knowledge_coverage.entity_types).map(([type, count]) => (
                    <div key={type} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{type}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-slate-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: `${(count / Math.max(...Object.values(analytics.knowledge_coverage.entity_types))) * 100}%`
                            }}
                          />
                        </div>
                        <span className="text-sm text-slate-600 w-8">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="h-5 w-5" />
                  Relationship Types
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(analytics.knowledge_coverage.relation_types).map(([type, count]) => (
                    <div key={type} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{type.replace('_', ' ')}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-slate-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full"
                            style={{
                              width: `${(count / Math.max(...Object.values(analytics.knowledge_coverage.relation_types))) * 100}%`
                            }}
                          />
                        </div>
                        <span className="text-sm text-slate-600 w-8">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Discovery Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Research Gaps ({analytics.discovery_insights.research_gaps.length})
                </CardTitle>
                <CardDescription>
                  Identified opportunities for new research
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-3">
                    {analytics.discovery_insights.research_gaps.map((gap, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <Badge className={getPriorityColor(gap.priority)}>
                            {gap.priority.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                          {gap.description}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {gap.entities.map((entity, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {entity}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Trending Entities
                </CardTitle>
                <CardDescription>
                  Most frequently mentioned research topics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.discovery_insights.trending_entities.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800">
                      <div>
                        <span className="text-sm font-medium">{item.entity}</span>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {item.frequency} mentions
                        </p>
                      </div>
                      <div className={`text-sm font-medium ${getGrowthColor(item.growth)}`}>
                        {formatGrowth(item.growth)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Collaboration Opportunities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Collaboration Opportunities
              </CardTitle>
              <CardDescription>
                Suggested research domains for interdisciplinary collaboration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {analytics.collaboration_opportunities.map((opp, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{opp.domain}</h4>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-slate-500">Impact:</span>
                        <span className={`text-xs font-medium ${getGrowthColor((opp.potential_impact - 0.5) * 100)}`}>
                          {(opp.potential_impact * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {opp.related_entities.map((entity, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {entity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Prediction Accuracy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                AI Performance Metrics
              </CardTitle>
              <CardDescription>
                Accuracy and reliability of AI-generated insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {(analytics.prediction_accuracy.hypothesis_validation_rate * 100).toFixed(0)}%
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Hypothesis Validation</p>
                  <p className="text-xs text-slate-500 mt-1">Rate of confirmed hypotheses</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {(analytics.prediction_accuracy.experiment_success_rate * 100).toFixed(0)}%
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Experiment Success</p>
                  <p className="text-xs text-slate-500 mt-1">Successful experimental outcomes</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-1">
                    {(analytics.prediction_accuracy.prediction_confidence * 100).toFixed(0)}%
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Prediction Confidence</p>
                  <p className="text-xs text-slate-500 mt-1">Average confidence score</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <div className="text-center py-12 text-slate-500 dark:text-slate-400">
          <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No analytics data available</p>
          <p className="text-sm">Upload papers and generate insights to see analytics</p>
        </div>
      )}
    </div>
  );
}
