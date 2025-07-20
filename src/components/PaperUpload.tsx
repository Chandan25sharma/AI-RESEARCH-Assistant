'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Loader2,
  Download,
  Eye,
  Trash2
} from 'lucide-react';

interface ProcessedPaper {
  id: string;
  title: string;
  abstract: string;
  content: string;
  sections: any;
  entities: any[];
  relationships: any[];
  uploadedAt: string;
}

interface PaperUploadProps {
  onStatsUpdate: (stats: any) => void;
}

export default function PaperUpload({ onStatsUpdate }: PaperUploadProps) {
  const [papers, setPapers] = useState<ProcessedPaper[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedPaper, setSelectedPaper] = useState<ProcessedPaper | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    for (const file of acceptedFiles) {
      await uploadPaper(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    multiple: true
  });

  const uploadPaper = async (file: File) => {
    setUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      const response = await fetch('/api/papers/upload', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setPapers(prev => [...prev, result.paper]);

          // Update knowledge graph
          await updateKnowledgeGraph(result.paper);

          // Update stats
          onStatsUpdate({
            papers: papers.length + 1,
            entities: result.paper.entities.length,
            hypotheses: 0,
            experiments: 0
          });
        }
      } else {
        throw new Error('Failed to upload paper');
      }
    } catch (error) {
      console.error('Error uploading paper:', error);
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  };

  const updateKnowledgeGraph = async (paper: ProcessedPaper) => {
    try {
      await fetch('/api/knowledge-graph', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          paperId: paper.id,
          entities: paper.entities,
          relationships: paper.relationships
        }),
      });
    } catch (error) {
      console.error('Error updating knowledge graph:', error);
    }
  };

  const deletePaper = (paperId: string) => {
    setPapers(prev => prev.filter(p => p.id !== paperId));
    setSelectedPaper(null);
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Scientific Papers
          </CardTitle>
          <CardDescription>
            Upload PDF papers for AI-driven analysis and knowledge extraction
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-slate-300 dark:border-slate-600 hover:border-slate-400'
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                <Upload className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              {isDragActive ? (
                <p className="text-lg font-medium">Drop the papers here...</p>
              ) : (
                <div>
                  <p className="text-lg font-medium mb-2">
                    Drag & drop PDF papers here, or click to select
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Supports multiple PDF files
                  </p>
                </div>
              )}
            </div>
          </div>

          {uploading && (
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">Processing paper...</span>
              </div>
              <Progress value={uploadProgress} className="w-full" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Papers List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Uploaded Papers ({papers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <div className="space-y-3">
                {papers.map((paper) => (
                  <div
                    key={paper.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedPaper?.id === paper.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                    }`}
                    onClick={() => setSelectedPaper(paper)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">
                          {paper.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          {paper.entities.length} entities • {paper.relationships.length} relationships
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="secondary" className="text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Processed
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPaper(paper);
                          }}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            deletePaper(paper.id);
                          }}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {papers.length === 0 && (
                  <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                    No papers uploaded yet
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Paper Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Paper Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedPaper ? (
              <ScrollArea className="h-96">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Title</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {selectedPaper.title}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2">Abstract</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {selectedPaper.abstract || 'No abstract available'}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2">
                      Extracted Entities ({selectedPaper.entities.length})
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedPaper.entities.slice(0, 10).map((entity, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {entity.text}
                        </Badge>
                      ))}
                      {selectedPaper.entities.length > 10 && (
                        <Badge variant="secondary" className="text-xs">
                          +{selectedPaper.entities.length - 10} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2">
                      Relationships ({selectedPaper.relationships.length})
                    </h4>
                    <div className="space-y-2">
                      {selectedPaper.relationships.slice(0, 5).map((rel, index) => (
                        <div key={index} className="text-xs p-2 bg-slate-50 dark:bg-slate-800 rounded">
                          <span className="font-medium">{rel.source}</span>
                          <span className="text-slate-500 mx-2">{rel.relation}</span>
                          <span className="font-medium">{rel.target}</span>
                        </div>
                      ))}
                      {selectedPaper.relationships.length > 5 && (
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          +{selectedPaper.relationships.length - 5} more relationships
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2">Processing Details</h4>
                    <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                      <p>Uploaded: {new Date(selectedPaper.uploadedAt).toLocaleString()}</p>
                      <p>Content length: {selectedPaper.content.length} characters</p>
                      <p>Sections: {Object.keys(selectedPaper.sections).length}</p>
                    </div>
                  </div>
                </div>
              </ScrollArea>
            ) : (
              <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                Select a paper to view details
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
