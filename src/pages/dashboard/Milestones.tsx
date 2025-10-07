import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect, useRef } from "react";
import {
  Trophy,
  Users,
  BookOpen,
  MessageSquare,
  Zap,
  Sparkles,
  Award,
  Crown,
  Calendar,
  Target,
  Clock,
  TrendingUp,
  CheckCircle,
  Star,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ApiMilestone {
  id: string;
  week: number;
  topic: string; // title/topic
  objective?: string; // previously description
  task?: string; // new field
  phase: "autobiography" | "biography";
  completed: boolean;
  completedAt?: string;
  progress?: number;
}

const Milestones = () => {
  const [milestones, setMilestones] = useState<ApiMilestone[]>([]);
  const [loading, setLoading] = useState(false);
  const [showApiMilestones, setShowApiMilestones] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<ApiMilestone | null>(null);
  const [responseText, setResponseText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const adjustTextareaHeight = (el?: HTMLTextAreaElement | null) => {
    const ta = el || textareaRef.current;
    if (!ta) return;
    ta.style.overflowY = 'hidden';
    ta.style.height = 'auto';
    // set exact height to content height so it grows per line/sentence
    ta.style.height = `${Math.max(44, ta.scrollHeight + 2)}px`;
  };

  const currentWeek = 1;
  const totalWeeks = 9;

  console.log("Milestones component mounted/rendered");

  const twinData = {
    name: "Alex Learning Twin",
    accuracy: 78,
    totalInteractions: 342,
    weeklyProgress: 85,
    currentStreak: 12,
    completedTasks: 47,
    totalTasks: 65,
    timeSpent: "4.5 hrs",
    focusArea: "Critical Thinking",
    learningStyle: "Visual & Interactive",
    strengths: ["Problem Solving", "Creative Expression", "Digital Collaboration"],
    nextGoal: "Master independent decision-making patterns",
  };

  const CACHE_KEY = 'milestones_cache_v1';
  const loadAllMilestones = async () => {
    try {
      // Load from cache first for a near-instant UI, then refresh from network
      let hadCache = false;
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length) {
            setMilestones(parsed);
            setShowApiMilestones(true);
            setSelectedMilestone((prev) => prev ?? parsed[0]);
            hadCache = true;
          }
        }
      } catch (e) {
        // ignore cache parse errors
        console.debug('Milestones cache read failed', e);
      }

      // Only show loading spinner if there is no cache
      if (!hadCache) setLoading(true);

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };

      const res = await apiFetch("biography-milestones", { method: "GET", headers });
      const body = await res.text();
      let json: any;
      try {
        json = body ? JSON.parse(body) : [];
      } catch {
        throw new Error(`List HTTP ${res.status}: ${body}`);
      }
      if (!res.ok) {
        throw new Error(`List HTTP ${res.status}: ${typeof json === "string" ? json : JSON.stringify(json)}`);
      }

      const arr: any[] = Array.isArray(json) ? json : [];
      if (!arr.length) {
        setMilestones([]);
        setShowApiMilestones(true);
        setSelectedMilestone(null);
        return;
      }

      const mapped: ApiMilestone[] = arr.map((item: any) => {
        const id = String(item?.id ?? item?.milestoneId ?? item?.week ?? "");
        const week = Number(item?.week ?? item?.milestoneId ?? 0);
        return {
          id,
          week: isNaN(week) ? 0 : week,
          topic: item?.topic ?? item?.title ?? "",
          objective: item?.objective ?? item?.description ?? "",
          task: item?.task ?? item?.tasks ?? item?.taskDescription ?? "",
          phase: (item?.phase as "autobiography" | "biography") ?? "autobiography",
          completed: Boolean(item?.completed ?? false),
          completedAt: item?.completedAt,
          progress: Number(item?.progress ?? 0),
        };
      });

      mapped.sort((a, b) => (a.week || 0) - (b.week || 0));

      setMilestones(mapped);
      setShowApiMilestones(true);
      if (mapped.length) setSelectedMilestone(mapped[0]);

      // Cache mapped results for faster subsequent loads
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(mapped));
      } catch (e) {
        // ignore storage errors
      }
    } catch (err) {
      console.error("Failed to load milestones:", err);
      const msg = err instanceof Error ? err.message : String(err);
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setShowApiMilestones(false);
  }, []);

  // Recalculate textarea height whenever width mode or content changes
  useEffect(() => {
    // slight delay to allow layout to update when width changes
    const t = setTimeout(() => adjustTextareaHeight(), 50);
    return () => clearTimeout(t);
  }, [responseText]);

  const getIconForWeek = (week: number) => {
    const iconMap = {
      1: Users,
      2: BookOpen,
      3: Zap,
      4: MessageSquare,
      5: Zap,
      6: Sparkles,
      7: Users,
      8: Award,
      9: Crown,
    };
    return iconMap[week as keyof typeof iconMap] || Target;
  };

  const getColorForWeek = (week: number) => {
    const colorMap = {
      1: "from-blue-500 to-cyan-500",
      2: "from-green-500 to-emerald-500",
      3: "from-purple-500 to-pink-500",
      4: "from-orange-500 to-red-500",
      5: "from-indigo-500 to-blue-500",
      6: "from-cyan-500 to-blue-500",
      7: "from-green-500 to-teal-500",
      8: "from-purple-500 to-indigo-500",
      9: "from-yellow-500 to-orange-500",
    };
    return colorMap[week as keyof typeof colorMap] || "from-gray-500 to-gray-600";
  };

  // activeMilestones is only from API now
  const activeMilestones = showApiMilestones && milestones.length > 0 ? milestones : [];
  const currentMilestone = selectedMilestone || activeMilestones.find((m) => m.week === currentWeek) || activeMilestones[0] || null;
  const completedWeeks = activeMilestones.filter((m) => m.completed).length;
  const progressPercentage = (completedWeeks / totalWeeks) * 100;

  const analytics = {
    tasksCompleted: twinData.completedTasks,
    totalTasks: twinData.totalTasks,
    twinAccuracy: twinData.accuracy,
    weeklyProgress: twinData.weeklyProgress,
    streakDays: twinData.currentStreak,
    timeSpent: twinData.timeSpent,
    focusArea: twinData.focusArea,
    insights: twinData.nextGoal,
  };

  const handleSubmitResponse = async () => {
    if (!currentMilestone) {
      alert("Select a milestone before submitting your response.");
      return;
    }

    const biographyMilestoneId = currentMilestone.id ?? "";

    const payload: Record<string, any> = {
      // Send the milestone id exactly as provided by the API (string GUID or numeric string).
      biographyMilestoneId,
      // parentTaskAnswerId should be null when there's no parent answer rather than 0.
      parentTaskAnswerId: null,
      aiTask: "",
      inference: "",
      // API requires createTaskAnswerDto; include both casings to guard server model binding
      createTaskAnswerDto: {
        Answer: responseText || "",
        answer: responseText || "",
      },
      // Also include top-level duplicates to be extra-safe for any server that reads them
      Answer: responseText || "",
      answer: responseText || "",
    };

    // Debug: log payload to console as JSON to ensure values are visible
    console.log("Follow-up payload (json):", JSON.stringify(payload));

    setLoading(true);
    try {
      const res = await apiFetch("biography-milestones/generate-follow-up-task", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      // Try to read response as text first for better error messages
      const text = await res.text();
      let data: any = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch (e) {
        data = text;
      }

      if (res.ok) {
        console.log("Follow-up task response:", data);

        // Robustly extract the created TaskAnswer DTO and any AI question text from the response.
        let answerObj: any = null;
        let aiQuestion: string | undefined;

        const candidates = [data, data?.data, data?.result, data?.value].filter(Boolean);
        for (const c of candidates) {
          if (!c) continue;
          if (c.answer) { answerObj = c.answer; break; }
          if (c.Answer) { answerObj = c.Answer; break; }
          // Some APIs return the DTO directly at the root
          if (c.taskAnswerId || c.TaskAnswerId || c.biographyMilestoneId || c.BiographyMilestoneId) { answerObj = c; break; }
          // Nested wrapper used in some Result<T> shapes
          if (c.value && (c.value.answer || c.value.Answer)) { answerObj = c.value.answer || c.value.Answer; break; }
        }

        // Fallback: check deeper nested Answer property
        if (!answerObj && data?.Answer) answerObj = data.Answer;
        if (!answerObj && data?.answer) answerObj = data.answer;

        // AI question may be present on the wrapper or as a separate property
        aiQuestion = data?.aiQuestion ?? data?.AIQuestion ?? data?.AIquestion ?? answerObj?.aiTask ?? answerObj?.AITask ?? undefined;

        const bioId = answerObj?.biographyMilestoneId ?? answerObj?.BiographyMilestoneId ?? null;

        // Clear the textarea immediately
        setResponseText("");

        // Replace the current task with the AI question (if provided) and mark completed
        if (aiQuestion && currentMilestone) {
          setMilestones((prev) => prev.map((m) => (String(m.id) === String(currentMilestone.id) ? { ...m, task: aiQuestion, completed: true, completedAt: new Date().toISOString() } : m)));
          setSelectedMilestone((prev) => (prev ? { ...prev, task: aiQuestion, completed: true, completedAt: new Date().toISOString() } : prev));
        } else if (answerObj && currentMilestone) {
          // Fallback: if no AI question provided but answer text exists, update task to answer
          const fallbackText = answerObj?.Answer ?? answerObj?.answer ?? null;
          if (fallbackText) {
            setMilestones((prev) => prev.map((m) => (String(m.id) === String(currentMilestone.id) ? { ...m, task: fallbackText, completed: true, completedAt: new Date().toISOString() } : m)));
            setSelectedMilestone((prev) => (prev ? { ...prev, task: fallbackText, completed: true, completedAt: new Date().toISOString() } : prev));
          }
        }

      } else {
        const msg = (data && (data.message || data.error)) || text || `HTTP ${res.status}`;
        console.warn("Failed to create follow-up task:", msg);
        alert("Failed to create follow-up task: " + msg);
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Network error while creating follow-up task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2 sm:space-y-3 lg:space-y-4 max-w-full mobile-scroll-safe">
      {/* Why each milestone matters (moved to top) */}
      <Card className="mt-2 mb-3 rounded-md">
        <CardContent className="p-2">
          <h3 className="text-xs font-semibold mb-3">Why each milestone matters</h3>
          <p className="text-xs text-gray-800 dark:text-gray-200 font-medium">Milestones help your twin learn your preferences and style. Answer clearly and honestly so it learns accurately.</p>
        </CardContent>
      </Card>

      <div className="mb-1 flex flex-col sm:flex-row sm:items-center sm:gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={loadAllMilestones}
            disabled={loading}
            className="px-4 py-2 bg-electric-teal text-white rounded-lg text-xs font-medium hover:bg-electric-teal/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" />
                Loading...
              </>
            ) : (
              <>
                <BookOpen className="h-3 w-3" />
                View Milestones
              </>
            )}
          </button>
        </div>

        <div className="mt-2 sm:mt-0 text-xs text-muted-foreground">Choose a milestone from the dropdown to view its details and respond.</div>
      </div>

      {/* Dropdown list instead of grid */}
      <div className="mb-4">
        <label className="block text-[11px] font-semibold mb-2">Milestones</label>
        <select
          className="w-full sm:w-1/2 bg-white border rounded px-3 py-2 text-xs"
          value={currentMilestone?.id ?? ""}
          onChange={(e) => {
            const id = e.target.value;
            const m = activeMilestones.find((x) => x.id === id);
            if (m) setSelectedMilestone(m);
            else setSelectedMilestone(null);
          }}
        >
          <option value="">Select a milestone...</option>
          {activeMilestones.map((m) => (
            <option key={m.id} value={m.id}>{m.topic}</option>
          ))}
        </select>
      </div>

      {/* Current Milestone — compact, details above a full-width textarea */}
      <div className="w-full max-w-[64ch] bg-gradient-to-br from-electric-teal/4 to-neural-blue/4 rounded-lg p-1">
      <Card className={`rounded-lg border shadow-sm ${currentMilestone?.phase === "autobiography" ? "border-electric-teal/20 bg-white/50" : "border-neural-blue/20 bg-white/50"}`}>
        <CardHeader className="p-2 bg-transparent">
          <div className="flex items-start gap-3">

            <div className="min-w-0 flex-1">
              {/* milestone title removed from above textarea as requested */}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-2">
          <div className="flex flex-col gap-3">
            {/* Compact centered summary and textarea */}
            <div className="flex flex-col items-center w-full">
              <div className="w-full max-w-[60ch]">
                <div className="flex items-center justify-between text-[11px] text-gray-800 dark:text-gray-200">
                  <div className="min-w-0 pr-4 text-left">
                    <div className="text-[11px] font-semibold">Objective</div>
                    <div className="text-[11px]">{currentMilestone?.objective ?? 'No objective provided.'}</div>
                  </div>

                  <div className="flex-1" />

                  <div className="min-w-0 pl-4 text-right">
                    <div className="text-[11px] font-semibold">Task</div>
                    <div className="text-[11px] whitespace-pre-wrap max-h-28 overflow-auto">{currentMilestone?.task ?? 'No task provided.'}</div>
                  </div>
                </div>
              </div>

              <div className="w-full max-w-[60ch] mt-2">
                <textarea
                  ref={textareaRef}
                  value={responseText}
                  onChange={(e) => {
                    const val = (e.target as HTMLTextAreaElement).value;
                    setResponseText(val);
                    adjustTextareaHeight(e.target as HTMLTextAreaElement);
                  }}
                  onKeyDown={(e: React.KeyboardEvent<HTMLTextAreaElement>) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmitResponse();
                    }
                  }}
                  onInput={(e) => adjustTextareaHeight((e.target as HTMLTextAreaElement))}
                  onFocus={() => adjustTextareaHeight()}
                  className="w-full p-2 bg-white/80 border-2 border-electric-teal/30 rounded-md resize-none text-sm min-h-[80px] focus:ring-2 focus:ring-electric-teal/30 focus:border-electric-teal transition"
                  placeholder="Write your response to the task here..."
                />

                <div className="mt-2 flex justify-end">
                  <button
                    onClick={handleSubmitResponse}
                    className="px-3 py-1 bg-gradient-to-r from-electric-teal to-cyber-blue text-white rounded-md text-sm disabled:opacity-50"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      </div>


      {/* Analytics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6">
        <Card className="bg-gradient-to-br from-neural-blue/5 to-electric-teal/5 border-electric-teal/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Target className="h-3 w-3 sm:h-4 sm:w-4 text-electric-teal" />
              <div className="text-sm font-bold text-electric-teal">{analytics.tasksCompleted}</div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">Tasks Done</div>
            <div className="text-[10px] sm:text-xs text-electric-teal">of {analytics.totalTasks}</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyber-blue/5 to-neural-blue/5 border-cyber-blue/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-cyber-blue" />
              <div className="text-sm font-bold text-cyber-blue">{analytics.twinAccuracy}%</div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">Twin Accuracy</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-ai-accent/5 to-electric-teal/5 border-ai-accent/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-ai-accent" />
              <div className="text-sm font-bold text-ai-accent">{analytics.weeklyProgress}%</div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">Week Progress</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-neural-blue/5 to-ai-accent/5 border-neural-blue/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-neural-blue" />
              <div className="text-sm font-bold text-neural-blue">{analytics.timeSpent}</div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">This Week</div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card className="mb-4 sm:mb-6">
        <CardContent className="p-3 sm:p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold">Overall Journey</h3>
            <Badge variant="secondary" className="text-[10px] sm:text-xs">Week {currentWeek} of {totalWeeks}</Badge>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 mb-2">
            <div className="bg-gradient-to-r from-electric-teal to-cyber-blue h-2 sm:h-3 rounded-full transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
          </div>
          <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">{completedWeeks} weeks completed • {totalWeeks - completedWeeks} weeks remaining</p>
        </CardContent>
      </Card>

    </div>
  );
};

export default Milestones;
