import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  Calendar,
  Target,
  Award,
  Settings,
  BarChart3,
  Clock,
  CheckCircle,
} from "lucide-react";

const Analytics = () => {
  const stats = {
    totalEntries: 78,
    weeklyStreak: 7,
    totalPoints: 1240,
    averageDaily: 3.2,
    completionRate: 85,
    twinProgress: 68,
  };

  const weeklyData = [
    { day: "Mon", entries: 4, points: 150 },
    { day: "Tue", entries: 3, points: 120 },
    { day: "Wed", entries: 5, points: 200 },
    { day: "Thu", entries: 2, points: 80 },
    { day: "Fri", entries: 4, points: 160 },
    { day: "Sat", entries: 3, points: 100 },
    { day: "Sun", entries: 2, points: 90 },
  ];

  const categories = [
    { name: "Memory", entries: 25, percentage: 32 },
    { name: "Reflection", entries: 20, percentage: 26 },
    { name: "Goals", entries: 18, percentage: 23 },
    { name: "Growth", entries: 15, percentage: 19 },
  ];

  const achievements = [
    {
      title: "First Week",
      description: "Completed your first 7 days",
      earned: true,
      date: "Jan 8, 2024",
    },
    {
      title: "Memory Master",
      description: "Shared 25 childhood memories",
      earned: true,
      date: "Jan 12, 2024",
    },
    {
      title: "Reflection Guru",
      description: "Complete 50 reflection tasks",
      earned: false,
      progress: 40,
    },
    {
      title: "Twin Builder",
      description: "Reach 100 total entries",
      earned: false,
      progress: 78,
    },
  ];

  return (
    <div className="space-y-3 sm:space-y-4 max-w-full mobile-scroll-safe">
      <div className="mb-3 sm:mb-4">
        <h1 className="text-sm sm:text-base font-semibold mb-1 bg-gradient-to-r from-electric-teal to-cyber-blue bg-clip-text text-transparent">
          Analytics
        </h1>
        <p className="text-xs text-gray-800 dark:text-gray-100 font-medium">
          Track your Twin training progress and insights
        </p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-4">
        <Card className="bg-gradient-to-br from-electric-teal/12 to-neural-blue/12 border-electric-teal/30 shadow-md">
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-base font-bold text-electric-teal">
              {stats.totalEntries}
            </div>
            <div className="text-xs text-gray-900 dark:text-white font-semibold">
              Total Entries
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyber-blue/12 to-neural-blue/12 border-cyber-blue/30 shadow-md">
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-base font-bold text-cyber-blue">
              {stats.weeklyStreak}
            </div>
            <div className="text-xs text-gray-900 dark:text-white font-semibold">
              Day Streak
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-ai-accent/12 to-electric-teal/12 border-ai-accent/30 shadow-md">
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-base font-bold text-ai-accent">
              {stats.totalPoints}
            </div>
            <div className="text-xs text-gray-900 dark:text-white font-semibold">
              Total Points
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-neural-blue/12 to-cyber-blue/12 border-neural-blue/30 shadow-md">
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-base font-bold text-neural-blue">
              {stats.averageDaily}
            </div>
            <div className="text-xs text-gray-900 dark:text-white font-semibold">
              Daily Average
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Twin Progress */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-electric-teal" />
            Twin Training Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground/80">
                Overall Progress
              </span>
              <span className="text-sm font-medium">{stats.twinProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-electric-teal to-cyber-blue h-3 rounded-full transition-all duration-300"
                style={{ width: `${stats.twinProgress}%` }}
              ></div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="text-base font-semibold text-green-600">
                  {stats.completionRate}%
                </div>
                <div className="text-xs text-foreground/80">
                  Completion Rate
                </div>
              </div>
              <div className="text-center">
                <div className="text-base font-semibold text-blue-600">
                  Active
                </div>
                <div className="text-xs text-foreground/80">Twin Status</div>
              </div>
              <div className="text-center">
                <div className="text-base font-semibold text-purple-600">
                  Learning
                </div>
                <div className="text-xs text-foreground/80">Phase</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-cyber-blue" />
              This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weeklyData.map((day, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium w-8">{day.day}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-muted rounded">
                        <div
                          className="h-full bg-electric-teal rounded"
                          style={{ width: `${(day.entries / 5) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-800 dark:text-gray-200 font-medium">
                        {day.entries} entries
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-electric-teal font-semibold">
                    +{day.points}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-green-600" />
              Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {categories.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{category.name}</span>
                    <span className="text-xs text-foreground/80">
                      {category.entries} entries
                    </span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded">
                    <div
                      className="h-full bg-gradient-to-r from-electric-teal to-cyber-blue rounded"
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-600" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  achievement.earned
                    ? "bg-green-50 border-green-200"
                    : "bg-muted/30 border-border"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{achievement.title}</h4>
                    <p className="text-sm text-foreground/80">
                      {achievement.description}
                    </p>
                  </div>
                  <div>
                    {achievement.earned ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                    )}
                  </div>
                </div>
                {achievement.earned ? (
                  <Badge variant="outline" className="text-xs">
                    Earned {achievement.date}
                  </Badge>
                ) : (
                  <div className="space-y-1">
                    <div className="text-xs text-foreground/80">
                      Progress: {achievement.progress}/
                      {achievement.title === "Reflection Guru" ? "50" : "100"}
                    </div>
                    <div className="w-full h-1 bg-muted rounded">
                      <div
                        className="h-full bg-electric-teal rounded"
                        style={{
                          width: `${
                            achievement.title === "Reflection Guru"
                              ? (achievement.progress! / 50) * 100
                              : (achievement.progress! / 100) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
