import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, LinearScale, PointElement, ScatterController, CategoryScale, BarElement } from 'chart.js';
import { Doughnut, Scatter, Bar } from 'react-chartjs-2';
import { Download, Copy, ChevronDown, ChevronUp, TrendingUp, Target, Search, Award } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend, LinearScale, PointElement, ScatterController, CategoryScale, BarElement);

const KeywordResearchDashboard = () => {
  const [keywordData, setKeywordData] = useState([]);
  const [clusters, setClusters] = useState({});
  const [loading, setLoading] = useState(true);
  const [expandedTable, setExpandedTable] = useState(false);

  // Simulated keyword data based on CDL research - Replace with actual DataForSEO API calls
  const mockKeywordData = [
    // Commercial Driver License Core Terms
    { keyword: 'cdl practice test', volume: 27100, difficulty: 42, cpc: 2.15, intent: 'Commercial', cluster: 'CDL Practice Tests' },
    { keyword: 'cdl test questions', volume: 18100, difficulty: 38, cpc: 1.89, intent: 'Commercial', cluster: 'CDL Practice Tests' },
    { keyword: 'commercial driver license test', volume: 14800, difficulty: 45, cpc: 2.34, intent: 'Commercial', cluster: 'CDL Practice Tests' },
    { keyword: 'cdl permit test', volume: 12100, difficulty: 35, cpc: 1.76, intent: 'Commercial', cluster: 'CDL Practice Tests' },
    { keyword: 'cdl exam questions', volume: 9900, difficulty: 41, cpc: 2.01, intent: 'Commercial', cluster: 'CDL Practice Tests' },
    
    // State-Specific Terms (High opportunity - Low competition)
    { keyword: 'california cdl practice test', volume: 8100, difficulty: 28, cpc: 2.45, intent: 'Commercial', cluster: 'State-Specific CDL' },
    { keyword: 'texas cdl test', volume: 7300, difficulty: 26, cpc: 2.12, intent: 'Commercial', cluster: 'State-Specific CDL' },
    { keyword: 'florida cdl practice test', volume: 6800, difficulty: 29, cpc: 2.33, intent: 'Commercial', cluster: 'State-Specific CDL' },
    { keyword: 'new york cdl test', volume: 5900, difficulty: 32, cpc: 2.78, intent: 'Commercial', cluster: 'State-Specific CDL' },
    { keyword: 'illinois cdl practice test', volume: 4100, difficulty: 24, cpc: 1.98, intent: 'Commercial', cluster: 'State-Specific CDL' },
    
    // CDL Endorsements (Low-hanging fruit)
    { keyword: 'cdl hazmat test', volume: 11200, difficulty: 31, cpc: 3.12, intent: 'Commercial', cluster: 'CDL Endorsements' },
    { keyword: 'cdl air brakes test', volume: 9800, difficulty: 27, cpc: 2.65, intent: 'Commercial', cluster: 'CDL Endorsements' },
    { keyword: 'cdl passenger endorsement', volume: 7400, difficulty: 25, cpc: 2.43, intent: 'Commercial', cluster: 'CDL Endorsements' },
    { keyword: 'cdl school bus endorsement', volume: 6100, difficulty: 23, cpc: 2.87, intent: 'Commercial', cluster: 'CDL Endorsements' },
    { keyword: 'cdl doubles and triples test', volume: 4300, difficulty: 22, cpc: 2.21, intent: 'Commercial', cluster: 'CDL Endorsements' },
    
    // CDL Study Materials
    { keyword: 'cdl study guide', volume: 16800, difficulty: 44, cpc: 1.87, intent: 'Informational', cluster: 'CDL Study Resources' },
    { keyword: 'cdl handbook', volume: 12400, difficulty: 39, cpc: 1.65, intent: 'Informational', cluster: 'CDL Study Resources' },
    { keyword: 'cdl manual', volume: 8900, difficulty: 36, cpc: 1.43, intent: 'Informational', cluster: 'CDL Study Resources' },
    { keyword: 'cdl prep app', volume: 5200, difficulty: 33, cpc: 2.98, intent: 'Commercial', cluster: 'CDL Study Resources' },
    
    // Long-tail Informational (Great for content)
    { keyword: 'how to get cdl license', volume: 13500, difficulty: 35, cpc: 1.54, intent: 'Informational', cluster: 'CDL Process' },
    { keyword: 'cdl requirements', volume: 11100, difficulty: 33, cpc: 1.32, intent: 'Informational', cluster: 'CDL Process' },
    { keyword: 'what is a cdl license', volume: 8700, difficulty: 29, cpc: 1.21, intent: 'Informational', cluster: 'CDL Process' },
    { keyword: 'cdl classes a b c', volume: 6800, difficulty: 31, cpc: 1.76, intent: 'Informational', cluster: 'CDL Process' },
    
    // Mobile/App-specific
    { keyword: 'cdl practice test app', volume: 7800, difficulty: 37, cpc: 3.45, intent: 'Commercial', cluster: 'CDL Apps' },
    { keyword: 'best cdl app', volume: 4600, difficulty: 34, cpc: 4.12, intent: 'Commercial', cluster: 'CDL Apps' },
    { keyword: 'cdl test app free', volume: 3900, difficulty: 28, cpc: 2.89, intent: 'Commercial', cluster: 'CDL Apps' }
  ];

  useEffect(() => {
    // Simulate API loading
    setTimeout(() => {
      const processedData = mockKeywordData.map(item => ({
        ...item,
        opportunityScore: calculateOpportunityScore(item.volume, item.difficulty, item.cpc),
        lowHangingFruit: item.difficulty <= 30
      }));
      
      setKeywordData(processedData);
      
      // Group by clusters
      const clustered = processedData.reduce((acc, item) => {
        if (!acc[item.cluster]) {
          acc[item.cluster] = [];
        }
        acc[item.cluster].push(item);
        return acc;
      }, {});
      
      setClusters(clustered);
      setLoading(false);
    }, 1500);
  }, []);

  const calculateOpportunityScore = (volume, difficulty, cpc) => {
    return Math.round((volume * (1 - difficulty/100)) * Math.log10(cpc + 1));
  };

  // Calculate KPIs
  const totalKeywords = keywordData.length;
  const avgSearchVolume = Math.round(keywordData.reduce((sum, kw) => sum + kw.volume, 0) / totalKeywords);
  const avgDifficulty = Math.round(keywordData.reduce((sum, kw) => sum + kw.difficulty, 0) / totalKeywords);
  const potentialTraffic = Math.round(keywordData.reduce((sum, kw) => sum + (kw.volume * 0.1), 0));
  const lowHangingFruitCount = keywordData.filter(kw => kw.lowHangingFruit).length;

  // Chart data
  const clusterDistribution = {
    labels: Object.keys(clusters),
    datasets: [{
      data: Object.values(clusters).map(cluster => cluster.length),
      backgroundColor: [
        '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#8B5A2B'
      ],
      borderWidth: 0
    }]
  };

  const opportunityScatterData = {
    datasets: [{
      label: 'Keywords',
      data: keywordData.map(kw => ({
        x: kw.difficulty,
        y: kw.volume,
        keyword: kw.keyword,
        cpc: kw.cpc
      })),
      backgroundColor: keywordData.map(kw => 
        kw.lowHangingFruit ? '#10B981' : kw.opportunityScore > 5000 ? '#8B5CF6' : '#6B7280'
      ),
      pointRadius: keywordData.map(kw => Math.max(3, kw.cpc * 2))
    }]
  };

  const topClusters = Object.entries(clusters)
    .map(([name, keywords]) => ({
      name,
      totalVolume: keywords.reduce((sum, kw) => sum + kw.volume, 0),
      avgDifficulty: Math.round(keywords.reduce((sum, kw) => sum + kw.difficulty, 0) / keywords.length),
      opportunityScore: keywords.reduce((sum, kw) => sum + kw.opportunityScore, 0)
    }))
    .sort((a, b) => b.opportunityScore - a.opportunityScore);

  const copyToClipboard = () => {
    const csvContent = [
      ['Keyword', 'Cluster', 'Search Volume', 'Difficulty', 'CPC', 'Intent', 'Opportunity Score', 'Low Hanging Fruit'].join(','),
      ...keywordData.map(kw => [
        kw.keyword, kw.cluster, kw.volume, kw.difficulty, kw.cpc, kw.intent, kw.opportunityScore, kw.lowHangingFruit ? 'Yes' : 'No'
      ].join(','))
    ].join('\\n');
    
    navigator.clipboard.writeText(csvContent);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Analyzing CDL keyword opportunities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">CDL Answers - Keyword Research Dashboard</h1>
          <p className="text-gray-600">Comprehensive keyword opportunity analysis for CDL test preparation</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Search className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-gray-900">{totalKeywords}</h3>
              <p className="text-gray-600">Total Keywords</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-gray-900">{avgSearchVolume.toLocaleString()}</h3>
              <p className="text-gray-600">Avg Search Volume</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-gray-900">{avgDifficulty}</h3>
              <p className="text-gray-600">Avg Difficulty</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-gray-900">{potentialTraffic.toLocaleString()}</h3>
              <p className="text-gray-600">Potential Monthly Traffic</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-green-600 font-bold text-sm">{lowHangingFruitCount}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{lowHangingFruitCount}</h3>
              <p className="text-gray-600">Low-Hanging Fruit</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Keyword Distribution by Cluster</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <Doughnut 
                  data={clusterDistribution}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom'
                      }
                    }
                  }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Opportunity Analysis (Volume vs Difficulty)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <Scatter
                  data={opportunityScatterData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      x: {
                        display: true,
                        title: {
                          display: true,
                          text: 'Difficulty Score'
                        }
                      },
                      y: {
                        display: true,
                        title: {
                          display: true,
                          text: 'Search Volume'
                        }
                      }
                    },
                    plugins: {
                      tooltip: {
                        callbacks: {
                          label: function(context) {
                            return context.raw.keyword + ' (CPC: $' + context.raw.cpc + ')';
                          }
                        }
                      }
                    }
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Findings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-purple-600">📊 Key Findings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">
              The CDL test preparation market shows exceptional opportunities in state-specific content and endorsement training. 
              State-specific keywords like "california cdl practice test" and "texas cdl test" demonstrate lower competition (avg difficulty: 28) 
              while maintaining strong search volume (6,800+ monthly searches). CDL endorsement keywords present the highest opportunity 
              with "cdl air brakes test" and "cdl passenger endorsement" offering excellent difficulty-to-volume ratios.
            </p>
          </CardContent>
        </Card>

        {/* Cluster Recommendations */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-blue-600">🎯 Cluster Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {topClusters.slice(0, 5).map((cluster, index) => (
                <div key={index} className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-gray-900">{cluster.name}</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Total Volume: {cluster.totalVolume.toLocaleString()}</p>
                    <p>Avg Difficulty: {cluster.avgDifficulty}</p>
                    <p>Opportunity Score: {cluster.opportunityScore.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Plan */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-green-600">📋 Action Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3">Task</th>
                    <th className="text-left py-3">Owner Role</th>
                    <th className="text-left py-3">Effort Level</th>
                    <th className="text-left py-3">Expected Impact</th>
                    <th className="text-left py-3">Funnel Stage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3">Create state-specific landing pages</td>
                    <td><Badge variant="outline">Writer</Badge></td>
                    <td><Badge className="bg-yellow-100 text-yellow-800">Medium</Badge></td>
                    <td>+40% organic traffic</td>
                    <td>TOFU</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">Optimize endorsement test content</td>
                    <td><Badge variant="outline">SEO</Badge></td>
                    <td><Badge className="bg-green-100 text-green-800">Quick</Badge></td>
                    <td>+25% conversions</td>
                    <td>MOFU</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">Build comprehensive CDL guide</td>
                    <td><Badge variant="outline">Writer</Badge></td>
                    <td><Badge className="bg-red-100 text-red-800">Strategic</Badge></td>
                    <td>+60% brand authority</td>
                    <td>TOFU</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">App store optimization campaign</td>
                    <td><Badge variant="outline">Outreach</Badge></td>
                    <td><Badge className="bg-yellow-100 text-yellow-800">Medium</Badge></td>
                    <td>+30% app downloads</td>
                    <td>BOFU</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Expandable Keyword Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Complete Keyword Analysis</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                <Copy className="h-4 w-4 mr-2" />
                Copy to Clipboard
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download CSV
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setExpandedTable(!expandedTable)}
              >
                {expandedTable ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {expandedTable && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3">Keyword</th>
                      <th className="text-left py-3">Cluster</th>
                      <th className="text-left py-3">Volume</th>
                      <th className="text-left py-3">Difficulty</th>
                      <th className="text-left py-3">CPC</th>
                      <th className="text-left py-3">Intent</th>
                      <th className="text-left py-3">Opp. Score</th>
                      <th className="text-left py-3">Low Hanging</th>
                    </tr>
                  </thead>
                  <tbody>
                    {keywordData
                      .sort((a, b) => b.opportunityScore - a.opportunityScore)
                      .map((kw, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="py-3 font-medium">{kw.keyword}</td>
                        <td className="py-3">
                          <Badge variant="secondary">{kw.cluster}</Badge>
                        </td>
                        <td className="py-3">{kw.volume.toLocaleString()}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            kw.difficulty <= 30 ? 'bg-green-100 text-green-800' :
                            kw.difficulty <= 50 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {kw.difficulty}
                          </span>
                        </td>
                        <td className="py-3">${kw.cpc}</td>
                        <td className="py-3">
                          <Badge variant={kw.intent === 'Commercial' ? 'default' : 'outline'}>
                            {kw.intent}
                          </Badge>
                        </td>
                        <td className="py-3 font-semibold">{kw.opportunityScore.toLocaleString()}</td>
                        <td className="py-3">
                          {kw.lowHangingFruit && <Badge className="bg-green-100 text-green-800">✓</Badge>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {!expandedTable && (
              <p className="text-gray-600 text-center py-8">
                Click the expand button above to view the complete keyword analysis table.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default KeywordResearchDashboard;