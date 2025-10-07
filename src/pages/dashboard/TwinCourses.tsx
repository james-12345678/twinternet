import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Star,
  PlayCircle,
  Plus,
  CreditCard,
  GraduationCap,
  Code,
  Monitor,
  Brain,
  Target,
  Palette,
  Heart,
  Calculator,
  Users,
  Globe,
  Camera,
  Gavel,
  Lock,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  faculty: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  rating: number;
  progress?: number;
  icon: any;
  color: string;
  price: number;
  university: string;
  modules: string[];
  locked?: boolean;
}

const TwinCourses = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("All Faculties");
  const [showPayment, setShowPayment] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("");

  const faculties = [
    "All Faculties",
    "Technology & Engineering",
    "Business & Management", 
    "Arts & Humanities",
    "Health & Medicine",
    "Natural Sciences",
  ];

  // Simplified course catalog - 3 courses per faculty
  const courses: Course[] = [
    // Technology & Engineering
    {
      id: "cs-fundamentals",
      title: "Computer Science Fundamentals",
      description: "Core programming and computational thinking",
      faculty: "Technology & Engineering",
      level: "Beginner",
      duration: "8 weeks",
      rating: 4.9,
      progress: 45,
      icon: Monitor,
      color: "from-blue-500 to-blue-600",
      price: 49,
      university: "University of Nairobi",
      modules: ["Programming Basics", "Data Structures", "Algorithms"]
    },
    {
      id: "web-development",
      title: "Web Development",
      description: "HTML, CSS, JavaScript fundamentals",
      faculty: "Technology & Engineering",
      level: "Beginner",
      duration: "6 weeks",
      rating: 4.8,
      icon: Code,
      color: "from-green-500 to-green-600",
      price: 39,
      university: "MIT",
      modules: ["HTML5", "CSS3", "JavaScript"],
      locked: true
    },
    {
      id: "ai-prompting",
      title: "AI & Machine Learning",
      description: "AI tools and machine learning basics",
      faculty: "Technology & Engineering",
      level: "Intermediate",
      duration: "4 weeks",
      rating: 4.9,
      progress: 65,
      icon: Brain,
      color: "from-purple-500 to-purple-600",
      price: 59,
      university: "Kenyatta University",
      modules: ["AI Basics", "ML Algorithms", "Practical AI"]
    },

    // Business & Management
    {
      id: "business-strategy",
      title: "Business Strategy",
      description: "Strategic thinking and business planning",
      faculty: "Business & Management",
      level: "Intermediate",
      duration: "6 weeks",
      rating: 4.5,
      icon: Target,
      color: "from-emerald-500 to-emerald-600",
      price: 45,
      university: "Strathmore University",
      modules: ["Strategic Planning", "Market Analysis", "Business Models"]
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing",
      description: "Modern marketing strategies and tools",
      faculty: "Business & Management",
      level: "Beginner",
      duration: "5 weeks",
      rating: 4.6,
      icon: Globe,
      color: "from-orange-500 to-orange-600",
      price: 39,
      university: "USIU Africa",
      modules: ["Social Media", "SEO/SEM", "Analytics"]
    },
    {
      id: "entrepreneurship",
      title: "Entrepreneurship",
      description: "Starting and scaling businesses",
      faculty: "Business & Management",
      level: "Advanced",
      duration: "8 weeks",
      rating: 4.4,
      icon: Users,
      color: "from-amber-500 to-amber-600",
      price: 65,
      university: "Harvard Business School",
      modules: ["Business Formation", "Funding", "Growth Strategies"],
      locked: true
    },

    // Arts & Humanities
    {
      id: "creative-writing",
      title: "Creative Writing",
      description: "Fiction, poetry, and creative expression",
      faculty: "Arts & Humanities",
      level: "Beginner",
      duration: "6 weeks",
      rating: 4.3,
      icon: BookOpen,
      color: "from-rose-500 to-rose-600",
      price: 35,
      university: "Kenyatta University",
      modules: ["Fiction Writing", "Poetry", "Creative Process"]
    },
    {
      id: "digital-art",
      title: "Digital Art & Design",
      description: "Modern digital creative tools",
      faculty: "Arts & Humanities",
      level: "Intermediate",
      duration: "7 weeks",
      rating: 4.7,
      icon: Palette,
      color: "from-pink-500 to-pink-600",
      price: 49,
      university: "University of the Arts London",
      modules: ["Photoshop", "Illustrator", "Design Principles"],
      locked: true
    },
    {
      id: "photography",
      title: "Photography Masterclass",
      description: "Professional photography techniques",
      faculty: "Arts & Humanities",
      level: "Beginner",
      duration: "5 weeks",
      rating: 4.6,
      icon: Camera,
      color: "from-indigo-500 to-indigo-600",
      price: 42,
      university: "Multimedia University",
      modules: ["Camera Basics", "Composition", "Post-Processing"]
    },

    // Health & Medicine
    {
      id: "public-health",
      title: "Public Health Fundamentals",
      description: "Community health and wellness",
      faculty: "Health & Medicine",
      level: "Beginner",
      duration: "8 weeks",
      rating: 4.5,
      icon: Heart,
      color: "from-red-500 to-red-600",
      price: 55,
      university: "University of Nairobi",
      modules: ["Epidemiology", "Health Policy", "Disease Prevention"]
    },
    {
      id: "nutrition",
      title: "Nutrition Science",
      description: "Food science and dietary planning",
      faculty: "Health & Medicine",
      level: "Intermediate",
      duration: "6 weeks",
      rating: 4.4,
      icon: Heart,
      color: "from-green-500 to-green-600",
      price: 48,
      university: "Moi University",
      modules: ["Nutritional Science", "Diet Planning", "Food Safety"]
    },
    {
      id: "mental-health",
      title: "Mental Health Awareness",
      description: "Psychology and mental wellness",
      faculty: "Health & Medicine",
      level: "Beginner",
      duration: "4 weeks",
      rating: 4.7,
      icon: Brain,
      color: "from-teal-500 to-teal-600",
      price: 38,
      university: "Egerton University",
      modules: ["Psychology Basics", "Mental Wellness", "Support Systems"]
    },

    // Natural Sciences
    {
      id: "environmental-science",
      title: "Environmental Science",
      description: "Climate and sustainability studies",
      faculty: "Natural Sciences",
      level: "Intermediate",
      duration: "10 weeks",
      rating: 4.4,
      icon: Globe,
      color: "from-green-500 to-green-600",
      price: 52,
      university: "Jomo Kenyatta University",
      modules: ["Climate Science", "Conservation", "Sustainability"]
    },
    {
      id: "mathematics",
      title: "Applied Mathematics",
      description: "Mathematical modeling and analysis",
      faculty: "Natural Sciences",
      level: "Advanced",
      duration: "12 weeks",
      rating: 4.3,
      icon: Calculator,
      color: "from-blue-500 to-blue-600",
      price: 68,
      university: "Cambridge University",
      modules: ["Calculus", "Statistics", "Mathematical Modeling"],
      locked: true
    },
    {
      id: "chemistry",
      title: "Chemistry Fundamentals",
      description: "Basic chemistry principles and applications",
      faculty: "Natural Sciences",
      level: "Beginner",
      duration: "8 weeks",
      rating: 4.5,
      icon: Calculator,
      color: "from-purple-500 to-purple-600",
      price: 45,
      university: "Maseno University",
      modules: ["Atomic Structure", "Chemical Reactions", "Lab Techniques"]
    },
  ];

  // Filter courses
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFaculty = selectedFaculty === "All Faculties" || course.faculty === selectedFaculty;
    return matchesSearch && matchesFaculty;
  });

  const handleEnrollClick = (course: Course) => {
    if (course.locked) {
      alert("This course is locked. Complete prerequisite courses to unlock.");
      return;
    }
    setSelectedCourse(course);
    setShowPayment(true);
  };

  const handlePayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }
    alert(`Payment successful! Enrolled in ${selectedCourse?.title}`);
    setShowPayment(false);
    setSelectedCourse(null);
    setPaymentMethod("");
  };

  if (showPayment && selectedCourse) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <Button
            onClick={() => setShowPayment(false)}
            className="mb-4 bg-blue-600 hover:bg-blue-700"
          >
            ← Back to Courses
          </Button>

          <Card>
            <CardContent className="p-6">
              <h1 className="text-lg font-bold mb-4">{selectedCourse.title}</h1>
              
              {/* Course Modules */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold mb-3">Course Modules:</h3>
                <div className="space-y-2">
                  {selectedCourse.modules.map((module, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <span className="text-xs">{module}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="mb-6 p-4 bg-blue-50 rounded">
                <div className="text-center">
                  <div className="text-xl font-bold text-blue-600">${selectedCourse.price}</div>
                  <div className="text-xs text-gray-600">{selectedCourse.duration} • {selectedCourse.university}</div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Payment Method</label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit_card">💳 Credit Card</SelectItem>
                    <SelectItem value="debit_card">💳 Debit Card</SelectItem>
                    <SelectItem value="paypal">🔵 PayPal</SelectItem>
                    <SelectItem value="mpesa">📱 M-Pesa</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={handlePayment}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Pay ${selectedCourse.price}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl font-bold mb-2">Twin Courses</h1>
          <p className="text-sm text-gray-600">Choose from our curated course catalog</p>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4 mb-6">
          <Input
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
          <Select value={selectedFaculty} onValueChange={setSelectedFaculty}>
            <SelectTrigger className="w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {faculties.map((faculty) => (
                <SelectItem key={faculty} value={faculty}>
                  {faculty}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const Icon = course.icon;
            return (
              <Card key={course.id} className="hover:shadow-lg">
                <CardContent className="p-6">
                  {/* Course Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm mb-1">{course.title}</h3>
                      <p className="text-xs text-gray-600 mb-2">{course.description}</p>
                    </div>
                  </div>

                  {/* University */}
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="h-4 w-4 text-blue-600" />
                    <span className="text-xs text-blue-600 font-medium">{course.university}</span>
                  </div>

                  {/* Course Info */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-gray-600">{course.duration}</span>
                    <Badge className="bg-blue-100 text-blue-700">{course.level}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs">{course.rating}</span>
                    </div>
                  </div>

                  {/* Progress (if enrolled) */}
                  {course.progress && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Price */}
                  <div className="text-center mb-4">
                    <div className="text-xl font-bold text-blue-600">${course.price}</div>
                  </div>

                  {/* Action Button */}
                  <Button
                    onClick={() => {
                      if (course.locked) {
                        alert("This course is locked. Complete prerequisite courses to unlock.");
                        return;
                      }
                      course.progress ? navigate(`/train-your-twin-app/courses/${course.id}`) : handleEnrollClick(course);
                    }}
                    className={`w-full text-xs ${
                      course.locked
                        ? 'bg-gray-400 hover:bg-gray-500 cursor-not-allowed'
                        : course.progress
                        ? 'bg-green-600 hover:bg-green-700'
                        : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                    disabled={course.locked}
                  >
                    {course.locked ? (
                      <>
                        <Lock className="h-4 w-4 mr-2" />
                        Locked
                      </>
                    ) : course.progress ? (
                      <>
                        <PlayCircle className="h-4 w-4 mr-2" />
                        Continue
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Enroll Now
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-base font-medium mb-2">No courses found</h3>
            <p className="text-sm text-gray-600">Try adjusting your search or filter</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TwinCourses;
