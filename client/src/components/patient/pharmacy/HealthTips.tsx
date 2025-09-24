
import React from 'react';
import { Layout } from '../pages/Layout';
import { Bell, Zap, Heart, Apple, Moon, Dumbbell, Brain, Shield, Umbrella } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../ui/card';
import { Button } from '../../../ui/button';

const HealthTips = () => {
  const healthTips = [
    {
      id: 1,
      category: "Nutrition",
      title: "Incorporate more plant-based foods into your diet",
      description: "Aim to fill half your plate with fruits and vegetables at each meal. Plant foods are rich in fiber, vitamins, and antioxidants that help reduce inflammation and prevent chronic disease.",
      icon: Apple,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 2,
      category: "Sleep",
      title: "Establish a consistent sleep schedule",
      description: "Try to go to bed and wake up at the same time every day, even on weekends. This helps regulate your body's internal clock and improves sleep quality.",
      icon: Moon,
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 3,
      category: "Exercise",
      title: "Incorporate strength training twice weekly",
      description: "Building muscle mass helps increase metabolism, improve bone density, and maintain functional independence as you age.",
      icon: Dumbbell,
      color: "from-orange-500 to-amber-500"
    },
    {
      id: 4,
      category: "Mental Health",
      title: "Practice mindfulness for 10 minutes daily",
      description: "Regular mindfulness meditation can reduce stress, improve focus, and help manage anxiety and depression symptoms.",
      icon: Brain,
      color: "from-wellify-500 to-wellify-600"
    },
    {
      id: 5,
      category: "Prevention",
      title: "Stay up-to-date with preventive screenings",
      description: "Regular check-ups and age-appropriate screenings can detect health issues before they become serious problems.",
      icon: Shield,
      color: "from-accent-500 to-accent-600"
    },
    {
      id: 6,
      category: "Hydration",
      title: "Drink water throughout the day",
      description: "Proper hydration supports all bodily functions, helps maintain energy levels, and improves skin health.",
      icon: Umbrella,
      color: "from-sky-500 to-blue-500"
    },
  ];

  const notifications = [
    {
      id: 1,
      title: "Flu Season Alert",
      message: "Flu season is approaching. Remember to schedule your annual flu shot to stay protected.",
      date: "2 days ago",
      priority: "high"
    },
    {
      id: 2,
      title: "Heat Wave Safety",
      message: "A heat wave is expected this weekend. Stay hydrated and avoid outdoor activities during peak hours.",
      date: "Yesterday",
      priority: "medium"
    },
    {
      id: 3,
      title: "New Health Guideline",
      message: "Updated guidelines for blood pressure management have been released. Check if these changes affect your care.",
      date: "Just now",
      priority: "low"
    },
    {
      id: 4,
      title: "Medication Reminder",
      message: "Don't forget to refill your prescription before the weekend.",
      date: "3 hours ago",
      priority: "medium"
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-wellify-700 to-accent-600 bg-clip-text text-transparent mb-4">
            Health Tips & Notifications
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay informed with personalized health recommendations and important healthcare updates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Health Tips Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <Zap className="h-6 w-6 mr-2 text-wellify-600" />
                Daily Health Tips
              </h2>
              <Button variant="outline" className="border-wellify-600 text-wellify-600">
                View All Tips
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {healthTips.map((tip) => (
                <Card key={tip.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full">
                  <div className={`bg-gradient-to-r ${tip.color} h-2`} />
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {tip.category}
                        </span>
                        <CardTitle className="text-lg mt-1">{tip.title}</CardTitle>
                      </div>
                      <div className={`p-2 rounded-full bg-gradient-to-r ${tip.color}`}>
                        <tip.icon className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{tip.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="ghost" className="text-wellify-600 hover:text-wellify-700 p-0 hover:bg-transparent">
                      Learn more
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>

          {/* Notifications Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <Bell className="h-6 w-6 mr-2 text-accent-600" />
                Notifications
              </h2>
              <Button variant="outline" className="border-accent-600 text-accent-600">
                Mark All Read
              </Button>
            </div>

            <div className="space-y-4">
              {notifications.map((notification) => {
                let priorityClass = "";
                if (notification.priority === "high") {
                  priorityClass = "bg-red-100 border-red-500 text-red-800";
                } else if (notification.priority === "medium") {
                  priorityClass = "bg-amber-100 border-amber-500 text-amber-800";
                } else {
                  priorityClass = "bg-blue-100 border-blue-500 text-blue-800";
                }

                return (
                  <div 
                    key={notification.id}
                    className={`border-l-4 p-4 rounded-r-lg shadow-sm ${priorityClass}`}
                  >
                    <div className="flex justify-between">
                      <h3 className="font-semibold">{notification.title}</h3>
                      <span className="text-xs">{notification.date}</span>
                    </div>
                    <p className="mt-1 text-sm">{notification.message}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-wellify-600 to-accent-600 text-white rounded-xl">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Heart className="h-5 w-5 mr-2" />
                Health Reminder
              </h3>
              <p className="mb-4">
                Get personalized health reminders and tips based on your health profile directly to your mobile or email.
              </p>
              <Button className="w-full bg-white text-wellify-600 hover:bg-white/90">
                Set Up Notifications
              </Button>
            </div>

            <div className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Health Calendar</CardTitle>
                  <CardDescription>Upcoming health events and reminders</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="bg-wellify-100 text-wellify-700 p-2 rounded-lg mr-3 text-center min-w-[3rem]">
                        <span className="block text-xs">MAY</span>
                        <span className="block text-lg font-bold">15</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Annual Check-up</h4>
                        <p className="text-sm text-gray-500">Dr. Johnson - 10:00 AM</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="bg-wellify-100 text-wellify-700 p-2 rounded-lg mr-3 text-center min-w-[3rem]">
                        <span className="block text-xs">MAY</span>
                        <span className="block text-lg font-bold">22</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Dental Cleaning</h4>
                        <p className="text-sm text-gray-500">Dr. Smith - 2:30 PM</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="bg-accent-100 text-accent-700 p-2 rounded-lg mr-3 text-center min-w-[3rem]">
                        <span className="block text-xs">JUN</span>
                        <span className="block text-lg font-bold">05</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Vaccination Due</h4>
                        <p className="text-sm text-gray-500">COVID Booster</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HealthTips;





