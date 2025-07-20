'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import {
  Lightbulb,
  Zap,
  Target,
  Brain,
  Search,
  RefreshCw,
  BookOpen,
  Beaker,
  ChevronRight,
  Star,
  CheckCircle
} from 'lucide-react';

interface Hypothesis {
  id: string;
  title: string;
  description: string;
  reasoning: string;
  confidence: number;
  type: 'CAUSAL' | 'CORRELATIONAL' | 'MECHANISTIC' | 'THERAPEUTIC' | 'PREDICTIVE';
  entities: string[];
  supportingEvidence: Array<{
    paperId: string;
    context: string;
    relevance: number;
  }>;
  testableExperiments: string[];
  generatedAt: string;
}

export default function HypothesisGenerator() {
  const [hypotheses, setHypotheses] = useState<Hypothesis[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedHypothesis, setSelectedHypothesis] = useState<Hypothesis | null>(null);
  const [focusEntities, setFocusEntities] = useState('');
  const [researchDomain, setResearchDomain] = useState('');
  const [hypothesisType, setHypothesisType] = useState('');

  const generateHypotheses = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/hypothesis/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          focusEntities: focusEntities.split(',').map(e => e.trim()).filter(e => e),
          researchDomain,
          hypothesisType,
          maxHypotheses: 10
        }),
      });

      const result = await response.json();

      if (result.success) {
        setHypotheses(result.hypotheses);
        if (result.hypotheses.length > 0) {
          setSelectedHypothesis(result.hypotheses[0]);
        }
      }
    } catch (error) {
      console.error('Error generating hypotheses:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    const colors = {
      'CAUSAL': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'CORRELATIONAL': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'MECHANISTIC': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'THERAPEUTIC': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'PREDICTIVE': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Generation Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            Hypothesis Generation
          </CardTitle>
          <CardDescription>
            Generate research hypotheses based on knowledge graph analysis and pattern recognition
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Focus Entities</label>
              <Input
                placeholder="e.g., protein1, gene2, compound3"
                value={focusEntities}
                onChange={(e) => setFocusEntities(e.target.value)}
              />
              <p className="text-xs text-slate-500 mt-1">Comma-separated entity names</p>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Research Domain</label>
              <select
                value={researchDomain}
                onChange={(e) => setResearchDomain(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm"
              >
                <option value="">Any Domain</option>
                <option value="molecular_biology">Molecular Biology</option>
                <option value="pharmacology">Pharmacology</option>
                <option value="genetics">Genetics</option>
                <option value="biochemistry">Biochemistry</option>
                <option value="cell_biology">Cell Biology</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Hypothesis Type</label>
              <select
                value={hypothesisType}
                onChange={(e) => setHypothesisType(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm"
              >
                <option value="">Any Type</option>
                <option value="CAUSAL">Causal</option>
                <option value="CORRELATIONAL">Correlational</option>
                <option value="MECHANISTIC">Mechanistic</option>
                <option value="THERAPEUTIC">Therapeutic</option>
                <option value="PREDICTIVE">Predictive</option>
              </select>
            </div>
          </div>

          <Button
            onClick={generateHypotheses}
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Generating Hypotheses...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2" />
                Generate Hypotheses
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hypotheses List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Generated Hypotheses ({hypotheses.length})
              </span>
              {hypotheses.length > 0 && (
                <Badge variant="secondary">{hypotheses.length} total</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <div className="space-y-3">
                {hypotheses.map((hypothesis) => (
                  <div
                    key={hypothesis.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedHypothesis?.id === hypothesis.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                    }`}
                    onClick={() => setSelectedHypothesis(hypothesis)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={getTypeColor(hypothesis.type)}>
                        {hypothesis.type}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        <span className={`text-sm font-medium ${getConfidenceColor(hypothesis.confidence)}`}>
                          {(hypothesis.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>

                    <h4 className="font-medium text-sm mb-2 line-clamp-2">
                      {hypothesis.title}
                    </h4>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2">
                      {hypothesis.description}
                    </p>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-3 w-3" />
                        <span>{hypothesis.entities.length} entities</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Beaker className="h-3 w-3" />
                        <span>{hypothesis.testableExperiments.length} experiments</span>
                      </div>
                    </div>
                  </div>
                ))}

                {hypotheses.length === 0 && !loading && (
                  <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                    <Lightbulb className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No hypotheses generated yet</p>
                    <p className="text-sm">Upload papers and generate hypotheses to get started</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Hypothesis Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Hypothesis Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedHypothesis ? (
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={getTypeColor(selectedHypothesis.type)}>
                        {selectedHypothesis.type}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        <span className={`font-medium ${getConfidenceColor(selectedHypothesis.confidence)}`}>
                          {(selectedHypothesis.confidence * 100).toFixed(0)}% confidence
                        </span>
                      </div>
                    </div>
                    <h3 className="font-medium text-lg mb-2">{selectedHypothesis.title}</h3>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">
                      {selectedHypothesis.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Brain className="h-4 w-4" />
                      Reasoning
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-3 rounded">
                      {selectedHypothesis.reasoning}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Related Entities
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedHypothesis.entities.map((entity, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {entity}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Beaker className="h-4 w-4" />
                      Testable Experiments
                    </h4>
                    <div className="space-y-2">
                      {selectedHypothesis.testableExperiments.map((experiment, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <ChevronRight className="h-4 w-4 mt-0.5 text-slate-400 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">{experiment}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Supporting Evidence
                    </h4>
                    {selectedHypothesis.supportingEvidence.length > 0 ? (
                      <div className="space-y-2">
                        {selectedHypothesis.supportingEvidence.map((evidence, index) => (
                          <div key={index} className="text-xs p-2 bg-slate-50 dark:bg-slate-800 rounded">
                            <p className="text-slate-700 dark:text-slate-300">{evidence.context}</p>
                            <p className="text-slate-500 mt-1">
                              Relevance: {(evidence.relevance * 100).toFixed(0)}%
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        No direct evidence found. This hypothesis is based on knowledge graph patterns.
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Generated: {new Date(selectedHypothesis.generatedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </ScrollArea>
            ) : (
              <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Select a hypothesis to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
