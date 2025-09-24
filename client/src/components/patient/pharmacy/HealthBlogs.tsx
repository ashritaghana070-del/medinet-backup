
import React from 'react';
import { Layout } from '../pages/Layout';
import { Calendar, User, ArrowRight, Search, FileText, Heart, Tag } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../ui/card';
import { Button } from '../../../ui/button';

const HealthBlogs = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Heart Health: Prevention Tips for All Ages",
      excerpt: "Heart disease remains the leading cause of death globally. Learn simple steps you can take to keep your heart healthy.",
      author: "Dr. Sarah Johnson",
      date: "May 5, 2023",
      category: "Cardiology",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Heart Health", "Prevention", "Lifestyle"]
    },
    {
      id: 2,
      title: "Mental Health in the Digital Age: Finding Balance",
      excerpt: "With increasing screen time and digital connections, learn strategies to maintain mental wellness in today's connected world.",
      author: "Dr. Michael Chen",
      date: "April 18, 2023",
      category: "Mental Health",
      image: "https://images.unsplash.com/photo-1542736667-069246bdbc6d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Mental Health", "Digital Wellness", "Self-care"]
    },
    {
      id: 3,
      title: "Nutrition Myths Debunked: What Science Actually Says",
      excerpt: "From superfoods to fad diets, we separate fact from fiction with evidence-based nutrition information.",
      author: "Dr. Emily Rodriguez",
      date: "March 30, 2023",
      category: "Nutrition",
      image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Nutrition", "Diet", "Health Facts"]
    },
    {
      id: 4,
      title: "Childhood Vaccinations: What Parents Need to Know",
      excerpt: "A comprehensive guide to childhood vaccines, their safety, and importance for public health.",
      author: "Dr. James Wilson",
      date: "March 12, 2023",
      category: "Pediatrics",
      image: "https://images.unsplash.com/photo-1576765608866-5b51046452be?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Vaccines", "Children's Health", "Preventive Care"]
    },
    {
      id: 5,
      title: "Sleep Quality: The Forgotten Pillar of Health",
      excerpt: "How sleep affects your physical and mental health, and practical tips for getting better rest.",
      author: "Dr. Lisa Park",
      date: "February 25, 2023",
      category: "Sleep Medicine",
      image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Sleep", "Rest", "Health Tips"]
    },
    {
      id: 6,
      title: "Exercise at Any Age: Tailoring Fitness to Your Life Stage",
      excerpt: "From childhood to senior years, discover how to adapt physical activity for maximum benefits throughout life.",
      author: "Dr. Robert Brown",
      date: "February 8, 2023",
      category: "Sports Medicine",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Exercise", "Fitness", "Aging"]
    }
  ];

  const categories = [
    "All Categories", "Cardiology", "Mental Health", "Nutrition", 
    "Pediatrics", "Sleep Medicine", "Sports Medicine", "Dermatology"
  ];

  const popularTags = [
    "Health Tips", "Prevention", "Mental Health", "Nutrition", 
    "Exercise", "Sleep", "Children's Health", "Heart Health"
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-wellify-700 to-accent-600 bg-clip-text text-transparent mb-4">
            Health Blogs & Information
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Expert-written articles, health news, and medical information to keep you informed about the latest in healthcare.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content area */}
          <div className="lg:w-2/3">
            {/* Search bar */}
            <div className="mb-8 relative">
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-wellify-500"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>

            {/* Featured article */}
            <div className="mb-10 bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative h-96">
                <img 
                  src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                  alt="Featured article" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6">
                    <span className="bg-accent-600 text-white px-3 py-1 rounded-full text-sm mb-3 inline-block">
                      Featured
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      The Future of Telehealth: How Technology is Transforming Healthcare Access
                    </h2>
                    <div className="flex items-center text-white/80 text-sm">
                      <User className="h-4 w-4 mr-1" />
                      <span className="mr-4">Dr. Jennifer Adams</span>
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>May 9, 2023</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Telehealth has seen unprecedented growth since 2020, revolutionizing how patients access care. 
                  This article explores the benefits, challenges, and future prospects of virtual healthcare delivery, 
                  including AI diagnostics, remote monitoring, and expanding access to underserved communities.
                </p>
                <Button className="bg-gradient-to-r from-wellify-600 to-accent-600 hover:from-wellify-700 hover:to-accent-700">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Blog posts grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <span className="bg-wellify-100 text-wellify-700 px-2 py-0.5 rounded-full text-xs">
                        {post.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl hover:text-wellify-600 transition-colors">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="flex items-center text-sm mt-2">
                      <User className="h-3 w-3 mr-1" />
                      <span className="mr-3">{post.author}</span>
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{post.date}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{post.excerpt}</p>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs text-gray-500">
                          #{tag.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>
                    <Button variant="ghost" className="text-wellify-600 hover:text-wellify-700 p-0 hover:bg-transparent">
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Button variant="outline" className="mr-4 border-wellify-600 text-wellify-600">Previous</Button>
              <Button className="bg-gradient-to-r from-wellify-600 to-accent-600 hover:from-wellify-700 hover:to-accent-700">
                View More Articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-8">
            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-wellify-600" />
                  Categories
                </CardTitle>
              </CardHeader>
              <CardContent className="py-0">
                <ul className="space-y-1">
                  {categories.map((category) => (
                    <li key={category}>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start hover:text-wellify-600 hover:bg-wellify-50"
                      >
                        {category}
                      </Button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Popular tags */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Tag className="h-5 w-5 mr-2 text-wellify-600" />
                  Popular Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <span 
                      key={tag} 
                      className="bg-wellify-50 text-wellify-700 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-wellify-100 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter subscription */}
            <Card className="bg-gradient-to-br from-accent-500 to-accent-600 text-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-5 w-5 mr-2" />
                  Health Newsletter
                </CardTitle>
                <CardDescription className="text-white/80">
                  Stay updated with the latest health tips and medical breakthroughs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-3 py-2 rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <Button className="w-full bg-white text-accent-600 hover:bg-white/90">
                    Subscribe Now
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HealthBlogs;
