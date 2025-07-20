'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import {
  FlaskConical,
  Microscope,
  Clock,
  DollarSign,
  Users,
  AlertTriangle,
  BarChart3,
  CheckCircle,
  Target,
  Beaker,
  Calendar,
  Settings
} from 'lucide-react';

interface ExperimentDesign {
  id: string;
  title: string;
  type: 'IN_VITRO' | 'IN_VIVO' | 'COMPUTATIONAL' | 'CLINICAL' | 'OBSERVATIONAL';
  objective: string;
  hypothesis: string;
  methodology: {
    overview: string;
    materials: string[];
    procedures: string[];
    controls: string[];
    measurements: string[];
  };
  timeline: {
    duration: string;
    phases: Array<{
      phase: string;
      duration: string;
      activities: string[];
    }>;
  };
  resources: {
    equipment: string[];
    personnel: string[];
    budget_estimate: string;
  };
  expected_outcomes: {
    primary: string[];
    secondary: string[];
  };
  risk_assessment: {
    technical_risks: string[];
    mitigation_strategies: string[];
  };
  statistical_plan: {
    sample_size: string;
    analysis_methods: string[];
    significance_criteria: string;
  };
  feasibility_score: number;
  innovation_score: number;
  generated_at: string;
}

export default function ExperimentDesigner() {
  const [experiments, setExperiments] = useState<ExperimentDesign[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedExperiment, setSelectedExperiment] = useState<ExperimentDesign | null>(null);
  const [researchQuestion, setResearchQuestion] = useState('');
  const [entities, setEntities] = useState('');
  const [experimentTypes, setExperimentTypes] = useState<string[]>([]);
  const [budgetRange, setBudgetRange] = useState('');
  const [timelineConstraint, setTimelineConstraint] = useState('');

  const designExperiments = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/experiments/design', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          research_question: researchQuestion,
          entities: entities.split(',').map(e => e.trim()).filter(e => e),
          experiment_types: experimentTypes,
          budget_range: budgetRange,
          timeline_constraint: timelineConstraint
        }),
      });

      const result = await response.json();

      if (result.success) {
        setExperiments(result.experiments);
        if (result.experiments.length > 0) {
          setSelectedExperiment(result.experiments[0]);
        }
      }
    } catch (error) {
      console.error('Error designing experiments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    const colors = {
      'IN_VITRO': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'IN_VIVO': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'COMPUTATIONAL': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'CLINICAL': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'OBSERVATIONAL': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600';
    if (score >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleExperimentTypeChange = (type: string, checked: boolean) => {
    if (checked) {
      setExperimentTypes(prev => [...prev, type]);
    } else {
      setExperimentTypes(prev => prev.filter(t => t !== type));
    }
  };

  return (
    <div className="space-y-6">
      {/* Design Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5" />
            Experiment Design Assistant
          </CardTitle>
          <CardDescription>
            Generate comprehensive experimental protocols based on research questions and hypotheses
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Research Question / Hypothesis</label>
            <Textarea
              placeholder="Describe your research question or hypothesis to test..."
              value={researchQuestion}
              onChange={(e) => setResearchQuestion(e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Target Entities</label>
              <Input
                placeholder="e.g., protein1, gene2, compound3"
                value={entities}
                onChange={(e) => setEntities(e.target.value)}
              />
              <p className="text-xs text-slate-500 mt-1">Comma-separated entity names</p>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Budget Range</label>
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm"
              >
                <option value="">Any Budget</option>
                <option value="low">Low (&lt; $50k)</option>
                <option value="medium">Medium ($50k - $150k)</option>
                <option value="high">High (&gt; $150k)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Timeline Constraint</label>
              <select
                value={timelineConstraint}
                onChange={(e) => setTimelineConstraint(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm"
              >
                <option value="">Any Timeline</option>
                <option value="short">Short (&lt; 6 months)</option>
                <option value="medium">Medium (6-12 months)</option>
                <option value="long">Long (&gt; 12 months)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Experiment Types</label>
              <div className="flex flex-wrap gap-2">
                {['IN_VITRO', 'IN_VIVO', 'COMPUTATIONAL', 'CLINICAL'].map(type => (
                  <label key={type} className="flex items-center gap-1 text-xs">
                    <input
                      type="checkbox"
                      onChange={(e) => handleExperimentTypeChange(type, e.target.checked)}
                      className="w-3 h-3"
                    />
                    {type.replace('_', ' ')}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <Button
            onClick={designExperiments}
            disabled={loading || !researchQuestion.trim()}
            className="w-full"
          >
            {loading ? (
              <>
                <Settings className="h-4 w-4 mr-2 animate-spin" />
                Designing Experiments...
              </>
            ) : (
              <>
                <Beaker className="h-4 w-4 mr-2" />
                Design Experiments
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Experiments List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Microscope className="h-5 w-5" />
                Experiment Designs ({experiments.length})
              </span>
              {experiments.length > 0 && (
                <Badge variant="secondary">{experiments.length} designs</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <div className="space-y-3">
                {experiments.map((experiment) => (
                  <div
                    key={experiment.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedExperiment?.id === experiment.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                    }`}
                    onClick={() => setSelectedExperiment(experiment)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={getTypeColor(experiment.type)}>
                        {experiment.type.replace('_', ' ')}
                      </Badge>
                      <div className="flex gap-2">
                        <div className="text-xs text-center">
                          <div className={`font-medium ${getScoreColor(experiment.feasibility_score)}`}>
                            {(experiment.feasibility_score * 100).toFixed(0)}%
                          </div>
                          <div className="text-slate-500">Feasible</div>
                        </div>
                        <div className="text-xs text-center">
                          <div className={`font-medium ${getScoreColor(experiment.innovation_score)}`}>
                            {(experiment.innovation_score * 100).toFixed(0)}%
                          </div>
                          <div className="text-slate-500">Novel</div>
                        </div>
                      </div>
                    </div>

                    <h4 className="font-medium text-sm mb-2 line-clamp-2">
                      {experiment.title}
                    </h4>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2">
                      {experiment.objective}
                    </p>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        <span>{experiment.timeline.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-3 w-3" />
                        <span>{experiment.resources.budget_estimate}</span>
                      </div>
                    </div>
                  </div>
                ))}

                {experiments.length === 0 && !loading && (
                  <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                    <FlaskConical className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No experiment designs generated yet</p>
                    <p className="text-sm">Enter a research question to get started</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Experiment Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Experiment Protocol
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedExperiment ? (
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={getTypeColor(selectedExperiment.type)}>
                        {selectedExperiment.type.replace('_', ' ')}
                      </Badge>
                      <div className="flex gap-4 text-sm">
                        <span className={`${getScoreColor(selectedExperiment.feasibility_score)}`}>
                          {(selectedExperiment.feasibility_score * 100).toFixed(0)}% Feasible
                        </span>
                        <span className={`${getScoreColor(selectedExperiment.innovation_score)}`}>
                          {(selectedExperiment.innovation_score * 100).toFixed(0)}% Novel
                        </span>
                      </div>
                    </div>
                    <h3 className="font-medium text-lg mb-2">{selectedExperiment.title}</h3>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">
                      {selectedExperiment.objective}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Hypothesis
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-3 rounded">
                      {selectedExperiment.hypothesis}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Beaker className="h-4 w-4" />
                      Methodology
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p className="text-slate-700 dark:text-slate-300">
                        {selectedExperiment.methodology.overview}
                      </p>

                      <div>
                        <strong>Materials:</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          {selectedExperiment.methodology.materials.slice(0, 3).map((material, index) => (
                            <li key={index} className="text-slate-600 dark:text-slate-400 text-xs">{material}</li>
                          ))}
                          {selectedExperiment.methodology.materials.length > 3 && (
                            <li className="text-slate-500 text-xs">+{selectedExperiment.methodology.materials.length - 3} more</li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Timeline
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4" />
                        <span>Total Duration: {selectedExperiment.timeline.duration}</span>
                      </div>
                      <div className="space-y-2">
                        {selectedExperiment.timeline.phases.map((phase, index) => (
                          <div key={index} className="text-xs p-2 bg-slate-50 dark:bg-slate-800 rounded">
                            <div className="font-medium">{phase.phase} ({phase.duration})</div>
                            <div className="text-slate-600 dark:text-slate-400">
                              {phase.activities.slice(0, 2).join(', ')}
                              {phase.activities.length > 2 && '...'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Resources
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>Budget:</strong> {selectedExperiment.resources.budget_estimate}
                      </div>
                      <div>
                        <strong>Personnel:</strong> {selectedExperiment.resources.personnel.join(', ')}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Expected Outcomes
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>Primary:</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          {selectedExperiment.expected_outcomes.primary.map((outcome, index) => (
                            <li key={index} className="text-slate-600 dark:text-slate-400 text-xs">{outcome}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Risk Assessment
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>Technical Risks:</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          {selectedExperiment.risk_assessment.technical_risks.slice(0, 2).map((risk, index) => (
                            <li key={index} className="text-slate-600 dark:text-slate-400 text-xs">{risk}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      Statistical Plan
                    </h4>
                    <div className="space-y-1 text-xs">
                      <div><strong>Sample Size:</strong> {selectedExperiment.statistical_plan.sample_size}</div>
                      <div><strong>Analysis:</strong> {selectedExperiment.statistical_plan.analysis_methods.join(', ')}</div>
                      <div><strong>Significance:</strong> {selectedExperiment.statistical_plan.significance_criteria}</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Generated: {new Date(selectedExperiment.generated_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              </ScrollArea>
            ) : (
              <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                <Microscope className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Select an experiment design to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
