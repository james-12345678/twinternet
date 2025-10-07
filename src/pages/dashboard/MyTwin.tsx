import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import {
  User,
  MessageCircle,
  Send,
  Sparkles,
  Camera,
  FileText,
  Mic,
  Heart,
  Zap,
  Smile,
} from "lucide-react";

const MyTwin = () => {
  const { user } = useAuth();
  const [inputText, setInputText] = useState("");

  const twinPersonality = {
    mood: "Energetic",
    learningFocus: "Creative Problem Solving",
    lastActive: "Active now",
    conversationTopics: [
      "Technology & Innovation",
      "Creative Projects",
      "Personal Growth",
      "Future Planning",
    ],
    twinInsights: [
      "You're most creative in the mornings",
      "You love collaborative brainstorming",
      "Innovation excites you the most",
      "You thrive on learning new technologies",
    ],
  };

  const sharingOptions = [
    { icon: Camera, label: "Photo", color: "text-electric-teal" },
    { icon: FileText, label: "Document", color: "text-neural-blue" },
    { icon: Mic, label: "Voice Note", color: "text-cyber-blue" },
  ];

  const handleSendMessage = () => {
    if (inputText.trim()) {
      setInputText("");
    }
  };


  const handleShareMemory = () => {
    const prompts = [
      "What's your most cherished childhood memory?",
      "Tell me about a time you felt truly proud of yourself.",
      "What's a funny memory that always makes you smile?",
    ];
    const selectedPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    setInputText(
      (prev) =>
        prev + (prev ? "\n\n" : "") + `💭 Memory prompt: ${selectedPrompt}\n\n`,
    );
  };

  const handleRandomQuestion = () => {
    const questions = [
      "If you could have dinner with anyone, living or dead, who would it be and why?",
      "What's something you've always wanted to learn but haven't had the chance to?",
      "What's the best advice you've ever received?",
    ];
    const selectedQuestion =
      questions[Math.floor(Math.random() * questions.length)];
    setInputText(
      (prev) => prev + (prev ? "\n\n" : "") + `❓ ${selectedQuestion}\n\n`,
    );
  };

  const handleFeelingsCheck = () => {
    const feelingsPrompts = [
      "How are you feeling right now, and what's contributing to that feeling?",
      "What emotions have you experienced most today?",
      "What's bringing you joy or excitement lately?",
    ];
    const selectedPrompt =
      feelingsPrompts[Math.floor(Math.random() * feelingsPrompts.length)];
    setInputText(
      (prev) =>
        prev +
        (prev ? "\n\n" : "") +
        `💚 Feelings check-in: ${selectedPrompt}\n\n`,
    );
  };

  return (
    <div className="space-y-3 sm:space-y-4 max-w-full mobile-scroll-safe">
      {/* Twin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-logo-teal/20 bg-gradient-to-br from-logo-teal to-logo-blue text-white text-sm font-bold rounded-full flex items-center justify-center">
              🤖
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full border-1 border-background flex items-center justify-center">
              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
              {user?.name}'s Twin
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Badge className="bg-green-100 text-green-800 text-[10px] sm:text-xs px-1.5 py-0.5">
                {twinPersonality.lastActive}
              </Badge>
              <span className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">
                Mood: {twinPersonality.mood}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* What I Know About You & Topics Sections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <Card className="border-electric-teal/20">
          <CardContent className="p-3">
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-2">
                <User className="h-3 w-3 sm:h-4 sm:w-4 animate-pulse text-logo-teal" />
                <h3 className="bg-gradient-to-r from-logo-teal via-electric-teal to-logo-blue bg-clip-text text-transparent animate-pulse font-bold text-xs sm:text-sm">
                  ✨ What I Know About You ✨
                </h3>
              </div>
            </div>
            <div className="space-y-2">
              {twinPersonality.twinInsights.map((insight, index) => (
                <div
                  key={index}
                  className="p-2 rounded bg-gradient-to-r from-logo-teal/5 to-logo-blue/5 border-l-2 border-logo-teal"
                >
                  <p className="text-[10px] sm:text-xs font-medium text-gray-800 dark:text-gray-100">
                    {insight}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-electric-teal/20">
          <CardContent className="p-3">
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 animate-pulse text-logo-teal" />
                <h3 className="bg-gradient-to-r from-logo-teal via-electric-teal to-logo-blue bg-clip-text text-transparent animate-pulse font-bold text-xs sm:text-sm">
                  ✨ Topics ✨
                </h3>
              </div>
            </div>
            <div className="space-y-2">
              {twinPersonality.conversationTopics.map((topic, index) => (
                <div
                  key={index}
                  className="p-2 rounded bg-gradient-to-r from-logo-teal/5 to-logo-blue/5 border-l-2 border-logo-teal"
                >
                  <p className="text-[10px] sm:text-xs font-medium text-gray-800 dark:text-gray-100">
                    {topic}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Share Interface */}
      <Card className="border-electric-teal/20 shadow-lg shadow-neural-blue/10 bg-gradient-to-r from-background to-neural-blue/3">
        <CardContent className="p-3 sm:p-4">
          <h3 className="font-semibold text-xs mb-2 flex items-center gap-2">
            <MessageCircle className="h-3 w-3 text-electric-teal" />
            Share with Your Twin
          </h3>
          <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 mb-3">
            Share anything with your Twin to help it learn about you and your
            preferences.
          </p>

          {/* Quick Action Buttons */}
          <div className="mb-4">
            <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 mb-2">
              Quick prompts to get you started:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="justify-start hover:bg-red-50 hover:border-red-200 transition-all duration-200 text-xs"
                onClick={handleShareMemory}
              >
                <Heart className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-electric-teal" />
                Share a Memory
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="justify-start hover:bg-yellow-50 hover:border-yellow-200 transition-all duration-200 text-xs"
                onClick={handleRandomQuestion}
              >
                <Zap className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-neural-blue" />
                Random Question
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="justify-start hover:bg-green-50 hover:border-green-200 transition-all duration-200 text-xs"
                onClick={handleFeelingsCheck}
              >
                <Smile className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-ai-accent" />
                How I'm Feeling
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <Textarea
              placeholder="Tell your Twin anything... thoughts, experiences, ideas, feelings..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="min-h-[60px] resize-none text-xs"
            />

            <div className="flex justify-between items-center">
              <div className="flex gap-1 sm:gap-2">
                {sharingOptions.map((option) => (
                  <Button
                    key={option.label}
                    variant="ghost"
                    size="sm"
                    className="flex-shrink-0 p-1 sm:p-2"
                    onClick={() => {
                      // Simple file upload placeholder
                      alert(`${option.label} upload feature coming soon!`);
                    }}
                  >
                    <option.icon
                      className={`h-3 w-3 sm:h-4 sm:w-4 ${option.color}`}
                    />
                  </Button>
                ))}
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-gradient-to-r from-logo-teal to-logo-blue text-xs"
                size="sm"
              >
                <Send className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                Share with Twin
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MyTwin;
