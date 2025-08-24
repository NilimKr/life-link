import Link from "next/link"
import { Calendar, Droplet, LogOut, MessageSquare, Settings, User } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "components/ui/avatar"
import { Badge } from "components/ui/badge"
import { Button } from "components/ui/button"
import { NotificationButton } from "components/ui/notification-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "components/ui/tabs"

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center" href="/">
          <Droplet className="h-6 w-6 text-red-600" />
          <span style={{fontFamily: 'Verdana'}} className="ml-2 text-xl font-bold">LifeLink</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/dashboard">
            Dashboard
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/matches">
            Matches
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/messages">
            Messages
          </Link>
        </nav>
        <div className="ml-4 flex items-center gap-2">
          <NotificationButton unreadMessages={3} upcomingAppointments={2} />
          <Link href="/profile">
            <Avatar>
              <AvatarImage src="/placeholder-user.jpg" alt="User" />
              <AvatarFallback>NC</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </header>
      <div className="flex flex-1">
        <aside className="hidden md:flex w-64 flex-col border-r p-4">
          <nav className="grid gap-2">
            <Link href="/dashboard" className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-gray-900">
              <User className="h-5 w-5" />
              Profile
            </Link>
            <Link
              href="/matches"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900"
            >
              <Droplet className="h-5 w-5" />
              Matches
            </Link>
            <Link
              href="/messages"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900"
            >
              <MessageSquare className="h-5 w-5" />
              Messages
              <Badge className="ml-auto bg-red-600">3</Badge>
            </Link>
            <Link
              href="/appointments"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900"
            >
              <Calendar className="h-5 w-5" />
              Appointments
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </nav>
          <div className="mt-auto">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900"
            >
              <LogOut className="h-5 w-5" />
              Log out
            </Link>
          </div>
        </aside>
        <main className="flex-1 p-4 md:p-6">
          <div className="flex flex-col gap-6">
            <div>
              <h1 style={{fontFamily: 'Verdana'}} className="text-2xl font-bold">Welcome back, Nilim</h1>
              <p className="text-gray-500">Here's an overview of your blood donation activity</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Blood Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                      <span className="text-2xl font-bold text-red-600">O+</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">You can donate to:</p>
                      <div className="flex gap-1 mt-1">
                        <Badge variant="outline">O+</Badge>
                        <Badge variant="outline">A+</Badge>
                        <Badge variant="outline">B+</Badge>
                        <Badge variant="outline">AB+</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Donation History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">5</div>
                  <p className="text-sm text-gray-500">Total donations made</p>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">Last donation: 45 days ago</p>
                    <p className="text-sm text-gray-500">Next eligible date: 15 days</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">15</div>
                  <p className="text-sm text-gray-500">Lives potentially saved</p>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">Each donation can save up to 3 lives</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <Tabs defaultValue="matches">
              <TabsList>
                <TabsTrigger value="matches">Recent Matches</TabsTrigger>
                <TabsTrigger value="appointments">Upcoming Appointments</TabsTrigger>
              </TabsList>
              <TabsContent value="matches" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle style={{fontFamily: 'Verdana'}}>Your Matches</CardTitle>
                    <CardDescription>Recipients who need your blood type</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-center gap-4 rounded-lg border p-4">
                        <Avatar>
                          <AvatarImage src="/placeholder-user.jpg" alt="Sarah" />
                          <AvatarFallback>SH</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">Supritom Hazarika</h3>
                            <Badge className="bg-amber-500">Urgent</Badge>
                          </div>
                          <p className="text-sm text-gray-500">Blood Type: A+</p>
                          <p className="text-sm text-gray-500">Location: DU Health Centre (2.5 km away)</p>
                        </div>
                        <Button size="sm" className="bg-red-600 hover:bg-red-700">
                          Contact
                        </Button>
                      </div>
                      <div className="flex items-center gap-4 rounded-lg border p-4">
                        <Avatar>
                          <AvatarImage src="/placeholder-user.jpg" alt="Robert" />
                          <AvatarFallback>NB</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">Nishanka Borthakur</h3>
                            <Badge>Normal</Badge>
                          </div>
                          <p className="text-sm text-gray-500">Blood Type: AB+</p>
                          <p className="text-sm text-gray-500">Location: Assam Medical College (5.1 km away)</p>
                        </div>
                        <Button size="sm" className="bg-red-600 hover:bg-red-700">
                          Contact
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="appointments" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Upcoming Appointments</CardTitle>
                    <CardDescription>Your scheduled donation appointments</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-center gap-4 rounded-lg border p-4">
                        <div className="flex h-14 w-14 flex-col items-center justify-center rounded-lg bg-red-100">
                          <span className="text-lg font-bold text-red-600">16</span>
                          <span className="text-xs text-red-600">May</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">Blood Donation</h3>
                          <p className="text-sm text-gray-500">Assam Medical College</p>
                          <p className="text-sm text-gray-500">10:30 AM - 11:30 AM</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            Reschedule
                          </Button>
                          <Button variant="destructive" size="sm">
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full border-t items-center px-4 md:px-6">
        <p className="text-xs text-gray-500">© 2025 Life Link. All rights reserved.</p>
      </footer>
    </div>
  )
}
