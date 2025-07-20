import { NextRequest, NextResponse } from 'next/server';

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

interface HypothesisRequest {
  focusEntities?: string[];
  researchDomain?: string;
  hypothesisType?: string;
  maxHypotheses?: number;
}

export async function POST(request: NextRequest) {
  try {
    const params: HypothesisRequest = await request.json();

    // Get knowledge graph data
    const kgResponse = await fetch(`${request.nextUrl.origin}/api/knowledge-graph`);
    const knowledgeGraph = await kgResponse.json();

    // Generate hypotheses based on different strategies
    const hypotheses = await generateHypotheses(knowledgeGraph, params);

    return NextResponse.json({
      success: true,
      hypotheses,
      metadata: {
        totalGenerated: hypotheses.length,
        strategies: ['gap_analysis', 'pattern_inference', 'causal_chain', 'cross_domain'],
        generatedAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error generating hypotheses:', error);
    return NextResponse.json(
      { error: 'Failed to generate hypotheses' },
      { status: 500 }
    );
  }
}

async function generateHypotheses(
  knowledgeGraph: any,
  params: HypothesisRequest
): Promise<Hypothesis[]> {
  const hypotheses: Hypothesis[] = [];

  // Strategy 1: Gap-based hypothesis generation
  const gapHypotheses = await generateGapBasedHypotheses(knowledgeGraph, params);
  hypotheses.push(...gapHypotheses);

  // Strategy 2: Pattern-based hypothesis generation
  const patternHypotheses = await generatePatternBasedHypotheses(knowledgeGraph, params);
  hypotheses.push(...patternHypotheses);

  // Strategy 3: Causal chain hypothesis generation
  const causalHypotheses = await generateCausalChainHypotheses(knowledgeGraph, params);
  hypotheses.push(...causalHypotheses);

  // Strategy 4: Cross-domain hypothesis generation
  const crossDomainHypotheses = await generateCrossDomainHypotheses(knowledgeGraph, params);
  hypotheses.push(...crossDomainHypotheses);

  // Sort by confidence and limit results
  const maxHypotheses = params.maxHypotheses || 10;
  return hypotheses
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, maxHypotheses);
}

async function generateGapBasedHypotheses(
  knowledgeGraph: any,
  params: HypothesisRequest
): Promise<Hypothesis[]> {
  const hypotheses: Hypothesis[] = [];
  const { nodes, edges } = knowledgeGraph;

  // Find nodes with missing connections (research gaps)
  for (const node1 of nodes) {
    for (const node2 of nodes) {
      if (node1.id === node2.id) continue;

      // Check if there's no direct connection but they have common neighbors
      const hasDirectConnection = edges.some((edge: any) =>
        (edge.source === node1.id && edge.target === node2.id) ||
        (edge.source === node2.id && edge.target === node1.id)
      );

      if (!hasDirectConnection) {
        const commonNeighbors = findCommonNeighbors(node1.id, node2.id, edges);

        if (commonNeighbors.length >= 2) {
          const hypothesis = createGapHypothesis(node1, node2, commonNeighbors);
          hypotheses.push(hypothesis);
        }
      }
    }
  }

  return hypotheses.slice(0, 3); // Limit to top 3 gap hypotheses
}

async function generatePatternBasedHypotheses(
  knowledgeGraph: any,
  params: HypothesisRequest
): Promise<Hypothesis[]> {
  const hypotheses: Hypothesis[] = [];
  const { nodes, edges } = knowledgeGraph;

  // Look for patterns like A->B, A->C, therefore B might relate to C
  const nodesByType = groupNodesByType(nodes);

  // Pattern: If A inhibits B and A inhibits C, then B and C might be functionally related
  for (const sourceNode of nodes) {
    const inhibitionTargets = edges
      .filter((edge: any) => edge.source === sourceNode.id && edge.relation === 'INHIBITS')
      .map((edge: any) => edge.target);

    if (inhibitionTargets.length >= 2) {
      for (let i = 0; i < inhibitionTargets.length; i++) {
        for (let j = i + 1; j < inhibitionTargets.length; j++) {
          const target1 = nodes.find((n: any) => n.id === inhibitionTargets[i]);
          const target2 = nodes.find((n: any) => n.id === inhibitionTargets[j]);

          if (target1 && target2) {
            const hypothesis = createPatternHypothesis(sourceNode, target1, target2, 'INHIBITION_PATTERN');
            hypotheses.push(hypothesis);
          }
        }
      }
    }
  }

  return hypotheses.slice(0, 3);
}

async function generateCausalChainHypotheses(
  knowledgeGraph: any,
  params: HypothesisRequest
): Promise<Hypothesis[]> {
  const hypotheses: Hypothesis[] = [];
  const { nodes, edges } = knowledgeGraph;

  // Find causal chains A->B->C and hypothesize A->C
  for (const nodeA of nodes) {
    const directTargets = edges
      .filter((edge: any) => edge.source === nodeA.id)
      .map((edge: any) => ({ target: edge.target, relation: edge.relation }));

    for (const intermediate of directTargets) {
      const nodeB = nodes.find((n: any) => n.id === intermediate.target);
      if (!nodeB) continue;

      const secondaryTargets = edges
        .filter((edge: any) => edge.source === nodeB.id)
        .map((edge: any) => ({ target: edge.target, relation: edge.relation }));

      for (const final of secondaryTargets) {
        const nodeC = nodes.find((n: any) => n.id === final.target);
        if (!nodeC || nodeC.id === nodeA.id) continue;

        // Check if A->C doesn't already exist
        const directConnection = edges.some((edge: any) =>
          edge.source === nodeA.id && edge.target === nodeC.id
        );

        if (!directConnection) {
          const hypothesis = createCausalChainHypothesis(
            nodeA, nodeB, nodeC,
            intermediate.relation, final.relation
          );
          hypotheses.push(hypothesis);
        }
      }
    }
  }

  return hypotheses.slice(0, 3);
}

async function generateCrossDomainHypotheses(
  knowledgeGraph: any,
  params: HypothesisRequest
): Promise<Hypothesis[]> {
  const hypotheses: Hypothesis[] = [];
  const { nodes } = knowledgeGraph;

  // Group nodes by type to find cross-domain connections
  const nodesByType = groupNodesByType(nodes);
  const types = Object.keys(nodesByType);

  // Generate hypotheses connecting different entity types
  for (let i = 0; i < types.length; i++) {
    for (let j = i + 1; j < types.length; j++) {
      const type1 = types[i];
      const type2 = types[j];

      const nodes1 = nodesByType[type1];
      const nodes2 = nodesByType[type2];

      // Create cross-domain hypotheses
      if (nodes1.length > 0 && nodes2.length > 0) {
        const hypothesis = createCrossDomainHypothesis(
          nodes1[0], nodes2[0], type1, type2
        );
        hypotheses.push(hypothesis);
      }
    }
  }

  return hypotheses.slice(0, 2);
}

function findCommonNeighbors(nodeId1: string, nodeId2: string, edges: any[]): string[] {
  const neighbors1 = new Set();
  const neighbors2 = new Set();

  for (const edge of edges) {
    if (edge.source === nodeId1) neighbors1.add(edge.target);
    if (edge.target === nodeId1) neighbors1.add(edge.source);
    if (edge.source === nodeId2) neighbors2.add(edge.target);
    if (edge.target === nodeId2) neighbors2.add(edge.source);
  }

  return Array.from(neighbors1).filter(neighbor => neighbors2.has(neighbor)) as string[];
}

function groupNodesByType(nodes: any[]): Record<string, any[]> {
  const grouped: Record<string, any[]> = {};
  for (const node of nodes) {
    if (!grouped[node.type]) {
      grouped[node.type] = [];
    }
    grouped[node.type].push(node);
  }
  return grouped;
}

function createGapHypothesis(node1: any, node2: any, commonNeighbors: string[]): Hypothesis {
  return {
    id: `gap_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: `Potential relationship between ${node1.label} and ${node2.label}`,
    description: `Based on shared connections through ${commonNeighbors.length} intermediate entities, ${node1.label} and ${node2.label} may have an undiscovered relationship.`,
    reasoning: `Both entities connect to: ${commonNeighbors.join(', ')}. This suggests they may operate in related pathways or have functional connections.`,
    confidence: 0.6 + (commonNeighbors.length * 0.1),
    type: 'CORRELATIONAL',
    entities: [node1.id, node2.id],
    supportingEvidence: [],
    testableExperiments: [
      `Co-expression analysis of ${node1.label} and ${node2.label}`,
      `Functional assays examining interaction between ${node1.label} and ${node2.label}`,
      `Pathway analysis including both ${node1.label} and ${node2.label}`
    ],
    generatedAt: new Date().toISOString()
  };
}

function createPatternHypothesis(sourceNode: any, target1: any, target2: any, pattern: string): Hypothesis {
  return {
    id: `pattern_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: `Functional relationship between ${target1.label} and ${target2.label}`,
    description: `Since ${sourceNode.label} affects both ${target1.label} and ${target2.label}, these targets may be functionally related or operate in the same pathway.`,
    reasoning: `Pattern analysis reveals that ${sourceNode.label} has similar effects on both targets, suggesting they may share functional properties or pathway involvement.`,
    confidence: 0.7,
    type: 'MECHANISTIC',
    entities: [target1.id, target2.id, sourceNode.id],
    supportingEvidence: [],
    testableExperiments: [
      `Comparative functional analysis of ${target1.label} and ${target2.label}`,
      `Pathway mapping to identify common networks`,
      `Protein interaction studies between ${target1.label} and ${target2.label}`
    ],
    generatedAt: new Date().toISOString()
  };
}

function createCausalChainHypothesis(nodeA: any, nodeB: any, nodeC: any, relation1: string, relation2: string): Hypothesis {
  return {
    id: `causal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: `Direct causal relationship: ${nodeA.label} affects ${nodeC.label}`,
    description: `Through the causal chain ${nodeA.label} → ${nodeB.label} → ${nodeC.label}, there may be a direct causal relationship between ${nodeA.label} and ${nodeC.label}.`,
    reasoning: `Causal transitivity suggests that if ${nodeA.label} ${relation1.toLowerCase()} ${nodeB.label} and ${nodeB.label} ${relation2.toLowerCase()} ${nodeC.label}, then ${nodeA.label} may directly influence ${nodeC.label}.`,
    confidence: 0.75,
    type: 'CAUSAL',
    entities: [nodeA.id, nodeC.id, nodeB.id],
    supportingEvidence: [],
    testableExperiments: [
      `Direct intervention study: manipulate ${nodeA.label} and measure ${nodeC.label}`,
      `Time-course analysis of ${nodeA.label} → ${nodeC.label} relationship`,
      `Dose-response studies examining ${nodeA.label} effects on ${nodeC.label}`
    ],
    generatedAt: new Date().toISOString()
  };
}

function createCrossDomainHypothesis(node1: any, node2: any, type1: string, type2: string): Hypothesis {
  return {
    id: `cross_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: `Cross-domain interaction: ${type1} and ${type2} connection`,
    description: `Potential interaction between ${node1.label} (${type1}) and ${node2.label} (${type2}) representing cross-domain biological connections.`,
    reasoning: `Cross-domain analysis suggests that entities from different biological domains (${type1} and ${type2}) may have functional interactions that bridge different biological systems.`,
    confidence: 0.5,
    type: 'PREDICTIVE',
    entities: [node1.id, node2.id],
    supportingEvidence: [],
    testableExperiments: [
      `Cross-domain interaction screening between ${type1} and ${type2} entities`,
      `Systems biology analysis of ${type1}-${type2} interactions`,
      `Bioinformatics prediction of ${node1.label}-${node2.label} interactions`
    ],
    generatedAt: new Date().toISOString()
  };
}
