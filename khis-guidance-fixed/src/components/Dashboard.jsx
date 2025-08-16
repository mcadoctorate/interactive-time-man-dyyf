import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LogOut, BookOpen, User } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export function Dashboard() {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-blue-600">
                Kahuku MVP Way ✨
              </h1>
              <p className="text-gray-600">Red Raider Guidance Curriculum</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User className="h-4 w-4" />
                <span>Welcome, {user?.login_id}</span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSignOut}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                My Lessons
              </CardTitle>
              <CardDescription>
                Access your guidance curriculum lessons
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Continue your learning journey with personalized lessons.
              </p>
              <Button className="w-full">
                View Lessons
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-green-600" />
                My Progress
              </CardTitle>
              <CardDescription>
                Track your learning progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                See how you're doing and what's next.
              </p>
              <Button variant="outline" className="w-full">
                View Progress
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-purple-600" />
                Resources
              </CardTitle>
              <CardDescription>
                Additional learning materials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Access helpful resources and tools.
              </p>
              <Button variant="outline" className="w-full">
                Browse Resources
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Welcome to Your Learning Portal</CardTitle>
              <CardDescription>
                Your secure access to the Red Raider Guidance Curriculum
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                This portal provides you with access to personalized learning experiences, 
                progress tracking, and resources to support your academic and personal growth. 
                Navigate through your lessons, track your progress, and access additional 
                resources using the cards above.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

