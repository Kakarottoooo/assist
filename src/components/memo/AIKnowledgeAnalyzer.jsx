import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  User, 
  BookOpen, 
  TrendingUp, 
  Star, 
  Target,
  Heart,
  Briefcase,
  GraduationCap,
  Lightbulb,
  RefreshCw,
  BarChart3
} from 'lucide-react';

const AIKnowledgeAnalyzer = ({ notes, userProfile }) => {
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('overview');

  useEffect(() => {
    if (notes.length > 0) {
      performAIAnalysis();
    }
  }, [notes]);

  const performAIAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const analysisResult = generateAIAnalysis(notes);
      setAnalysis(analysisResult);
      setIsAnalyzing(false);
    }, 2000);
  };

  const generateAIAnalysis = (notes) => {
    // Extract patterns and insights from notes
    const totalNotes = notes.length;
    const totalWords = notes.reduce((sum, note) => sum + note.content.split(' ').length, 0);
    
    // Tag analysis
    const tagFrequency = {};
    notes.forEach(note => {
      note.tags.forEach(tag => {
        tagFrequency[tag] = (tagFrequency[tag] || 0) + 1;
      });
    });
    
    const topTags = Object.entries(tagFrequency)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10);

    // Content analysis
    const allText = notes.map(note => note.content).join(' ').toLowerCase();
    const workKeywords = ['工作', '项目', '会议', '任务', '客户', '业务', '管理', '团队'];
    const studyKeywords = ['学习', '课程', '知识', '技能', '书籍', '教程', '研究', '考试'];
    const personalKeywords = ['家庭', '朋友', '健康', '运动', '旅游', '爱好', '情感', '生活'];
    const techKeywords = ['技术', '编程', '代码', '开发', '软件', '算法', '数据', '系统'];

    const getKeywordScore = (keywords) => {
      return keywords.reduce((score, keyword) => {
        const matches = (allText.match(new RegExp(keyword, 'g')) || []).length;
        return score + matches;
      }, 0);
    };

    const workScore = getKeywordScore(workKeywords);
    const studyScore = getKeywordScore(studyKeywords);
    const personalScore = getKeywordScore(personalKeywords);
    const techScore = getKeywordScore(techKeywords);

    // Personality traits based on writing patterns
    const personalityTraits = analyzePersonalityTraits(notes, allText);
    
    // Skills and interests
    const skillsAndInterests = extractSkillsAndInterests(notes);
    
    // Knowledge domains
    const knowledgeDomains = identifyKnowledgeDomains(notes);
    
    // Writing patterns
    const writingPatterns = analyzeWritingPatterns(notes);

    return {
      overview: {
        totalNotes,
        totalWords,
        averageWordsPerNote: Math.round(totalWords / totalNotes),
        topTags: topTags.slice(0, 5),
        dominantThemes: [
          { name: '工作', score: workScore, percentage: Math.round((workScore / (workScore + studyScore + personalScore + techScore)) * 100) },
          { name: '学习', score: studyScore, percentage: Math.round((studyScore / (workScore + studyScore + personalScore + techScore)) * 100) },
          { name: '个人', score: personalScore, percentage: Math.round((personalScore / (workScore + studyScore + personalScore + techScore)) * 100) },
          { name: '技术', score: techScore, percentage: Math.round((techScore / (workScore + studyScore + personalScore + techScore)) * 100) }
        ].sort((a, b) => b.score - a.score)
      },
      personality: personalityTraits,
      skills: skillsAndInterests,
      knowledge: knowledgeDomains,
      patterns: writingPatterns,
      insights: generateInsights(notes, personalityTraits, skillsAndInterests),
      recommendations: generateRecommendations(notes, personalityTraits)
    };
  };

  const analyzePersonalityTraits = (notes, allText) => {
    const traits = {
      analytical: 0,
      creative: 0,
      social: 0,
      organized: 0,
      optimistic: 0,
      detailed: 0
    };

    // Analytical traits
    const analyticalWords = ['分析', '数据', '逻辑', '推理', '证据', '统计', '研究'];
    traits.analytical = getWordScore(allText, analyticalWords);

    // Creative traits
    const creativeWords = ['创意', '想象', '艺术', '设计', '创新', '灵感', '创造'];
    traits.creative = getWordScore(allText, creativeWords);

    // Social traits
    const socialWords = ['朋友', '团队', '合作', '交流', '社交', '分享', '帮助'];
    traits.social = getWordScore(allText, socialWords);

    // Organized traits
    const organizedWords = ['计划', '目标', '任务', '清单', '整理', '规划', '安排'];
    traits.organized = getWordScore(allText, organizedWords);

    // Optimistic traits
    const optimisticWords = ['希望', '积极', '乐观', '成功', '进步', '成长', '美好'];
    traits.optimistic = getWordScore(allText, optimisticWords);

    // Detail-oriented
    const detailWords = ['细节', '具体', '详细', '准确', '精确', '仔细', '深入'];
    traits.detailed = getWordScore(allText, detailWords);

    // Normalize scores
    const maxScore = Math.max(...Object.values(traits));
    Object.keys(traits).forEach(key => {
      traits[key] = Math.round((traits[key] / maxScore) * 100);
    });

    return traits;
  };

  const getWordScore = (text, words) => {
    return words.reduce((score, word) => {
      const matches = (text.match(new RegExp(word, 'g')) || []).length;
      return score + matches;
    }, 0);
  };

  const extractSkillsAndInterests = (notes) => {
    const skills = [];
    const interests = [];

    // Technical skills
    const techSkills = ['编程', 'Python', 'JavaScript', 'React', '数据分析', '机器学习', '算法', '数据库'];
    const businessSkills = ['项目管理', '市场营销', '财务分析', '战略规划', '领导力', '沟通'];
    const creativeSkills = ['设计', '写作', '摄影', '视频制作', '音乐', '绘画'];

    [techSkills, businessSkills, creativeSkills].flat().forEach(skill => {
      const count = notes.filter(note => 
        note.content.toLowerCase().includes(skill.toLowerCase()) ||
        note.tags.some(tag => tag.includes(skill))
      ).length;
      
      if (count > 0) {
        skills.push({ name: skill, frequency: count, level: getSkillLevel(count) });
      }
    });

    // Interests based on content
    const interestAreas = ['科技', '商业', '艺术', '运动', '旅游', '美食', '音乐', '电影', '阅读', '游戏'];
    interestAreas.forEach(interest => {
      const relevantNotes = notes.filter(note => 
        note.content.toLowerCase().includes(interest) ||
        note.tags.includes(interest)
      );
      
      if (relevantNotes.length > 0) {
        interests.push({
          name: interest,
          notes: relevantNotes.length,
          engagement: calculateEngagement(relevantNotes)
        });
      }
    });

    return { skills: skills.sort((a, b) => b.frequency - a.frequency), interests };
  };

  const getSkillLevel = (frequency) => {
    if (frequency >= 10) return '专家';
    if (frequency >= 5) return '熟练';
    if (frequency >= 2) return '了解';
    return '初学';
  };

  const calculateEngagement = (notes) => {
    const avgLength = notes.reduce((sum, note) => sum + note.content.length, 0) / notes.length;
    if (avgLength > 1000) return '高';
    if (avgLength > 500) return '中';
    return '低';
  };

  const identifyKnowledgeDomains = (notes) => {
    const domains = {};
    
    notes.forEach(note => {
      note.tags.forEach(tag => {
        if (!domains[tag]) {
          domains[tag] = {
            notes: [],
            totalWords: 0,
            averageLength: 0,
            complexity: 0
          };
        }
        domains[tag].notes.push(note);
        domains[tag].totalWords += note.content.split(' ').length;
      });
    });

    // Calculate metrics for each domain
    Object.keys(domains).forEach(domain => {
      const domainData = domains[domain];
      domainData.averageLength = Math.round(domainData.totalWords / domainData.notes.length);
      domainData.complexity = calculateComplexity(domainData.notes);
    });

    return Object.entries(domains)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.notes.length - a.notes.length);
  };

  const calculateComplexity = (notes) => {
    // Simple complexity based on average sentence length and vocabulary diversity
    const allText = notes.map(note => note.content).join(' ');
    const sentences = allText.split(/[.!?]/).filter(s => s.trim().length > 0);
    const words = allText.split(/\s+/).filter(w => w.length > 0);
    const uniqueWords = new Set(words.map(w => w.toLowerCase()));
    
    const avgSentenceLength = sentences.length > 0 ? words.length / sentences.length : 0;
    const vocabularyDiversity = words.length > 0 ? uniqueWords.size / words.length : 0;
    
    return Math.round((avgSentenceLength + vocabularyDiversity * 100) / 2);
  };

  const analyzeWritingPatterns = (notes) => {
    const patterns = {
      timeDistribution: getTimeDistribution(notes),
      noteLength: getNoteLength(notes),
      updateFrequency: getUpdateFrequency(notes),
      topicConsistency: getTopicConsistency(notes)
    };

    return patterns;
  };

  const getTimeDistribution = (notes) => {
    const hours = {};
    notes.forEach(note => {
      const hour = new Date(note.createdAt || note.updatedAt).getHours();
      hours[hour] = (hours[hour] || 0) + 1;
    });

    const sortedHours = Object.entries(hours).sort(([,a], [,b]) => b - a);
    return {
      mostActive: sortedHours[0] ? `${sortedHours[0][0]}:00` : '未知',
      distribution: hours
    };
  };

  const getNoteLength = (notes) => {
    const lengths = notes.map(note => note.content.length);
    const avg = lengths.reduce((sum, len) => sum + len, 0) / lengths.length;
    const short = lengths.filter(len => len < 200).length;
    const medium = lengths.filter(len => len >= 200 && len < 1000).length;
    const long = lengths.filter(len => len >= 1000).length;

    return {
      average: Math.round(avg),
      distribution: { short, medium, long },
      style: avg > 1000 ? '详细型' : avg > 500 ? '适中型' : '简洁型'
    };
  };

  const getUpdateFrequency = (notes) => {
    const now = new Date();
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const lastMonth = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const recentNotes = notes.filter(note => new Date(note.updatedAt) > lastWeek).length;
    const monthlyNotes = notes.filter(note => new Date(note.updatedAt) > lastMonth).length;

    return {
      weekly: recentNotes,
      monthly: monthlyNotes,
      frequency: recentNotes > 5 ? '高频' : recentNotes > 2 ? '中频' : '低频'
    };
  };

  const getTopicConsistency = (notes) => {
    const topics = notes.map(note => note.tags).flat();
    const uniqueTopics = new Set(topics);
    const consistency = topics.length > 0 ? (topics.length - uniqueTopics.size) / topics.length : 0;

    return {
      score: Math.round(consistency * 100),
      level: consistency > 0.7 ? '专注' : consistency > 0.4 ? '均衡' : '多元'
    };
  };

  const generateInsights = (notes, personality, skills) => {
    const insights = [];

    // Personality insights
    const topTrait = Object.entries(personality).sort(([,a], [,b]) => b - a)[0];
    if (topTrait) {
      insights.push({
        type: 'personality',
        title: '性格特征',
        content: `您表现出强烈的${getTraitName(topTrait[0])}特质，这在您的笔记中体现得很明显。`,
        icon: '🧠'
      });
    }

    // Skill insights
    if (skills.skills.length > 0) {
      const topSkill = skills.skills[0];
      insights.push({
        type: 'skills',
        title: '技能专长',
        content: `您在${topSkill.name}方面显示出${topSkill.level}水平，这是您的优势领域。`,
        icon: '💪'
      });
    }

    // Learning pattern
    const studyNotes = notes.filter(note => 
      note.tags.some(tag => ['学习', '知识', '技能'].includes(tag)) ||
      note.content.includes('学习') || note.content.includes('学会')
    );
    
    if (studyNotes.length > notes.length * 0.3) {
      insights.push({
        type: 'learning',
        title: '学习型人格',
        content: '您是一个持续学习者，超过30%的笔记与学习和知识获取相关。',
        icon: '📚'
      });
    }

    return insights;
  };

  const generateRecommendations = (notes, personality) => {
    const recommendations = [];

    // Based on note frequency
    const recentNotes = notes.filter(note => {
      const noteDate = new Date(note.updatedAt);
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return noteDate > weekAgo;
    });

    if (recentNotes.length < 3) {
      recommendations.push({
        type: 'frequency',
        title: '增加记录频率',
        content: '建议您每周至少记录3-5个想法或经历，这有助于更好地追踪您的成长。',
        priority: 'medium'
      });
    }

    // Based on tags
    const taggedNotes = notes.filter(note => note.tags.length > 0);
    if (taggedNotes.length < notes.length * 0.7) {
      recommendations.push({
        type: 'organization',
        title: '改善标签使用',
        content: '为更多笔记添加标签可以帮助您更好地组织和查找信息。',
        priority: 'high'
      });
    }

    // Based on personality
    if (personality.organized < 50) {
      recommendations.push({
        type: 'organization',
        title: '提升组织性',
        content: '考虑使用模板或固定格式来提高笔记的结构化程度。',
        priority: 'medium'
      });
    }

    return recommendations;
  };

  const getTraitName = (trait) => {
    const names = {
      analytical: '分析型',
      creative: '创造型',
      social: '社交型',
      organized: '组织型',
      optimistic: '乐观型',
      detailed: '细节型'
    };
    return names[trait] || trait;
  };

  if (isAnalyzing) {
    return (
      <div className="flex-1 glass-card flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-6">
            <div className="w-16 h-16 glass-morphism rounded-2xl flex items-center justify-center mx-auto">
              <RefreshCw className="w-8 h-8 animate-spin text-white" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 rounded-2xl opacity-20 animate-pulse"></div>
          </div>
          <h3 className="text-xl font-bold text-gradient mb-3">AI 正在分析您的知识库</h3>
          <p className="text-white/70">正在深度解析您的笔记内容，发现知识模式...</p>
          <div className="mt-4 flex justify-center space-x-1">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="flex-1 glass-card flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="relative mb-8">
            <div className="w-20 h-20 glass-morphism rounded-3xl flex items-center justify-center mx-auto mb-4">
              <Brain className="w-12 h-12 text-white/80" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-600 to-indigo-600 rounded-3xl opacity-20 animate-pulse"></div>
          </div>
          <h3 className="text-2xl font-bold text-gradient mb-3">AI 知识分析师</h3>
          <p className="text-white/70 mb-8 leading-relaxed">添加一些笔记后，AI 将为您深度分析知识模式，发现个人成长轨迹，并提供智能洞察建议</p>
          <button
            onClick={performAIAnalysis}
            className="btn-modern disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={notes.length === 0}
          >
            <Brain className="mr-2" size={18} />
            开始智能分析
          </button>
          {notes.length === 0 && (
            <p className="mt-4 text-white/50 text-sm">请先添加一些笔记内容</p>
          )}
        </div>
      </div>
    );
  }

  const categories = [
    { id: 'overview', label: '总览', icon: BarChart3 },
    { id: 'personality', label: '性格分析', icon: User },
    { id: 'skills', label: '技能兴趣', icon: Star },
    { id: 'knowledge', label: '知识领域', icon: BookOpen },
    { id: 'insights', label: '深度洞察', icon: Lightbulb }
  ];

  return (
    <div className="flex-1 glass-card flex flex-col">
      {/* Header */}
      <div className="p-8 border-b border-white/20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-glow">
                <Brain className="text-white" size={28} />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-success rounded-full flex items-center justify-center border-2 border-white/20">
                <BarChart3 className="text-white" size={12} />
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gradient mb-2">AI 知识分析师</h2>
              <p className="text-white/70 text-lg">基于 {notes.length} 篇笔记的深度智能分析</p>
            </div>
          </div>
          <button
            onClick={performAIAnalysis}
            className="glass-button px-6 py-3 border border-white/20 hover:bg-white/10 transition-all duration-300 rounded-xl group"
          >
            <RefreshCw size={16} className="text-white/80 group-hover:rotate-180 transition-transform duration-500" />
            <span className="ml-2 text-white/90 font-medium">重新分析</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center space-x-2 bg-black/20 backdrop-blur-sm rounded-xl p-2 border border-white/10">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 relative overflow-hidden ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg border border-white/20'
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <Icon size={18} />
                <span>{category.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/50"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        {selectedCategory === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="data-card group hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/70 mb-1">总笔记数</p>
                    <p className="text-3xl font-bold text-white mb-1">{analysis.overview.totalNotes}</p>
                    <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"></div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <BookOpen size={24} className="text-white" />
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="data-card group hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/70 mb-1">总字数</p>
                    <p className="text-3xl font-bold text-white mb-1">{analysis.overview.totalWords.toLocaleString()}</p>
                    <div className="w-12 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"></div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                    <TrendingUp size={24} className="text-white" />
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="data-card group hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/70 mb-1">平均字数</p>
                    <p className="text-3xl font-bold text-white mb-1">{analysis.overview.averageWordsPerNote}</p>
                    <div className="w-12 h-1 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full"></div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Target size={24} className="text-white" />
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="data-card group hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/70 mb-1">活跃标签</p>
                    <p className="text-3xl font-bold text-white mb-1">{analysis.overview.topTags.length}</p>
                    <div className="w-12 h-1 bg-gradient-to-r from-amber-400 to-orange-600 rounded-full"></div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Star size={24} className="text-white" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Theme Distribution */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <BarChart3 size={18} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">主题分布</h3>
              </div>
              <div className="space-y-6">
                {analysis.overview.dominantThemes.map((theme, index) => (
                  <div key={theme.name} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          index === 0 ? 'bg-gradient-to-r from-blue-400 to-blue-600' :
                          index === 1 ? 'bg-gradient-to-r from-emerald-400 to-emerald-600' :
                          index === 2 ? 'bg-gradient-to-r from-purple-400 to-purple-600' : 'bg-gradient-to-r from-amber-400 to-orange-600'
                        }`}></div>
                        <span className="text-white font-medium">{theme.name}</span>
                      </div>
                      <span className="text-white/80 font-semibold">{theme.percentage}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          index === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                          index === 1 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
                          index === 2 ? 'bg-gradient-to-r from-purple-500 to-purple-600' : 'bg-gradient-to-r from-amber-500 to-orange-600'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${theme.percentage}%` }}
                        transition={{ duration: 1.2, delay: index * 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top Tags */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center">
                  <Tag size={18} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">热门标签</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {analysis.overview.topTags.map(([tag, count], index) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="group relative px-4 py-2 glass-button border border-white/20 rounded-xl text-white/90 hover:text-white hover:border-white/40 transition-all duration-300 cursor-pointer"
                  >
                    <span className="font-medium">{tag}</span>
                    <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">{count}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {selectedCategory === 'personality' && (
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <User size={22} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gradient">性格特征分析</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Object.entries(analysis.personality).map(([trait, score], index) => (
                  <motion.div 
                    key={trait} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${
                          index % 6 === 0 ? 'from-blue-400 to-blue-600' :
                          index % 6 === 1 ? 'from-emerald-400 to-emerald-600' :
                          index % 6 === 2 ? 'from-purple-400 to-purple-600' :
                          index % 6 === 3 ? 'from-amber-400 to-orange-600' :
                          index % 6 === 4 ? 'from-pink-400 to-rose-600' : 'from-cyan-400 to-blue-500'
                        }`}></div>
                        <span className="text-white font-semibold text-lg">
                          {getTraitName(trait)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-white">{score}</span>
                        <span className="text-white/60 ml-1">%</span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${
                            index % 6 === 0 ? 'from-blue-500 to-blue-600' :
                            index % 6 === 1 ? 'from-emerald-500 to-emerald-600' :
                            index % 6 === 2 ? 'from-purple-500 to-purple-600' :
                            index % 6 === 3 ? 'from-amber-500 to-orange-600' :
                            index % 6 === 4 ? 'from-pink-500 to-rose-600' : 'from-cyan-500 to-blue-600'
                          } shadow-lg`}
                          initial={{ width: 0 }}
                          animate={{ width: `${score}%` }}
                          transition={{ duration: 1.5, delay: index * 0.2, ease: "easeOut" }}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="text-white/70 text-sm">
                      {score >= 80 ? '非常突出' : score >= 60 ? '较为明显' : score >= 40 ? '中等程度' : '相对较少'}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {selectedCategory === 'skills' && (
          <div className="space-y-6">
            {/* Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Star size={22} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gradient">技能专长</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysis.skills.skills.map((skill, index) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="group glass-button p-4 border border-white/20 rounded-xl hover:border-white/40 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-semibold text-white mb-1">{skill.name}</div>
                        <div className="text-sm text-white/60">提及 {skill.frequency} 次</div>
                      </div>
                      <div className="ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          skill.level === '专家' ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-emerald-400' :
                          skill.level === '熟练' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-400' :
                          skill.level === '了解' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-amber-400' :
                          'bg-white/20 text-white/80 border-white/30'
                        }`}>
                          {skill.level}
                        </span>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Interests */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
                  <Heart size={22} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gradient">兴趣爱好</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {analysis.skills.interests.map((interest, index) => (
                  <motion.div 
                    key={interest.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="group glass-card p-5 border border-white/20 rounded-xl hover:border-white/40 hover:scale-105 transition-all duration-300"
                  >
                    <div className="text-center">
                      <div className="font-bold text-white text-lg mb-2">{interest.name}</div>
                      <div className="flex items-center justify-center space-x-3 text-sm text-white/70">
                        <span className="flex items-center space-x-1">
                          <BookOpen size={14} />
                          <span>{interest.notes} 篇</span>
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          interest.engagement === '高' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' :
                          interest.engagement === '中' ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30' :
                          'bg-gray-500/20 text-gray-300 border border-gray-400/30'
                        }`}>
                          {interest.engagement}参与度
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {selectedCategory === 'knowledge' && (
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <BookOpen size={22} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gradient">知识领域</h3>
              </div>
              <div className="space-y-4">
                {analysis.knowledge.map((domain, index) => (
                  <motion.div 
                    key={domain.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group glass-button border border-white/20 rounded-xl p-6 hover:border-white/40 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${
                          index % 5 === 0 ? 'from-blue-400 to-blue-600' :
                          index % 5 === 1 ? 'from-emerald-400 to-emerald-600' :
                          index % 5 === 2 ? 'from-purple-400 to-purple-600' :
                          index % 5 === 3 ? 'from-amber-400 to-orange-600' : 'from-pink-400 to-rose-600'
                        }`}></div>
                        <h4 className="font-bold text-white text-lg">{domain.name}</h4>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-white/80 border border-white/20">
                          {domain.notes.length} 篇笔记
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white mb-1">{domain.totalWords.toLocaleString()}</div>
                        <div className="text-sm text-white/60">总字数</div>
                        <div className="w-full bg-white/10 rounded-full h-1 mt-2">
                          <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-1 rounded-full" style={{width: `${Math.min(100, (domain.totalWords / Math.max(...analysis.knowledge.map(d => d.totalWords))) * 100)}%`}}></div>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white mb-1">{domain.averageLength}</div>
                        <div className="text-sm text-white/60">平均长度</div>
                        <div className="w-full bg-white/10 rounded-full h-1 mt-2">
                          <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-1 rounded-full" style={{width: `${Math.min(100, (domain.averageLength / Math.max(...analysis.knowledge.map(d => d.averageLength))) * 100)}%`}}></div>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white mb-1">{domain.complexity}</div>
                        <div className="text-sm text-white/60">复杂度</div>
                        <div className="w-full bg-white/10 rounded-full h-1 mt-2">
                          <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-1 rounded-full" style={{width: `${Math.min(100, (domain.complexity / Math.max(...analysis.knowledge.map(d => d.complexity))) * 100)}%`}}></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {selectedCategory === 'insights' && (
          <div className="space-y-6">
            {/* Insights */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Lightbulb size={22} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gradient">深度洞察</h3>
              </div>
              <div className="space-y-4">
                {analysis.insights.map((insight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group glass-card p-6 border border-white/20 rounded-xl hover:border-white/40 transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">{insight.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-white text-lg mb-2">{insight.title}</h4>
                        <p className="text-white/80 leading-relaxed">{insight.content}</p>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Recommendations */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <TrendingUp size={22} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gradient">智能建议</h3>
              </div>
              <div className="space-y-4">
                {analysis.recommendations.map((rec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="group glass-card border border-white/20 rounded-xl p-6 hover:border-white/40 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                      rec.priority === 'high' ? 'bg-gradient-to-b from-red-400 to-red-600' :
                      rec.priority === 'medium' ? 'bg-gradient-to-b from-amber-400 to-orange-600' :
                      'bg-gradient-to-b from-emerald-400 to-emerald-600'
                    }`}></div>
                    <div className="flex items-start space-x-4">
                      <div className={`w-3 h-3 rounded-full mt-1.5 ${
                        rec.priority === 'high' ? 'bg-gradient-to-r from-red-400 to-red-600 shadow-lg shadow-red-500/30' :
                        rec.priority === 'medium' ? 'bg-gradient-to-r from-amber-400 to-orange-600 shadow-lg shadow-amber-500/30' :
                        'bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/30'
                      } animate-pulse`}></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-white text-lg">{rec.title}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            rec.priority === 'high' ? 'bg-red-500/20 text-red-300 border border-red-400/30' :
                            rec.priority === 'medium' ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30' :
                            'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                          }`}>
                            {rec.priority === 'high' ? '高优先级' : rec.priority === 'medium' ? '中优先级' : '低优先级'}
                          </span>
                        </div>
                        <p className="text-white/80 leading-relaxed">{rec.content}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIKnowledgeAnalyzer;