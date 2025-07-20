import { NextRequest, NextResponse } from 'next/server';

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

interface ExperimentRequest {
  hypothesis_id?: string;
  research_question?: string;
  entities?: string[];
  experiment_types?: string[];
  budget_range?: string;
  timeline_constraint?: string;
}

export async function POST(request: NextRequest) {
  try {
    const params: ExperimentRequest = await request.json();

    // Generate experiment designs based on different approaches
    const experiments = await generateExperimentDesigns(params);

    return NextResponse.json({
      success: true,
      experiments,
      metadata: {
        total_designs: experiments.length,
        design_types: [...new Set(experiments.map(e => e.type))],
        generated_at: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error generating experiment designs:', error);
    return NextResponse.json(
      { error: 'Failed to generate experiment designs' },
      { status: 500 }
    );
  }
}

async function generateExperimentDesigns(params: ExperimentRequest): Promise<ExperimentDesign[]> {
  const designs: ExperimentDesign[] = [];

  // Generate different types of experiments based on the research question
  if (params.entities && params.entities.length >= 2) {
    // Interaction studies
    designs.push(await generateInteractionExperiment(params));

    // Functional analysis
    designs.push(await generateFunctionalAnalysisExperiment(params));

    // Mechanistic studies
    designs.push(await generateMechanisticExperiment(params));
  }

  // Computational approaches
  designs.push(await generateComputationalExperiment(params));

  // Filter based on constraints
  return filterByConstraints(designs, params);
}

async function generateInteractionExperiment(params: ExperimentRequest): Promise<ExperimentDesign> {
  const entities = params.entities || [];
  const entity1 = entities[0] || 'Entity A';
  const entity2 = entities[1] || 'Entity B';

  return {
    id: `interaction_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: `${entity1}-${entity2} Interaction Analysis`,
    type: 'IN_VITRO',
    objective: `Investigate the direct interaction between ${entity1} and ${entity2} and characterize their binding affinity and functional consequences.`,
    hypothesis: params.research_question || `${entity1} directly interacts with ${entity2} with measurable binding affinity.`,
    methodology: {
      overview: `Multi-tiered approach combining biophysical, biochemical, and cellular assays to characterize ${entity1}-${entity2} interactions.`,
      materials: [
        `Recombinant ${entity1} protein`,
        `Recombinant ${entity2} protein`,
        'Cell culture media and reagents',
        'Protein purification systems',
        'Biophysical analysis instruments'
      ],
      procedures: [
        `Express and purify ${entity1} and ${entity2} proteins`,
        'Perform surface plasmon resonance (SPR) binding assays',
        'Conduct co-immunoprecipitation experiments',
        'Analyze protein-protein interactions using fluorescence resonance energy transfer (FRET)',
        'Validate interactions in cellular context using proximity ligation assays'
      ],
      controls: [
        'Negative control proteins with no expected interaction',
        'Known positive control protein pairs',
        'Buffer-only controls for all assays',
        'Mock-transfected cells for cellular assays'
      ],
      measurements: [
        'Binding kinetics (kon, koff, KD)',
        'Fluorescence intensity changes',
        'Co-immunoprecipitation efficiency',
        'Cellular localization patterns',
        'Functional readouts in cellular assays'
      ]
    },
    timeline: {
      duration: '6 months',
      phases: [
        {
          phase: 'Protein Production',
          duration: '6 weeks',
          activities: ['Cloning', 'Expression optimization', 'Purification']
        },
        {
          phase: 'Biophysical Analysis',
          duration: '8 weeks',
          activities: ['SPR experiments', 'FRET analysis', 'Binding kinetics']
        },
        {
          phase: 'Cellular Validation',
          duration: '8 weeks',
          activities: ['Cell culture', 'Co-IP experiments', 'Functional assays']
        },
        {
          phase: 'Data Analysis',
          duration: '4 weeks',
          activities: ['Statistical analysis', 'Report preparation', 'Manuscript writing']
        }
      ]
    },
    resources: {
      equipment: [
        'Surface plasmon resonance instrument',
        'Fluorescence spectrophotometer',
        'Cell culture facilities',
        'Protein purification systems',
        'Microscopy equipment'
      ],
      personnel: [
        'Research scientist (0.5 FTE)',
        'Graduate student (1.0 FTE)',
        'Technician (0.25 FTE)'
      ],
      budget_estimate: '$75,000 - $100,000'
    },
    expected_outcomes: {
      primary: [
        `Quantitative binding affinity between ${entity1} and ${entity2}`,
        'Validation of direct protein-protein interaction',
        'Characterization of binding kinetics'
      ],
      secondary: [
        'Cellular localization of interaction',
        'Functional consequences of interaction',
        'Structural insights into binding interface'
      ]
    },
    risk_assessment: {
      technical_risks: [
        'Protein expression and purification challenges',
        'Low binding affinity below detection limits',
        'Protein stability issues',
        'Interference from cellular components'
      ],
      mitigation_strategies: [
        'Optimize expression systems and purification protocols',
        'Use multiple complementary assay methods',
        'Include protein stability controls',
        'Validate in multiple cellular contexts'
      ]
    },
    statistical_plan: {
      sample_size: 'N=3-6 independent experiments per condition',
      analysis_methods: [
        'Two-way ANOVA for multi-factor comparisons',
        'Non-linear regression for binding kinetics',
        'Students t-test for pairwise comparisons'
      ],
      significance_criteria: 'p < 0.05 with appropriate multiple testing correction'
    },
    feasibility_score: 0.8,
    innovation_score: 0.7,
    generated_at: new Date().toISOString()
  };
}

async function generateFunctionalAnalysisExperiment(params: ExperimentRequest): Promise<ExperimentDesign> {
  const entities = params.entities || [];
  const target_entity = entities[0] || 'Target Entity';

  return {
    id: `functional_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: `Functional Characterization of ${target_entity}`,
    type: 'IN_VIVO',
    objective: `Determine the functional role of ${target_entity} in relevant biological pathways and processes.`,
    hypothesis: params.research_question || `${target_entity} plays a critical functional role in its associated biological pathway.`,
    methodology: {
      overview: `Comprehensive functional analysis using genetic perturbation, phenotypic characterization, and pathway analysis.`,
      materials: [
        'Model organism (mouse/zebrafish/cell lines)',
        'CRISPR/Cas9 gene editing tools',
        'Phenotyping equipment',
        'RNA sequencing reagents',
        'Histological staining materials'
      ],
      procedures: [
        `Generate ${target_entity} knockout/knockdown models`,
        'Perform comprehensive phenotypic analysis',
        'Conduct RNA-seq to identify pathway changes',
        'Analyze protein expression and localization',
        'Perform rescue experiments with functional variants'
      ],
      controls: [
        'Wild-type control organisms',
        'Non-targeting control (for knockdown)',
        'Vehicle-treated controls',
        'Sham-operated controls (if applicable)'
      ],
      measurements: [
        'Survival and growth rates',
        'Behavioral phenotypes',
        'Gene expression profiles',
        'Protein levels and modifications',
        'Histological changes'
      ]
    },
    timeline: {
      duration: '12 months',
      phases: [
        {
          phase: 'Model Generation',
          duration: '12 weeks',
          activities: ['CRISPR design', 'Microinjection', 'Founder screening']
        },
        {
          phase: 'Phenotypic Analysis',
          duration: '20 weeks',
          activities: ['Breeding', 'Phenotyping', 'Behavioral testing']
        },
        {
          phase: 'Molecular Analysis',
          duration: '16 weeks',
          activities: ['RNA-seq', 'Protein analysis', 'Pathway mapping']
        },
        {
          phase: 'Validation',
          duration: '4 weeks',
          activities: ['Rescue experiments', 'Data integration', 'Reporting']
        }
      ]
    },
    resources: {
      equipment: [
        'Animal facility access',
        'CRISPR/Cas9 injection setup',
        'RNA sequencing platform',
        'Behavioral testing apparatus',
        'Histology equipment'
      ],
      personnel: [
        'Postdoctoral researcher (1.0 FTE)',
        'Research technician (0.5 FTE)',
        'Animal facility staff support'
      ],
      budget_estimate: '$150,000 - $200,000'
    },
    expected_outcomes: {
      primary: [
        `Functional characterization of ${target_entity} role`,
        'Identification of downstream pathways',
        'Phenotypic consequences of loss-of-function'
      ],
      secondary: [
        'Tissue-specific functions',
        'Developmental stage dependencies',
        'Interaction networks'
      ]
    },
    risk_assessment: {
      technical_risks: [
        'Embryonic lethality',
        'Compensatory mechanisms',
        'Off-target effects',
        'Variable penetrance'
      ],
      mitigation_strategies: [
        'Use conditional knockout approaches',
        'Include multiple alleles/approaches',
        'Validate with independent methods',
        'Analyze multiple generations'
      ]
    },
    statistical_plan: {
      sample_size: 'N=10-20 animals per group, power analysis-based',
      analysis_methods: [
        'Survival analysis (Kaplan-Meier)',
        'Differential expression analysis (DESeq2)',
        'Pathway enrichment analysis',
        'Mixed-effects models for repeated measures'
      ],
      significance_criteria: 'FDR < 0.05 for transcriptomics, p < 0.05 for phenotypes'
    },
    feasibility_score: 0.7,
    innovation_score: 0.8,
    generated_at: new Date().toISOString()
  };
}

async function generateMechanisticExperiment(params: ExperimentRequest): Promise<ExperimentDesign> {
  const entities = params.entities || [];

  return {
    id: `mechanistic_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: `Mechanistic Analysis of Pathway Interactions`,
    type: 'IN_VITRO',
    objective: 'Elucidate the molecular mechanisms underlying the observed biological phenomena.',
    hypothesis: params.research_question || 'The observed effects are mediated through specific molecular mechanisms that can be characterized and manipulated.',
    methodology: {
      overview: 'Multi-level mechanistic analysis combining biochemical, cellular, and molecular approaches.',
      materials: [
        'Cell culture systems',
        'Biochemical assay reagents',
        'Signal transduction pathway modulators',
        'Western blot and qPCR reagents',
        'Live cell imaging systems'
      ],
      procedures: [
        'Time-course analysis of pathway activation',
        'Dose-response studies with pathway modulators',
        'Signal transduction cascade mapping',
        'Real-time monitoring of cellular responses',
        'Mechanistic validation with specific inhibitors'
      ],
      controls: [
        'Vehicle-treated controls',
        'Known pathway activators/inhibitors',
        'Mock-treated cells',
        'Pathway-specific positive controls'
      ],
      measurements: [
        'Protein phosphorylation states',
        'Gene expression changes',
        'Enzymatic activities',
        'Cellular metabolic states',
        'Temporal dynamics of responses'
      ]
    },
    timeline: {
      duration: '8 months',
      phases: [
        {
          phase: 'Assay Development',
          duration: '6 weeks',
          activities: ['Assay optimization', 'Control validation', 'Protocol standardization']
        },
        {
          phase: 'Mechanistic Mapping',
          duration: '16 weeks',
          activities: ['Pathway analysis', 'Time-course studies', 'Inhibitor screens']
        },
        {
          phase: 'Validation',
          duration: '8 weeks',
          activities: ['Independent validation', 'Mechanism confirmation', 'Model refinement']
        },
        {
          phase: 'Integration',
          duration: '2 weeks',
          activities: ['Data integration', 'Model development', 'Reporting']
        }
      ]
    },
    resources: {
      equipment: [
        'Cell culture facilities',
        'Live cell imaging system',
        'Plate readers',
        'Western blot equipment',
        'qPCR machines'
      ],
      personnel: [
        'Research scientist (0.75 FTE)',
        'Graduate student (1.0 FTE)'
      ],
      budget_estimate: '$60,000 - $80,000'
    },
    expected_outcomes: {
      primary: [
        'Detailed molecular mechanism map',
        'Key regulatory nodes identification',
        'Temporal dynamics characterization'
      ],
      secondary: [
        'Potential therapeutic targets',
        'Biomarker candidates',
        'Pathway crosstalk mechanisms'
      ]
    },
    risk_assessment: {
      technical_risks: [
        'Complex pathway interactions',
        'Cell-type specific responses',
        'Technical assay limitations',
        'Data interpretation challenges'
      ],
      mitigation_strategies: [
        'Use multiple cell types',
        'Employ orthogonal validation methods',
        'Include pathway experts in analysis',
        'Regular data review and interpretation'
      ]
    },
    statistical_plan: {
      sample_size: 'N=4-6 independent experiments per condition',
      analysis_methods: [
        'Time-series analysis',
        'Dose-response curve fitting',
        'Pathway enrichment analysis',
        'Network analysis methods'
      ],
      significance_criteria: 'p < 0.05 with Bonferroni correction for multiple comparisons'
    },
    feasibility_score: 0.85,
    innovation_score: 0.75,
    generated_at: new Date().toISOString()
  };
}

async function generateComputationalExperiment(params: ExperimentRequest): Promise<ExperimentDesign> {
  return {
    id: `computational_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: 'Computational Modeling and Prediction',
    type: 'COMPUTATIONAL',
    objective: 'Develop computational models to predict and validate biological interactions and outcomes.',
    hypothesis: params.research_question || 'Computational approaches can accurately model and predict biological phenomena of interest.',
    methodology: {
      overview: 'Integrate multi-omics data and machine learning approaches for predictive modeling.',
      materials: [
        'High-performance computing resources',
        'Multi-omics datasets',
        'Machine learning frameworks',
        'Structural biology databases',
        'Pathway databases'
      ],
      procedures: [
        'Data integration and preprocessing',
        'Feature selection and engineering',
        'Model development and training',
        'Cross-validation and testing',
        'Prediction validation with experimental data'
      ],
      controls: [
        'Random data controls',
        'Known positive/negative examples',
        'Cross-validation sets',
        'Independent test datasets'
      ],
      measurements: [
        'Model accuracy metrics',
        'Prediction confidence scores',
        'Feature importance rankings',
        'Cross-validation performance',
        'Experimental validation rates'
      ]
    },
    timeline: {
      duration: '4 months',
      phases: [
        {
          phase: 'Data Collection',
          duration: '2 weeks',
          activities: ['Database mining', 'Data cleaning', 'Format standardization']
        },
        {
          phase: 'Model Development',
          duration: '8 weeks',
          activities: ['Feature engineering', 'Algorithm selection', 'Model training']
        },
        {
          phase: 'Validation',
          duration: '6 weeks',
          activities: ['Cross-validation', 'Independent testing', 'Performance optimization']
        },
        {
          phase: 'Deployment',
          duration: '2 weeks',
          activities: ['Model finalization', 'Documentation', 'Results interpretation']
        }
      ]
    },
    resources: {
      equipment: [
        'High-performance computing cluster',
        'GPU resources for deep learning',
        'Large storage systems',
        'Network infrastructure'
      ],
      personnel: [
        'Computational biologist (1.0 FTE)',
        'Data scientist (0.5 FTE)',
        'Bioinformatics specialist (0.25 FTE)'
      ],
      budget_estimate: '$40,000 - $60,000'
    },
    expected_outcomes: {
      primary: [
        'Validated predictive models',
        'Key feature identifications',
        'Prediction accuracy assessments'
      ],
      secondary: [
        'Novel hypothesis generation',
        'Experimental design guidance',
        'Biomarker discoveries'
      ]
    },
    risk_assessment: {
      technical_risks: [
        'Data quality issues',
        'Model overfitting',
        'Computational resource limitations',
        'Integration challenges'
      ],
      mitigation_strategies: [
        'Rigorous data quality control',
        'Cross-validation strategies',
        'Cloud computing alternatives',
        'Standardized data formats'
      ]
    },
    statistical_plan: {
      sample_size: 'Dataset-dependent, minimum 1000 samples per class',
      analysis_methods: [
        'Cross-validation (k-fold)',
        'ROC/AUC analysis',
        'Feature importance ranking',
        'Bootstrap confidence intervals'
      ],
      significance_criteria: 'AUC > 0.7, p < 0.05 for feature significance'
    },
    feasibility_score: 0.9,
    innovation_score: 0.85,
    generated_at: new Date().toISOString()
  };
}

function filterByConstraints(designs: ExperimentDesign[], params: ExperimentRequest): ExperimentDesign[] {
  let filtered = [...designs];

  // Filter by budget if specified
  if (params.budget_range) {
    // Simple budget filtering logic
    const budgetMap = {
      'low': 0.7,
      'medium': 0.8,
      'high': 0.9
    };
    const threshold = budgetMap[params.budget_range as keyof typeof budgetMap] || 0.8;
    filtered = filtered.filter(d => d.feasibility_score >= threshold);
  }

  // Filter by timeline if specified
  if (params.timeline_constraint) {
    // Simple timeline filtering
    const maxMonths = params.timeline_constraint === 'short' ? 6 :
                     params.timeline_constraint === 'medium' ? 12 : 24;
    filtered = filtered.filter(d => {
      const duration = parseInt(d.timeline.duration);
      return duration <= maxMonths;
    });
  }

  // Sort by combined feasibility and innovation scores
  return filtered.sort((a, b) =>
    (b.feasibility_score + b.innovation_score) - (a.feasibility_score + a.innovation_score)
  );
}
