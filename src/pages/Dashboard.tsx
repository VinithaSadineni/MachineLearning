import { ArrowRight, FileText, Code2, Sparkles, Brain, BookOpen, Trophy, Flame, Target, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useProgress } from "@/hooks/useProgress";
import { codingProblems } from "@/data/codingProblems";

const Dashboard = () => {
  const navigate = useNavigate();
  const { progress, getStreak } = useProgress();

  const streak = getStreak();
  const solvedCount = progress.solvedProblems.length;
  const papersCount = progress.viewedPapers.length;

  // Determine strongest topic
  const topicCounts: Record<string, number> = {};
  progress.solvedProblems.forEach((id) => {
    const p = codingProblems.find((cp) => cp.id === id);
    if (p) topicCounts[p.category] = (topicCounts[p.category] || 0) + 1;
  });
  const strongestTopic = Object.entries(topicCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  const topicLabel = strongestTopic === "—" ? "—" : strongestTopic.charAt(0).toUpperCase() + strongestTopic.slice(1).replace("-", " ");

  const stats = [
  { label: "Problems Solved", value: String(solvedCount), icon: Trophy, color: "text-success" },
  { label: "Papers Explored", value: String(papersCount), icon: BookOpen, color: "text-primary" },
  { label: "Current Streak", value: streak > 0 ? `${streak} day${streak > 1 ? "s" : ""}` : "—", icon: Flame, color: "text-warning" },
  { label: "Strongest Topic", value: topicLabel, icon: Target, color: "text-primary" }];


  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10">

        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs font-medium text-primary tracking-wider uppercase">LearnForge AI Platform</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">
          Master ML Through Research<br />
          <span className="text-gradient text-[#da2576]">& Real Problems</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
          Understand breakthrough ideas and practice real implementation skills in minutes.
        </p>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => navigate("/research")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">

            Explore Research
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate("/arena")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors border border-border">

            Start Solving
            <Code2 className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {stats.map((s, i) =>
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.07 }}
          className="p-4 rounded-xl bg-card border border-border">

            <div className="flex items-center gap-2 mb-2">
              <s.icon className={`w-4 h-4 ${s.color}`} />
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">{s.label}</span>
            </div>
            <p className="text-xl font-bold text-foreground">{s.value}</p>
          </motion.div>
        )}
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          onClick={() => navigate("/research")}
          className="group p-6 rounded-xl bg-card border border-border card-hover cursor-pointer">

          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Research Paper Intelligence</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Decode any ML paper in seconds. Get intuitive explanations, key insights, and actionable summaries across 80+ curated papers.
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            Explore papers <ArrowRight className="w-3 h-3" />
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          onClick={() => navigate("/arena")}
          className="group p-6 rounded-xl bg-card border border-border card-hover cursor-pointer">

          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
            <Brain className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">ML Coding Arena</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            15 interview-grade problems across regression, classification, clustering, optimization, and ML systems. With real company data.
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            Start solving <ArrowRight className="w-3 h-3" />
          </span>
        </motion.div>
      </div>
    </div>);

};

export default Dashboard;