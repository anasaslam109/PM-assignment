import React, { useState, useMemo } from 'react';
import { Search, BookOpen, GitCompare, Layers, Bookmark, Menu, X, ChevronRight, Download, TrendingUp } from 'lucide-react';

const STANDARDS_DATA = {
  pmbok: {
    name: 'PMBOK 7th Edition',
    fullName: 'Project Management Body of Knowledge',
    color: 'blue',
    sections: [
      {
        id: 'pmbok-1',
        title: '1. Introduction',
        content: 'PMBOK Guide provides guidelines for managing individual projects and defines project management related concepts. It describes the project management life cycle and related processes, as well as the project life cycle.',
        subsections: ['1.1 Purpose', '1.2 Audience', '1.3 Structure']
      },
      {
        id: 'pmbok-2',
        title: '2. Project Performance Domains',
        content: 'Performance domains are interactive, interrelated, and interdependent areas of focus that work in unison to achieve desired project outcomes. The eight performance domains are: Stakeholders, Team, Development Approach and Life Cycle, Planning, Project Work, Delivery, Measurement, and Uncertainty.',
        subsections: ['2.1 Stakeholder Domain', '2.2 Team Domain', '2.3 Development Approach', '2.4 Planning Domain', '2.5 Project Work Domain', '2.6 Delivery Domain', '2.7 Measurement Domain', '2.8 Uncertainty Domain']
      },
      {
        id: 'pmbok-3',
        title: '3. Stakeholder Performance Domain',
        content: 'The Stakeholder Performance Domain addresses activities and functions associated with stakeholders. Effective stakeholder engagement involves understanding stakeholder needs, analyzing their influence, developing strategies for engagement, and maintaining stakeholder engagement throughout the project lifecycle.',
        subsections: ['3.1 Stakeholder Identification', '3.2 Stakeholder Analysis', '3.3 Engagement Strategies', '3.4 Monitoring Engagement']
      },
      {
        id: 'pmbok-4',
        title: '4. Risk Management',
        content: 'Risk management in PMBOK 7 is integrated into the Uncertainty Performance Domain. It involves identifying, analyzing, and responding to uncertainty throughout the project. This includes both threats and opportunities that may affect project objectives.',
        subsections: ['4.1 Risk Identification', '4.2 Risk Analysis', '4.3 Risk Response', '4.4 Risk Monitoring']
      },
      {
        id: 'pmbok-5',
        title: '5. Tailoring Considerations',
        content: 'Projects exist in unique contexts and require tailoring of approaches, governance, and processes. Tailoring involves adapting the project management approach to fit the organizational culture, stakeholder needs, project characteristics, and other factors.',
        subsections: ['5.1 Tailoring Process', '5.2 Selection Criteria', '5.3 Implementation']
      }
    ]
  },
  prince2: {
    name: 'PRINCE2',
    fullName: 'PRojects IN Controlled Environments',
    color: 'purple',
    sections: [
      {
        id: 'prince2-1',
        title: '1. Introduction to PRINCE2',
        content: 'PRINCE2 is a structured project management method based on seven principles, seven themes, and seven processes. It emphasizes dividing projects into manageable stages with defined control points.',
        subsections: ['1.1 Overview', '1.2 Principles', '1.3 Benefits']
      },
      {
        id: 'prince2-2',
        title: '2. Seven Principles',
        content: 'PRINCE2 is based on seven core principles: Continued Business Justification, Learn from Experience, Defined Roles and Responsibilities, Manage by Stages, Manage by Exception, Focus on Products, and Tailor to Suit the Project Environment.',
        subsections: ['2.1 Business Justification', '2.2 Learn from Experience', '2.3 Defined Roles', '2.4 Manage by Stages', '2.5 Manage by Exception', '2.6 Focus on Products', '2.7 Tailor']
      },
      {
        id: 'prince2-3',
        title: '3. Organization Theme',
        content: 'The Organization theme defines accountability and establishes effective communication within the project. It defines the project management team structure with specific roles including Project Board, Project Manager, and Team Manager.',
        subsections: ['3.1 Project Board', '3.2 Project Manager', '3.3 Team Manager', '3.4 Project Assurance']
      },
      {
        id: 'prince2-4',
        title: '4. Risk Theme',
        content: 'The Risk theme in PRINCE2 provides an approach to manage uncertainty. It involves identifying, assessing, and controlling uncertainty throughout the project. Risk management is continuous and should be applied across all stages.',
        subsections: ['4.1 Risk Management Approach', '4.2 Risk Identification', '4.3 Risk Assessment', '4.4 Risk Response']
      },
      {
        id: 'prince2-5',
        title: '5. Change Theme',
        content: 'The Change theme addresses how project issues are identified, assessed, and controlled. It ensures that project products remain fit for purpose and the project remains viable during delivery.',
        subsections: ['5.1 Issue Management', '5.2 Configuration Management', '5.3 Change Control']
      }
    ]
  },
  iso: {
    name: 'ISO 21500/21502',
    fullName: 'International Organization for Standardization',
    color: 'green',
    sections: [
      {
        id: 'iso-1',
        title: '1. Scope and Context',
        content: 'ISO 21500 provides guidance on project management that can be used by any type of organization, including public, private, or community organizations. ISO 21502 provides specific guidance on project management practices and processes.',
        subsections: ['1.1 Scope', '1.2 Application', '1.3 Concepts']
      },
      {
        id: 'iso-2',
        title: '2. Project Management Concepts',
        content: 'ISO standards describe project management as the application of methods, tools, techniques and competences to a project. Projects are unique, temporary endeavors undertaken to achieve planned objectives.',
        subsections: ['2.1 Project Characteristics', '2.2 Project Management', '2.3 Program and Portfolio']
      },
      {
        id: 'iso-3',
        title: '3. Stakeholder Management',
        content: 'ISO 21502 emphasizes identifying and managing stakeholder expectations throughout the project lifecycle. This involves communication, engagement strategies, and continuous assessment of stakeholder satisfaction and influence.',
        subsections: ['3.1 Stakeholder Identification', '3.2 Stakeholder Engagement', '3.3 Communication']
      },
      {
        id: 'iso-4',
        title: '4. Risk Management Process',
        content: 'ISO standards provide a systematic approach to risk management including risk identification, analysis, evaluation, treatment, and monitoring. The process is iterative and should be integrated into project processes.',
        subsections: ['4.1 Risk Context', '4.2 Risk Assessment', '4.3 Risk Treatment', '4.4 Risk Review']
      },
      {
        id: 'iso-5',
        title: '5. Governance Framework',
        content: 'ISO 21502 outlines governance structures for project oversight, decision-making, and accountability. It emphasizes alignment with organizational strategy and effective governance practices.',
        subsections: ['5.1 Governance Structure', '5.2 Decision Rights', '5.3 Reporting']
      }
    ]
  }
};

const COMPARISON_INSIGHTS = {
  'stakeholder': {
    similarities: [
      'All three standards emphasize early stakeholder identification',
      'Each framework advocates continuous stakeholder engagement',
      'All require stakeholder analysis and prioritization'
    ],
    differences: [
      'PMBOK 7 treats stakeholders as a performance domain with continuous focus',
      'PRINCE2 defines specific stakeholder roles within project board structure',
      'ISO 21500 provides more flexible guidance on stakeholder management approaches'
    ],
    unique: {
      pmbok: 'Stakeholder Performance Domain with outcomes-based approach',
      prince2: 'Defined roles: Executive, Senior User, Senior Supplier in Project Board',
      iso: 'Emphasis on alignment with organizational portfolio management'
    }
  },
  'risk': {
    similarities: [
      'All emphasize proactive risk identification',
      'Each includes risk assessment and response planning',
      'All advocate continuous risk monitoring'
    ],
    differences: [
      'PMBOK 7 integrates risk into Uncertainty Performance Domain',
      'PRINCE2 treats Risk as one of seven themes with specific processes',
      'ISO provides risk management as a distinct process area'
    ],
    unique: {
      pmbok: 'Covers both threats and opportunities within uncertainty',
      prince2: 'Risk Budget and Risk Tolerance defined in Business Case',
      iso: 'Integration with ISO 31000 risk management standard'
    }
  },
  'governance': {
    similarities: [
      'All require defined roles and responsibilities',
      'Each emphasizes decision-making authority',
      'All include oversight and control mechanisms'
    ],
    differences: [
      'PMBOK 7 focuses on Team Performance Domain',
      'PRINCE2 has explicit Organization Theme with Project Board',
      'ISO 21502 provides comprehensive governance framework'
    ],
    unique: {
      pmbok: 'Emphasis on project team leadership and servant leadership',
      prince2: 'Three-level project organization: Board, Manager, Team',
      iso: 'Governance aligned with organizational strategy and portfolio'
    }
  }
};

const App = () => {
  const [activeTab, setActiveTab] = useState('repository');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStandard, setSelectedStandard] = useState('pmbok');
  const [selectedSection, setSelectedSection] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [comparisonTopic, setComparisonTopic] = useState('stakeholder');
  const [compareStandards, setCompareStandards] = useState(['pmbok', 'prince2']);
  const [projectScenario, setProjectScenario] = useState({
    type: '',
    industry: '',
    size: '',
    complexity: ''
  });

  const filteredSections = useMemo(() => {
    if (!searchQuery) return STANDARDS_DATA[selectedStandard].sections;
    
    return STANDARDS_DATA[selectedStandard].sections.filter(section =>
      section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, selectedStandard]);

  const toggleBookmark = (sectionId) => {
    setBookmarks(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const generateProcess = () => {
    const { type, industry, size, complexity } = projectScenario;
    
    if (!type || !industry || !size || !complexity) {
      return 'Please fill in all scenario details to generate a tailored process.';
    }

    let recommendation = '';
    
    if (complexity === 'low' && size === 'small') {
      recommendation = 'PRINCE2 Agile approach recommended for small, low-complexity projects with clear deliverables. This provides lightweight governance while maintaining structure.';
    } else if (complexity === 'high' || size === 'large') {
      recommendation = 'PMBOK 7 with predictive approach recommended for large, complex projects requiring detailed planning. The performance domain structure enables comprehensive oversight.';
    } else {
      recommendation = 'ISO 21500 framework recommended for medium complexity projects with balanced governance needs. Provides international standard compliance with flexibility.';
    }

    return recommendation;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">PM Standards Hub</h1>
                <p className="text-xs text-slate-600">Compare • Analyze • Generate</p>
              </div>
            </div>
            
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>

            <nav className="hidden lg:flex gap-1">
              {[
                { id: 'repository', label: 'Standards Library', icon: BookOpen },
                { id: 'compare', label: 'Compare', icon: GitCompare },
                { id: 'insights', label: 'Insights', icon: TrendingUp },
                { id: 'generate', label: 'Process Generator', icon: Layers }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 flex flex-col gap-2">
              {[
                { id: 'repository', label: 'Standards Library', icon: BookOpen },
                { id: 'compare', label: 'Compare', icon: GitCompare },
                { id: 'insights', label: 'Insights', icon: TrendingUp },
                { id: 'generate', label: 'Process Generator', icon: Layers }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'repository' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-white rounded-xl shadow-sm p-4 border border-slate-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search standards..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-4 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-3">Select Standard</h3>
                <div className="space-y-2">
                  {Object.entries(STANDARDS_DATA).map(([key, standard]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedStandard(key)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        selectedStandard === key
                          ? 'bg-blue-50 border-2 border-blue-500'
                          : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="font-semibold text-sm">{standard.name}</div>
                      <div className="text-xs text-slate-600 mt-1">{standard.fullName}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-4 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Bookmark className="w-4 h-4" />
                  My Bookmarks ({bookmarks.length})
                </h3>
                {bookmarks.length === 0 ? (
                  <p className="text-sm text-slate-500">No bookmarks yet</p>
                ) : (
                  <div className="space-y-2">
                    {bookmarks.slice(0, 5).map(id => (
                      <div key={id} className="text-xs text-slate-700 bg-slate-50 p-2 rounded">
                        {id}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="p-6 border-b border-slate-200">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {STANDARDS_DATA[selectedStandard].name}
                  </h2>
                  <p className="text-slate-600 mt-1">
                    {STANDARDS_DATA[selectedStandard].fullName}
                  </p>
                </div>

                <div className="p-6">
                  {filteredSections.length === 0 ? (
                    <div className="text-center py-12">
                      <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <p className="text-slate-500">No sections found matching your search</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredSections.map((section) => (
                        <div
                          key={section.id}
                          className="border border-slate-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                        >
                          <button
                            onClick={() => setSelectedSection(
                              selectedSection === section.id ? null : section.id
                            )}
                            className="w-full p-4 text-left bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-between"
                          >
                            <h3 className="font-semibold text-slate-900">{section.title}</h3>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleBookmark(section.id);
                                }}
                                className="p-2 hover:bg-white rounded-lg transition-colors"
                              >
                                <Bookmark
                                  className={`w-4 h-4 ${
                                    bookmarks.includes(section.id)
                                      ? 'fill-blue-600 text-blue-600'
                                      : 'text-slate-400'
                                  }`}
                                />
                              </button>
                              <ChevronRight
                                className={`w-5 h-5 text-slate-400 transition-transform ${
                                  selectedSection === section.id ? 'rotate-90' : ''
                                }`}
                              />
                            </div>
                          </button>

                          {selectedSection === section.id && (
                            <div className="p-4 bg-white">
                              <p className="text-slate-700 leading-relaxed mb-4">
                                {section.content}
                              </p>
                              <div className="border-t border-slate-200 pt-4">
                                <h4 className="font-semibold text-sm text-slate-900 mb-2">
                                  Subsections:
                                </h4>
                                <ul className="space-y-1">
                                  {section.subsections.map((sub, idx) => (
                                    <li key={idx} className="text-sm text-slate-600 pl-4">
                                      • {sub}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'compare' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Compare Standards</h2>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Standard 1
                  </label>
                  <select
                    value={compareStandards[0]}
                    onChange={(e) => setCompareStandards([e.target.value, compareStandards[1]])}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    {Object.entries(STANDARDS_DATA).map(([key, standard]) => (
                      <option key={key} value={key}>{standard.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Standard 2
                  </label>
                  <select
                    value={compareStandards[1]}
                    onChange={(e) => setCompareStandards([compareStandards[0], e.target.value])}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    {Object.entries(STANDARDS_DATA).map(([key, standard]) => (
                      <option key={key} value={key}>{standard.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Comparison Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {['stakeholder', 'risk', 'governance'].map(topic => (
                    <button
                      key={topic}
                      onClick={() => setComparisonTopic(topic)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        comparisonTopic === topic
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {topic.charAt(0).toUpperCase() + topic.slice(1)} Management
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {compareStandards.map((standardKey, idx) => {
                const standard = STANDARDS_DATA[standardKey];
                const relevantSection = standard.sections.find(s =>
                  s.title.toLowerCase().includes(comparisonTopic)
                );

                return (
                  <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="p-4 bg-blue-50 border-b border-slate-200">
                      <h3 className="font-bold text-slate-900">{standard.name}</h3>
                      <p className="text-sm text-slate-600">{standard.fullName}</p>
                    </div>
                    <div className="p-6">
                      {relevantSection ? (
                        <>
                          <h4 className="font-semibold text-slate-900 mb-3">
                            {relevantSection.title}
                          </h4>
                          <p className="text-slate-700 leading-relaxed">
                            {relevantSection.content}
                          </p>
                          <button className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                            View full section
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <p className="text-slate-500 italic">
                          No specific section found for {comparisonTopic}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Insights Dashboard</h2>
              <p className="text-slate-600 mb-6">
                Analyzing {comparisonTopic} management across standards
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {['stakeholder', 'risk', 'governance'].map(topic => (
                  <button
                    key={topic}
                    onClick={() => setComparisonTopic(topic)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      comparisonTopic === topic
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {topic.charAt(0).toUpperCase() + topic.slice(1)}
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <h3 className="font-bold text-lg text-slate-900">Similarities</h3>
                </div>
                <div className="space-y-3">
                  {COMPARISON_INSIGHTS[comparisonTopic].similarities.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        ✓
                      </div>
                      <p className="text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <h3 className="font-bold text-lg text-slate-900">Key Differences</h3>
                </div>
                <div className="space-y-3">
                  {COMPARISON_INSIGHTS[comparisonTopic].differences.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        ≠
                      </div>
                      <p className="text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <h3 className="font-bold text-lg text-slate-900">Unique Contributions</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {Object.entries(COMPARISON_INSIGHTS[comparisonTopic].unique).map(([standard, content]) => {
                    const standardData = STANDARDS_DATA[standard];
                    return (
                      <div key={standard} className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="font-semibold text-slate-900 mb-2">
                          {standardData.name}
                        </div>
                        <p className="text-sm text-slate-700">{content}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'generate' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Process Generator</h2>
              <p className="text-slate-600 mb-6">
                Define your project scenario to receive tailored process recommendations
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Project Type
                  </label>
                  <select
                    value={projectScenario.type}
                    onChange={(e) => setProjectScenario({...projectScenario, type: e.target.value})}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select type...</option>
                    <option value="software">Software Development</option>
                    <option value="construction">Construction</option>
                    <option value="research">Research & Development</option>
                    <option value="marketing">Marketing Campaign</option>
                    <option value="infrastructure">Infrastructure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Industry
                  </label>
                  <select
                    value={projectScenario.industry}
                    onChange={(e) => setProjectScenario({...projectScenario, industry: e.target.value})}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select industry...</option>
                    <option value="tech">Technology</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="finance">Finance</option>
                    <option value="manufacturing">Manufacturing</option>
                    <option value="retail">Retail</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Project Size
                  </label>
                  <select
                    value={projectScenario.size}
                    onChange={(e) => setProjectScenario({...projectScenario, size: e.target.value})}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select size...</option>
                    <option value="small">Small (Under $100K, 1-3 months)</option>
                    <option value="medium">Medium ($100K-$1M, 3-12 months)</option>
                    <option value="large">Large (Over $1M, 12+ months)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Complexity Level
                  </label>
                  <select
                    value={projectScenario.complexity}
                    onChange={(e) => setProjectScenario({...projectScenario, complexity: e.target.value})}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select complexity...</option>
                    <option value="low">Low (Clear requirements, stable environment)</option>
                    <option value="medium">Medium (Some uncertainty, moderate stakeholders)</option>
                    <option value="high">High (Complex dependencies, many stakeholders)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => {}}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Layers className="w-5 h-5" />
                Generate Tailored Process
              </button>
            </div>

            {projectScenario.type && projectScenario.industry && projectScenario.size && projectScenario.complexity && (
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-sm p-6 border-2 border-blue-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Recommended Approach</h3>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <p className="text-slate-700 leading-relaxed">{generateProcess()}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-2">Key Phases</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>• Initiation & Planning</li>
                      <li>• Execution & Monitoring</li>
                      <li>• Closure & Review</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-2">Critical Activities</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>• Stakeholder engagement</li>
                      <li>• Risk management</li>
                      <li>• Quality assurance</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-2">Key Deliverables</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>• Project charter</li>
                      <li>• WBS & schedule</li>
                      <li>• Final report</li>
                    </ul>
                  </div>
                </div>

                <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
                  <Download className="w-4 h-4" />
                  Export Process Document
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center text-sm text-slate-600">
            <p className="mb-2">PM Standards Comparison Platform • Academic Project 2025</p>
            <p>References: PMBOK 7th Edition (PMI) • PRINCE2 (Axelos) • ISO 21500/21502</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;