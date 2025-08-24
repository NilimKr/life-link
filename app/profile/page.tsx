import Link from "next/link"
import { Calendar, Droplet, LogOut, MessageSquare, Settings, User } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "components/ui/avatar"
import { Badge } from "components/ui/badge"
import { Button } from "components/ui/button"
import { NotificationButton } from "components/ui/notification-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "components/ui/card"

export default function ProfilePage() {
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
            <Link href="/settings" className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 hover:text-gray-900">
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
              <h1 style={{ fontFamily: "Verdana" }} className="text-2xl font-bold">Profile</h1>
              <p className="text-gray-500">View and edit your profile information</p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>This information will be displayed on your public profile.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/placeholder-user.jpg" alt="User" />
                    <AvatarFallback>NC</AvatarFallback>
                  </Avatar>
                  <Button>Change Photo</Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                    <p id="name" className="text-lg">Nilim Chetia</p>
                  </div>
                  <div>
                    <label htmlFor="blood-type" className="block text-sm font-medium text-gray-700">Blood Type</label>
                    <p id="blood-type" className="text-lg">O+</p>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <p id="email" className="text-lg">nilim@example.com</p>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                    <p id="phone" className="text-lg">+91 12345 67890</p>
                  </div>
                </div>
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