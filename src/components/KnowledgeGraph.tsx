'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Network,
  Search,
  Filter,
  Download,
  Maximize,
  Eye,
  Layers,
  Zap
} from 'lucide-react';

interface GraphNode {
  id: string;
  label: string;
  type: string;
  properties: Record<string, any>;
  papers: string[];
}

interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relation: string;
  weight: number;
  evidence: Array<{
    paperId: string;
    context: string;
    confidence: number;
  }>;
}

interface KnowledgeGraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  lastUpdated: string;
}

export default function KnowledgeGraph() {
  const [graphData, setGraphData] = useState<KnowledgeGraphData>({
    nodes: [],
    edges: [],
    lastUpdated: ''
  });
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [selectedNodeType, setSelectedNodeType] = useState<string>('');
  const [graphStats, setGraphStats] = useState({
    totalNodes: 0,
    totalEdges: 0,
    nodeTypes: {} as Record<string, number>,
    relationTypes: {} as Record<string, number>
  });
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    loadGraphData();
  }, [searchQuery, selectedNodeType]);

  const loadGraphData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('query', searchQuery);
      if (selectedNodeType) params.append('type', selectedNodeType);

      const response = await fetch(`/api/knowledge-graph?${params}`);
      const data = await response.json();

      setGraphData(data);
      calculateStats(data);
      renderGraph(data);
    } catch (error) {
      console.error('Error loading graph data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data: KnowledgeGraphData) => {
    const nodeTypes: Record<string, number> = {};
    const relationTypes: Record<string, number> = {};

    data.nodes.forEach(node => {
      nodeTypes[node.type] = (nodeTypes[node.type] || 0) + 1;
    });

    data.edges.forEach(edge => {
      relationTypes[edge.relation] = (relationTypes[edge.relation] || 0) + 1;
    });

    setGraphStats({
      totalNodes: data.nodes.length,
      totalEdges: data.edges.length,
      nodeTypes,
      relationTypes
    });
  };

  const renderGraph = (data: KnowledgeGraphData) => {
    if (!svgRef.current || data.nodes.length === 0) return;

    const svg = svgRef.current;
    const width = svg.clientWidth || 800;
    const height = svg.clientHeight || 600;

    // Clear previous content
    svg.innerHTML = '';

    // Create simple force-directed layout
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;

    // Position nodes in a circle for simplicity
    const nodePositions = data.nodes.map((node, index) => {
      const angle = (index / data.nodes.length) * 2 * Math.PI;
      return {
        ...node,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      };
    });

    // Draw edges
    data.edges.forEach(edge => {
      const sourceNode = nodePositions.find(n => n.id === edge.source);
      const targetNode = nodePositions.find(n => n.id === edge.target);

      if (sourceNode && targetNode) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', sourceNode.x.toString());
        line.setAttribute('y1', sourceNode.y.toString());
        line.setAttribute('x2', targetNode.x.toString());
        line.setAttribute('y2', targetNode.y.toString());
        line.setAttribute('stroke', '#e2e8f0');
        line.setAttribute('stroke-width', Math.max(1, edge.weight * 3).toString());
        line.setAttribute('opacity', '0.6');
        svg.appendChild(line);
      }
    });

    // Draw nodes
    nodePositions.forEach(node => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('cursor', 'pointer');
      g.addEventListener('click', () => setSelectedNode(node));

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', node.x.toString());
      circle.setAttribute('cy', node.y.toString());
      circle.setAttribute('r', '8');
      circle.setAttribute('fill', getNodeColor(node.type));
      circle.setAttribute('stroke', '#ffffff');
      circle.setAttribute('stroke-width', '2');

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', node.x.toString());
      text.setAttribute('y', (node.y + 20).toString());
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('font-size', '10');
      text.setAttribute('fill', '#64748b');
      text.textContent = node.label.length > 15 ? node.label.substring(0, 15) + '...' : node.label;

      g.appendChild(circle);
      g.appendChild(text);
      svg.appendChild(g);
    });
  };

  const getNodeColor = (type: string): string => {
    const colors: Record<string, string> = {
      'CHEMICAL': '#3b82f6',
      'GENE': '#10b981',
      'PROTEIN': '#f59e0b',
      'DISEASE': '#ef4444',
      'METHOD': '#8b5cf6',
      'ENTITY': '#6b7280'
    };
    return colors[type] || colors['ENTITY'];
  };

  const exportGraph = () => {
    // Implementation for graph export
    console.log('Exporting graph data...');
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="h-5 w-5" />
            Knowledge Graph Visualization
          </CardTitle>
          <CardDescription>
            Interactive exploration of extracted knowledge relationships
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <Search className="h-4 w-4 text-slate-500" />
              <Input
                placeholder="Search entities or relationships..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-500" />
              <select
                value={selectedNodeType}
                onChange={(e) => setSelectedNodeType(e.target.value)}
                className="px-3 py-1 border rounded-md text-sm"
              >
                <option value="">All Types</option>
                {Object.keys(graphStats.nodeTypes).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <Button onClick={exportGraph} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Graph Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-4">
            <Layers className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{graphStats.totalNodes}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Total Nodes</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-4">
            <Zap className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{graphStats.totalEdges}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Connections</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-4">
            <Filter className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{Object.keys(graphStats.nodeTypes).length}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Entity Types</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-4">
            <Network className="h-8 w-8 text-orange-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{Object.keys(graphStats.relationTypes).length}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Relation Types</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Graph Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Knowledge Graph</span>
                <Button variant="outline" size="sm">
                  <Maximize className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <svg
                  ref={svgRef}
                  width="100%"
                  height="500"
                  className="border rounded-lg bg-slate-50 dark:bg-slate-900"
                >
                  {graphData.nodes.length === 0 && !loading && (
                    <text
                      x="50%"
                      y="50%"
                      textAnchor="middle"
                      className="fill-slate-400 text-sm"
                    >
                      No graph data available. Upload papers to build knowledge graph.
                    </text>
                  )}
                </svg>
                {loading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-slate-900/80">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Loading graph...</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Node Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Node Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedNode ? (
                <ScrollArea className="h-64">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm mb-1">Entity</h4>
                      <p className="text-sm">{selectedNode.label}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Type</h4>
                      <Badge variant="outline">{selectedNode.type}</Badge>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Papers</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {selectedNode.papers.length} papers
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Properties</h4>
                      <div className="text-xs space-y-1">
                        {Object.entries(selectedNode.properties).map(([key, value]) => (
                          <div key={key}>
                            <span className="font-medium">{key}:</span> {String(value)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              ) : (
                <div className="text-center py-8 text-slate-500 dark:text-slate-400 text-sm">
                  Click on a node to view details
                </div>
              )}
            </CardContent>
          </Card>

          {/* Entity Types */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Entity Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Object.entries(graphStats.nodeTypes).map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: getNodeColor(type) }}
                      />
                      <span>{type}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">{count}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
