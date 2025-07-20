import { NextRequest, NextResponse } from 'next/server';

interface GraphNode {
  id: string;
  label: string;
  type: string;
  properties: Record<string, any>;
  papers: string[]; // IDs of papers that mention this entity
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

interface KnowledgeGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  lastUpdated: string;
}

// In-memory knowledge graph (replace with Neo4j in production)
let knowledgeGraph: KnowledgeGraph = {
  nodes: [],
  edges: [],
  lastUpdated: new Date().toISOString()
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');
  const type = searchParams.get('type');
  const limit = parseInt(searchParams.get('limit') || '50');

  let filteredGraph = { ...knowledgeGraph };

  // Apply filters
  if (query) {
    filteredGraph.nodes = filteredGraph.nodes.filter(node =>
      node.label.toLowerCase().includes(query.toLowerCase()) ||
      node.type.toLowerCase().includes(query.toLowerCase())
    );

    const nodeIds = new Set(filteredGraph.nodes.map(n => n.id));
    filteredGraph.edges = filteredGraph.edges.filter(edge =>
      nodeIds.has(edge.source) && nodeIds.has(edge.target)
    );
  }

  if (type) {
    filteredGraph.nodes = filteredGraph.nodes.filter(node =>
      node.type.toLowerCase() === type.toLowerCase()
    );
  }

  // Limit results
  filteredGraph.nodes = filteredGraph.nodes.slice(0, limit);

  return NextResponse.json(filteredGraph);
}

export async function POST(request: NextRequest) {
  try {
    const { paperId, entities, relationships } = await request.json();

    if (!paperId || !entities || !relationships) {
      return NextResponse.json(
        { error: 'Missing required fields: paperId, entities, relationships' },
        { status: 400 }
      );
    }

    // Add or update nodes
    for (const entity of entities) {
      await addOrUpdateNode({
        id: generateNodeId(entity.text, entity.type),
        label: entity.text,
        type: entity.type,
        properties: {
          confidence: entity.confidence,
          firstSeen: new Date().toISOString()
        },
        papers: [paperId]
      });
    }

    // Add or update edges
    for (const rel of relationships) {
      await addOrUpdateEdge({
        id: generateEdgeId(rel.source, rel.target, rel.relation),
        source: generateNodeId(rel.source, 'ENTITY'),
        target: generateNodeId(rel.target, 'ENTITY'),
        relation: rel.relation,
        weight: rel.confidence,
        evidence: [{
          paperId,
          context: `${rel.source} ${rel.relation.toLowerCase()} ${rel.target}`,
          confidence: rel.confidence
        }]
      });
    }

    knowledgeGraph.lastUpdated = new Date().toISOString();

    return NextResponse.json({
      success: true,
      stats: {
        totalNodes: knowledgeGraph.nodes.length,
        totalEdges: knowledgeGraph.edges.length,
        lastUpdated: knowledgeGraph.lastUpdated
      }
    });

  } catch (error) {
    console.error('Error updating knowledge graph:', error);
    return NextResponse.json(
      { error: 'Failed to update knowledge graph' },
      { status: 500 }
    );
  }
}

async function addOrUpdateNode(newNode: GraphNode) {
  const existingIndex = knowledgeGraph.nodes.findIndex(node => node.id === newNode.id);

  if (existingIndex >= 0) {
    // Update existing node
    const existing = knowledgeGraph.nodes[existingIndex];
    existing.papers = [...new Set([...existing.papers, ...newNode.papers])];
    existing.properties = { ...existing.properties, ...newNode.properties };
  } else {
    // Add new node
    knowledgeGraph.nodes.push(newNode);
  }
}

async function addOrUpdateEdge(newEdge: GraphEdge) {
  const existingIndex = knowledgeGraph.edges.findIndex(edge => edge.id === newEdge.id);

  if (existingIndex >= 0) {
    // Update existing edge
    const existing = knowledgeGraph.edges[existingIndex];
    existing.weight = Math.max(existing.weight, newEdge.weight);
    existing.evidence.push(...newEdge.evidence);
  } else {
    // Add new edge
    knowledgeGraph.edges.push(newEdge);
  }
}

function generateNodeId(label: string, type: string): string {
  return `${type}:${label.toLowerCase().replace(/\s+/g, '_')}`;
}

function generateEdgeId(source: string, target: string, relation: string): string {
  return `${generateNodeId(source, 'ENTITY')}-${relation}-${generateNodeId(target, 'ENTITY')}`;
}



function getNodeTypeDistribution() {
  const distribution: Record<string, number> = {};
  for (const node of knowledgeGraph.nodes) {
    distribution[node.type] = (distribution[node.type] || 0) + 1;
  }
  return distribution;
}

function getRelationTypeDistribution() {
  const distribution: Record<string, number> = {};
  for (const edge of knowledgeGraph.edges) {
    distribution[edge.relation] = (distribution[edge.relation] || 0) + 1;
  }
  return distribution;
}

function getCentralNodes() {
  // Calculate node centrality based on degree
  const nodeDegrees: Record<string, number> = {};

  for (const edge of knowledgeGraph.edges) {
    nodeDegrees[edge.source] = (nodeDegrees[edge.source] || 0) + 1;
    nodeDegrees[edge.target] = (nodeDegrees[edge.target] || 0) + 1;
  }

  return Object.entries(nodeDegrees)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([nodeId, degree]) => ({
      nodeId,
      degree,
      node: knowledgeGraph.nodes.find(n => n.id === nodeId)
    }));
}

async function identifyClusters() {
  // Simple clustering based on connected components
  const visited = new Set<string>();
  const clusters = [];

  for (const node of knowledgeGraph.nodes) {
    if (!visited.has(node.id)) {
      const cluster = await dfsCluster(node.id, visited);
      if (cluster.length > 1) {
        clusters.push(cluster);
      }
    }
  }

  return clusters.slice(0, 5); // Return top 5 clusters
}

async function dfsCluster(startNodeId: string, visited: Set<string>): Promise<string[]> {
  const cluster = [];
  const stack = [startNodeId];

  while (stack.length > 0) {
    const nodeId = stack.pop()!;
    if (visited.has(nodeId)) continue;

    visited.add(nodeId);
    cluster.push(nodeId);

    // Find connected nodes
    for (const edge of knowledgeGraph.edges) {
      if (edge.source === nodeId && !visited.has(edge.target)) {
        stack.push(edge.target);
      }
      if (edge.target === nodeId && !visited.has(edge.source)) {
        stack.push(edge.source);
      }
    }
  }

  return cluster;
}

async function identifyResearchGaps() {
  // Identify potential research gaps
  const gaps = [];

  // Find nodes with high connectivity but low evidence
  for (const node of knowledgeGraph.nodes) {
    const connections = knowledgeGraph.edges.filter(
      edge => edge.source === node.id || edge.target === node.id
    );

    if (connections.length > 3 && node.papers.length < 2) {
      gaps.push({
        nodeId: node.id,
        node: node,
        reason: 'High connectivity but limited evidence',
        connectionCount: connections.length,
        evidenceCount: node.papers.length
      });
    }
  }

  return gaps.slice(0, 10);
}
