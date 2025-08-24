import Link from "next/link"
import { Calendar, Droplet, LogOut, MessageSquare, Settings, User, Send, Search } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "components/ui/avatar"
import { Badge } from "components/ui/badge"
import { Button } from "components/ui/button"
import { NotificationButton } from "components/ui/notification-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "components/ui/card"
import { Input } from "components/ui/input"
import { Textarea } from "components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "components/ui/tabs"

export default function MessagesPage() {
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
            <Link href="/messages" className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-gray-900">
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
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
            {/* Conversations list */}
            <Card className="lg:col-span-1 h-[calc(100vh-10rem)] flex flex-col">
              <CardHeader className="pb-2">
                <CardTitle style={{ fontFamily: "Verdana" }}>Messages</CardTitle>
                <CardDescription>Connect with donors and recipients</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-3 overflow-hidden">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                  <Input placeholder="Search conversations..." className="pl-8" />
                </div>
                <div className="space-y-2 overflow-auto pr-2">
                  {[
                    { name: "Supritom Hazarika", last: "Thanks for helping!", unread: 2, initials: "SH" },
                    { name: "Nishanka Borthakur", last: "See you at 10 AM.", unread: 0, initials: "NB" },
                    { name: "Mayukh Saikia", last: "Appointment confirmed.", unread: 1, initials: "MS" },
                  ].map((c, i) => (
                    <button key={i} className="w-full flex items-center gap-3 rounded-lg border p-3 text-left hover:bg-gray-50">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src="/placeholder-user.jpg" alt={c.name} />
                        <AvatarFallback>{c.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium truncate">{c.name}</p>
                          {c.unread > 0 && <Badge className="ml-auto bg-red-600">{c.unread}</Badge>}
                        </div>
                        <p className="text-sm text-gray-500 truncate">{c.last}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Chat panel */}
            <Card className="lg:col-span-2 h-[calc(100vh-10rem)] flex flex-col">
              <CardHeader className="pb-2">
                <CardTitle style={{ fontFamily: "Verdana" }}>Supritom Hazarika</CardTitle>
                <CardDescription>O+ · 2.5 km away</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-auto space-y-4">
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt="Supritom" />
                    <AvatarFallback>SH</AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg border p-3 max-w-[80%]">
                    <p className="text-sm">Hey, I saw your profile. Are you available to donate this week?</p>
                    <p className="mt-1 text-xs text-gray-500">10:12 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 justify-end">
                  <div className="rounded-lg border bg-red-50 p-3 max-w-[80%]">
                    <p className="text-sm">Yes, I can come on Thursday morning.</p>
                    <p className="mt-1 text-xs text-gray-500 text-right">10:15 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt="Supritom" />
                    <AvatarFallback>SH</AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg border p-3 max-w-[80%]">
                    <p className="text-sm">Great! I'll share the details shortly.</p>
                    <p className="mt-1 text-xs text-gray-500">10:16 AM</p>
                  </div>
                </div>
              </CardContent>
              <div className="p-4 border-t flex items-center gap-2">
                <Textarea placeholder="Type your message..." className="min-h-[44px]" />
                <Button className="bg-red-600 hover:bg-red-700">
                  <Send className="h-4 w-4 mr-1" />
                  Send
                </Button>
              </div>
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