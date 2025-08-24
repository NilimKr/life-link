import Link from "next/link"
import { Calendar, Droplet, LogOut, MessageSquare, Settings, User } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "components/ui/avatar"
import { Badge } from "components/ui/badge"
import { Button } from "components/ui/button"
import { NotificationButton } from "components/ui/notification-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "components/ui/card"
import { Input } from "components/ui/input"
import { Label } from "components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "components/ui/select"
import { Switch } from "components/ui/switch"

export default function SettingsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center" href="/">
          <Droplet className="h-6 w-6 text-red-600" />
          <span style={{ fontFamily: "Verdana" }} className="ml-2 text-xl font-bold">
            LifeLink
          </span>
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
            <Link href="/dashboard" className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900">
              <User className="h-5 w-5" />
              Profile
            </Link>
            <Link href="/matches" className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900">
              <Droplet className="h-5 w-5" />
              Matches
            </Link>
            <Link href="/messages" className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900">
              <MessageSquare className="h-5 w-5" />
              Messages
              <Badge className="ml-auto bg-red-600">3</Badge>
            </Link>
            <Link href="/appointments" className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900">
              <Calendar className="h-5 w-5" />
              Appointments
            </Link>
            <Link href="/settings" className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-gray-900">
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </nav>
          <div className="mt-auto">
            <Link href="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900">
              <LogOut className="h-5 w-5" />
              Log out
            </Link>
          </div>
        </aside>
        <main className="flex-1 p-4 md:p-6">
          <div className="flex flex-col gap-6">
            <div>
              <h1 style={{ fontFamily: "Verdana" }} className="text-2xl font-bold">Settings</h1>
              <p className="text-gray-500">Manage your account and preferences</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Profile</CardTitle>
                  <CardDescription>Update your basic information</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid gap-1">
                    <Label htmlFor="name">Full name</Label>
                    <Input id="name" placeholder="Your name" defaultValue="Nilim Chetia" />
                  </div>
                  <div className="grid gap-1">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" defaultValue="nilim@example.com" />
                  </div>
                  <div className="grid gap-1">
                    <Label htmlFor="blood">Blood type</Label>
                    <Select defaultValue="O+">
                      <SelectTrigger id="blood">
                        <SelectValue placeholder="Select blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b => (
                          <SelectItem key={b} value={b}>{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="bg-red-600 hover:bg-red-700 w-fit">Save changes</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Notifications</CardTitle>
                  <CardDescription>Control how you receive updates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Email notifications</p>
                      <p className="text-sm text-gray-500">Get emails about matches and appointments</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Push notifications</p>
                      <p className="text-sm text-gray-500">Real-time alerts for new messages</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="grid gap-1">
                    <Label>Language</Label>
                    <Select defaultValue="en">
                      <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">Hindi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Privacy</CardTitle>
                <CardDescription>Control what information is visible to others</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show profile to matches</p>
                    <p className="text-sm text-gray-500">Allow compatible recipients/donors to view your profile</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show donation history</p>
                    <p className="text-sm text-gray-500">Display your recent donations on your profile</p>
                  </div>
                  <Switch />
                </div>
                <Button variant="outline" className="w-fit">Reset to defaults</Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full border-t items-center px-4 md:px-6">
        <p className="text-xs text-gray-500">© 2025 Life Link. All rights reserved.</p>
      </footer>
    </div>
  )
}