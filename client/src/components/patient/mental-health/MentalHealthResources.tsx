import { useState } from "react"
import { Card, CardContent } from "../../../ui/card"
import { Button } from "../../../ui/button"
import { Input } from "../../../ui/input"
import { Badge } from "../../../ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select"
import { 
  BookOpen, 
  Search, 
  Play, 
  Download, 
  Clock, 
  Star, 
  Filter, 
  Video, 
  FileText, 
  Headphones, 
  Heart,
  Sparkles,
  Zap,
  Bookmark,
  Share2,
  Eye,
  TrendingUp,
  Award,
  BarChart3
} from "lucide-react"

interface Resource {
  id: string
  title: string
  description: string
  type: "article" | "video" | "audio" | "exercise"
  category: string
  duration: string
  rating: number
  difficulty: "beginner" | "intermediate" | "advanced"
  tags: string[]
  thumbnail: string
  views?: number
  bookmarks?: number
}

const mockResources: Resource[] = [
  {
    id: "1",
    title: "Understanding Anxiety: A Comprehensive Guide",
    description: "Learn about the different types of anxiety disorders and effective coping strategies to manage daily challenges.",
    type: "article",
    category: "Anxiety",
    duration: "10 min read",
    rating: 4.8,
    difficulty: "beginner",
    tags: ["anxiety", "coping", "education", "mental-health"],
    thumbnail: "/placeholder.svg?height=200&width=300",
    views: 1247,
    bookmarks: 89,
  },
  {
    id: "2",
    title: "5-Minute Breathing Exercise for Stress Relief",
    description: "A guided breathing exercise to help reduce stress and promote relaxation in stressful situations.",
    type: "audio",
    category: "Stress Management",
    duration: "5 min",
    rating: 4.9,
    difficulty: "beginner",
    tags: ["breathing", "relaxation", "stress", "meditation"],
    thumbnail: "/placeholder.svg?height=200&width=300",
    views: 892,
    bookmarks: 67,
  },
  {
    id: "3",
    title: "Cognitive Behavioral Therapy Techniques",
    description: "Learn practical CBT techniques you can use in daily life to manage negative thoughts and improve mental wellbeing.",
    type: "video",
    category: "CBT",
    duration: "15 min",
    rating: 4.7,
    difficulty: "intermediate",
    tags: ["CBT", "therapy", "techniques", "psychology"],
    thumbnail: "/placeholder.svg?height=200&width=300",
    views: 1563,
    bookmarks: 124
  },
  {
    id: "4",
    title: "Progressive Muscle Relaxation Guide",
    description: "A step-by-step guide to progressive muscle relaxation for better sleep and stress relief.",
    type: "exercise",
    category: "Relaxation",
    duration: "20 min",
    rating: 4.6,
    difficulty: "beginner",
    tags: ["relaxation", "sleep", "muscle tension", "exercise"],
    thumbnail: "/placeholder.svg?height=200&width=300",
    views: 734,
    bookmarks: 45
  },
  {
    id: "5",
    title: "Mindfulness Meditation for Beginners",
    description: "Introduction to mindfulness meditation with practical exercises and tips for daily practice.",
    type: "video",
    category: "Mindfulness",
    duration: "12 min",
    rating: 4.8,
    difficulty: "beginner",
    tags: ["mindfulness", "meditation", "awareness", "beginner"],
    thumbnail: "/placeholder.svg?height=200&width=300",
    views: 2105,
    bookmarks: 178,
  },
  {
    id: "6",
    title: "Dealing with Depression: Self-Help Strategies",
    description: "Evidence-based self-help strategies for managing depression symptoms and improving mood.",
    type: "article",
    category: "Depression",
    duration: "8 min read",
    rating: 4.5,
    difficulty: "intermediate",
    tags: ["depression", "self-help", "strategies", "mood"],
    thumbnail: "/placeholder.svg?height=200&width=300",
    views: 967,
    bookmarks: 56
  },
  {
    id: "7",
    title: "Advanced CBT: Challenging Core Beliefs",
    description: "Deep dive into identifying and challenging core beliefs that shape your thinking patterns.",
    type: "video",
    category: "CBT",
    duration: "25 min",
    rating: 4.9,
    difficulty: "advanced",
    tags: ["CBT", "core-beliefs", "psychology", "advanced"],
    thumbnail: "/placeholder.svg?height=200&width=300",
    views: 543,
    bookmarks: 89
  },
  {
    id: "8",
    title: "Sleep Hygiene Masterclass",
    description: "Comprehensive guide to improving sleep quality through better habits and routines.",
    type: "article",
    category: "Sleep",
    duration: "12 min read",
    rating: 4.7,
    difficulty: "intermediate",
    tags: ["sleep", "hygiene", "wellness", "health"],
    thumbnail: "/placeholder.svg?height=200&width=300",
    views: 1289,
    bookmarks: 102
  },
]

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [savedResources, setSavedResources] = useState<string[]>([])

  const categories = ["All Categories", "Anxiety", "Depression", "Stress Management", "CBT", "Mindfulness", "Relaxation", "Sleep"]
  const types = ["all", "article", "video", "audio", "exercise"]
  const difficulties = ["all", "beginner", "intermediate", "advanced"]

  const filteredResources = mockResources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory
    const matchesType = selectedType === "all" || resource.type === selectedType
    const matchesDifficulty = selectedDifficulty === "all" || resource.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesType && matchesDifficulty
  })

  const getTypeIcon = (type: Resource["type"]) => {
    switch (type) {
      case "article":
        return <FileText className="h-5 w-5" />
      case "video":
        return <Video className="h-5 w-5" />
      case "audio":
        return <Headphones className="h-5 w-5" />
      case "exercise":
        return <Heart className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: Resource["type"]) => {
    switch (type) {
      case "article":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "video":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "audio":
        return "bg-green-100 text-green-700 border-green-200"
      case "exercise":
        return "bg-orange-100 text-orange-700 border-orange-200"
    }
  }

  const getDifficultyColor = (difficulty: Resource["difficulty"]) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-700 border-green-200"
      case "intermediate":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "advanced":
        return "bg-red-100 text-red-700 border-red-200"
    }
  }

  const toggleSaveResource = (resourceId: string) => {
    setSavedResources(prev =>
      prev.includes(resourceId)
        ? prev.filter(id => id !== resourceId)
        : [...prev, resourceId]
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-700 bg-clip-text text-transparent">
                  Mental Health Resources
                </h1>
                <p className="text-gray-600 text-lg mt-1">
                  Discover articles, videos, exercises, and tools to support your mental health journey
                </p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-blue-200">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">{mockResources.length}+ resources available</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-800">Total Resources</p>
                <p className="text-2xl font-bold text-blue-900">{mockResources.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600 opacity-60" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-800">Articles</p>
                <p className="text-2xl font-bold text-purple-900">{mockResources.filter(r => r.type === "article").length}</p>
              </div>
              <FileText className="h-8 w-8 text-purple-600 opacity-60" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-800">Videos</p>
                <p className="text-2xl font-bold text-green-900">{mockResources.filter(r => r.type === "video").length}</p>
              </div>
              <Video className="h-8 w-8 text-green-600 opacity-60" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-800">Your Saves</p>
                <p className="text-2xl font-bold text-orange-900">{savedResources.length}</p>
              </div>
              <Bookmark className="h-8 w-8 text-orange-600 opacity-60" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-to-br from-white to-blue-50/50 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="p-8">
          <div className="flex items-center gap-2 mb-6">
            <Filter className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Find Perfect Resources</h3>
          </div>
          
          <div className="space-y-6">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search resources, topics, or techniques..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 transition-colors text-lg"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 transition-colors">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-2">
                  {categories.map((category) => (
                    <SelectItem key={category} value={category === "All Categories" ? "all" : category} className="rounded-lg py-3">
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 transition-colors">
                  <SelectValue placeholder="Resource Type" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-2">
                  {types.map((type) => (
                    <SelectItem key={type} value={type} className="rounded-lg py-3 capitalize">
                      {type === "all" ? "All Types" : type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger className="h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 transition-colors">
                  <SelectValue placeholder="Difficulty Level" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-2">
                  {difficulties.map((difficulty) => (
                    <SelectItem key={difficulty} value={difficulty} className="rounded-lg py-3 capitalize">
                      {difficulty === "all" ? "All Levels" : difficulty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("all")
                  setSelectedType("all")
                  setSelectedDifficulty("all")
                }}
                className="flex-1 h-12 border-2 border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
              >
                <Zap className="h-4 w-4 mr-2" />
                Clear All Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all" className="space-y-8">
        <TabsList className="grid w-full grid-cols-5 p-2 bg-gray-100/80 rounded-2xl border">
          <TabsTrigger value="all" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-blue-700 transition-all">
            All Resources
          </TabsTrigger>
          <TabsTrigger value="articles" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-blue-700 transition-all">
            Articles
          </TabsTrigger>
          <TabsTrigger value="videos" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-purple-700 transition-all">
            Videos
          </TabsTrigger>
          <TabsTrigger value="audio" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-green-700 transition-all">
            Audio
          </TabsTrigger>
          <TabsTrigger value="exercises" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-orange-700 transition-all">
            Exercises
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredResources.map((resource) => (
              <Card 
                key={resource.id} 
                className="group hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-blue-200 bg-gradient-to-br from-white to-gray-50/50 cursor-pointer transform hover:-translate-y-1"
              >
                <CardContent className="p-0">
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
                    <img
                      src={resource.thumbnail || "/placeholder.svg"}
                      alt={resource.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className={getTypeColor(resource.type)}>
                        <div className="flex items-center gap-1">
                          {getTypeIcon(resource.type)}
                          <span className="capitalize">{resource.type}</span>
                        </div>
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <Badge className={getDifficultyColor(resource.difficulty)}>
                        {resource.difficulty}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm font-semibold text-gray-700">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {resource.rating}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900 line-clamp-2 group-hover:text-blue-700 transition-colors leading-tight">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                        {resource.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {resource.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {resource.views}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {resource.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs bg-white">
                          {tag}
                        </Badge>
                      ))}
                      {resource.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs bg-white">
                          +{resource.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg"
                      >
                        {resource.type === "video" || resource.type === "audio" ? (
                          <>
                            <Play className="h-3 w-3 mr-1" />
                            Play
                          </>
                        ) : (
                          <>
                            <FileText className="h-3 w-3 mr-1" />
                            Read
                          </>
                        )}
                      </Button>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-9 w-9 rounded-lg border-2"
                          onClick={() => toggleSaveResource(resource.id)}
                        >
                          <Bookmark className={`h-3 w-3 ${savedResources.includes(resource.id) ? "fill-current text-blue-600" : ""}`} />
                        </Button>
                        <Button size="icon" variant="outline" className="h-9 w-9 rounded-lg border-2">
                          <Share2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredResources.length === 0 && (
            <Card className="text-center py-16 bg-gradient-to-br from-gray-50 to-blue-50/30 border-2 border-dashed border-gray-300">
              <CardContent className="space-y-6">
                <div className="p-4 bg-blue-100 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                  <Search className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">No Resources Found</h3>
                <p className="text-gray-600 max-w-md mx-auto text-lg">
                  Try adjusting your search criteria or filters to find the perfect resources for your needs.
                </p>
                <Button 
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedCategory("all")
                    setSelectedType("all")
                    setSelectedDifficulty("all")
                  }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Individual type tabs would filter the resources accordingly */}
        <TabsContent value="articles">
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Article Resources</h3>
            <p className="text-gray-600">Comprehensive written guides and educational content</p>
          </div>
        </TabsContent>

        <TabsContent value="videos">
          <div className="text-center py-12">
            <Video className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Video Resources</h3>
            <p className="text-gray-600">Visual guides and tutorial content</p>
          </div>
        </TabsContent>

        <TabsContent value="audio">
          <div className="text-center py-12">
            <Headphones className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Audio Resources</h3>
            <p className="text-gray-600">Guided meditations and audio exercises</p>
          </div>
        </TabsContent>

        <TabsContent value="exercises">
          <div className="text-center py-12">
            <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Exercise Resources</h3>
            <p className="text-gray-600">Practical exercises and activities</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}