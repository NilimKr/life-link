import Link from "next/link"
import { Calendar, Droplet, Filter, LogOut, MessageSquare, Search, Settings, User } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "components/ui/avatar"
import { Badge } from "components/ui/badge"
import { Button } from "components/ui/button"
import { NotificationButton } from "components/ui/notification-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "components/ui/card"
import { Input } from "components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "components/ui/tabs"

export default function MatchesPage() {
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
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900"
            >
              <User className="h-5 w-5" />
              Profile
            </Link>
            <Link href="/matches" className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-gray-900">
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
              <h1 style={{fontFamily: 'Verdana'}} className="text-2xl font-bold">Blood Matches</h1>
              <p className="text-gray-500">Find compatible donors and recipients based on blood type</p>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input type="search" placeholder="Search by name, location, or blood type..." className="pl-8" />
              </div>
              <div className="flex gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by urgency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All urgency levels</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="10">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Distance (miles)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">Within 5 km</SelectItem>
                    <SelectItem value="10">Within 10 km</SelectItem>
                    <SelectItem value="25">Within 25 km</SelectItem>
                    <SelectItem value="50">Within 50 km</SelectItem>
                    <SelectItem value="any">Any distance</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Tabs defaultValue="recipients">
              <TabsList>
                <TabsTrigger value="recipients">Recipients</TabsTrigger>
                <TabsTrigger value="donors">Donors</TabsTrigger>
              </TabsList>
              <TabsContent value="recipients" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle style={{fontFamily: 'Verdana'}}>Recipients who need your blood type</CardTitle>
                    <CardDescription>Your blood type (O+) can help these recipients</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-center gap-4 rounded-lg border p-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src="/placeholder-user.jpg" alt="Sarah" />
                          <AvatarFallback>SH</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">Supritom Hazarika</h3>
                            <Badge variant="outline" className="border-red-400 text-red-600">Emergency</Badge>
                          </div>
                          <p className="text-sm text-gray-500">Blood Type: A+</p>
                          <p className="text-sm text-gray-500">Location: Memorial Hospital (2.5 km away)</p>
                          <p className="text-sm text-gray-500 mt-1">
                            Needs blood for emergency surgery scheduled tomorrow
                          </p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button size="sm" className="bg-red-600 hover:bg-red-700">
                            Contact
                          </Button>
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 rounded-lg border p-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src="/placeholder-user.jpg" alt="Robert" />
                          <AvatarFallback>MS</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">Mayukh Saikia</h3>
                            <Badge variant="outline" className="text-amber-700 border-amber-400">Urgent</Badge>
                          </div>
                          <p className="text-sm text-gray-500">Blood Type: AB+</p>
                          <p className="text-sm text-gray-500">Location: City General Hospital (5.1 km away)</p>
                          <p className="text-sm text-gray-500 mt-1">Needs blood for scheduled transfusion next week</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button size="sm" className="bg-red-600 hover:bg-red-700">
                            Contact
                          </Button>
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 rounded-lg border p-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src="/placeholder-user.jpg" alt="Emily" />
                          <AvatarFallback>RS</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">Riyan Sharma</h3>
                            <Badge variant="outline" className="text-green-700 border-green-500">Normal</Badge>
                          </div>
                          <p className="text-sm text-gray-500">Blood Type: O+</p>
                          <p className="text-sm text-gray-500">Location: Assam Medical College (8.3 km away)</p>
                          <p className="text-sm text-gray-500 mt-1">
                            Regular blood transfusion needed for chronic condition
                          </p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button size="sm" className="bg-red-600 hover:bg-red-700">
                            Contact
                          </Button>
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="donors" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle style={{fontFamily: 'Verdana'}}>Donors who can help you</CardTitle>
                    <CardDescription>These donors have compatible blood types for you</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-center gap-4 rounded-lg border p-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src="/placeholder-user.jpg" alt="Michael" />
                          <AvatarFallback>NB</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">Nishanka Borthakur</h3>
                            <Badge variant="outline" className="border-green-500 text-green-700">
                              Regular Donor
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">Blood Type: O-</p>
                          <p className="text-sm text-gray-500">Location: 3.2 km away</p>
                          <p className="text-sm text-gray-500 mt-1">Available for emergency donations</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button size="sm" className="bg-red-600 hover:bg-red-700">
                            Contact
                          </Button>
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 rounded-lg border p-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src="/placeholder-user.jpg" alt="Jessica" />
                          <AvatarFallback>SD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">Shyamal Das</h3>
                          </div>
                          <p className="text-sm text-gray-500">Blood Type: O+</p>
                          <p className="text-sm text-gray-500">Location: 6.7 km away</p>
                          <p className="text-sm text-gray-500 mt-1">Available on weekends only</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button size="sm" className="bg-red-600 hover:bg-red-700">
                            Contact
                          </Button>
                          <Button size="sm" variant="outline">
                            View Profile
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
