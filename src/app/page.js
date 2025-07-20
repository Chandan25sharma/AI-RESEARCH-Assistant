'use client';

import { useState } from 'react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          AI Research Assistant
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Autonomous research discovery through AI-driven knowledge synthesis
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border shadow">
            <h3 className="text-sm font-medium mb-2">Research Papers</h3>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-slate-500">PDF documents processed</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border shadow">
            <h3 className="text-sm font-medium mb-2">Knowledge Entities</h3>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-slate-500">Extracted concepts & relationships</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border shadow">
            <h3 className="text-sm font-medium mb-2">AI Hypotheses</h3>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-slate-500">Generated research ideas</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border shadow">
            <h3 className="text-sm font-medium mb-2">Experiments</h3>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-slate-500">Designed protocols</p>
          </div>
        </div>
        
        <div className="mt-8 bg-white dark:bg-slate-800 rounded-lg p-6 border shadow">
          <h2 className="text-xl font-semibold mb-4">Welcome to AI Research Assistant</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Your AI-powered research companion for autonomous discovery. Get started by uploading research papers, 
            exploring the knowledge graph, or generating new hypotheses from existing research.
          </p>
          
          <div className="mt-6 space-y-4">
            <button 
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition-colors"
              onClick={() => setActiveTab('upload')}
            >
              Upload Research Paper
            </button>
            <button 
              className="w-full bg-green-600 text-white px-4 py-3 rounded-md hover:bg-green-700 transition-colors"
              onClick={() => setActiveTab('hypothesis')}
            >
              Generate Hypothesis
            </button>
            <button 
              className="w-full bg-purple-600 text-white px-4 py-3 rounded-md hover:bg-purple-700 transition-colors"
              onClick={() => setActiveTab('graph')}
            >
              View Knowledge Graph
            </button>
          </div>
        </div>
        
        {activeTab !== 'overview' && (
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border">
            <p className="text-blue-800 dark:text-blue-200">
              Selected tab: {activeTab}. Feature integration coming soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
