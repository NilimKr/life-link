import Link from "next/link"
import { Calendar, Droplet, LogOut, MessageSquare, Settings, User, Plus } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "components/ui/avatar"
import { Badge } from "components/ui/badge"
import { Button } from "components/ui/button"
import { NotificationButton } from "components/ui/notification-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "components/ui/card"
import { Input } from "components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "components/ui/tabs"

export default function AppointmentsPage() {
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
            <Link href="/appointments" className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-gray-900">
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
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 style={{ fontFamily: "Verdana" }} className="text-2xl font-bold">Appointments</h1>
              <p className="text-gray-500">Manage and schedule your donation appointments</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-red-600 hover:bg-red-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule appointment
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>New Appointment</DialogTitle>
                  <DialogDescription>Fill in the details to schedule a donation appointment.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                  <div className="grid gap-1">
                    <label className="text-sm font-medium">Date</label>
                    <Input type="date" />
                  </div>
                  <div className="grid gap-1">
                    <label className="text-sm font-medium">Time</label>
                    <Select defaultValue="10:00">
                      <SelectTrigger>
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {[
                          "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
                          "14:00", "14:30", "15:00"
                        ].map(t => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-1">
                    <label className="text-sm font-medium">Location</label>
                    <Input placeholder="e.g., Assam Medical College" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button className="bg-red-600 hover:bg-red-700">Save</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Tabs defaultValue="upcoming">
            <TabsList>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="past">Past</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming" className="mt-4">
              <div className="grid gap-4">
                <Card>
                  <CardContent className="p-4 flex items-center gap-4">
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
                      <Button variant="outline" size="sm">Reschedule</Button>
                      <Button variant="destructive" size="sm">Cancel</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="past" className="mt-4">
              <div className="grid gap-4">
                <Card>
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="flex h-14 w-14 flex-col items-center justify-center rounded-lg bg-gray-100">
                      <span className="text-lg font-bold text-gray-700">02</span>
                      <span className="text-xs text-gray-600">Feb</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">Blood Donation</h3>
                      <p className="text-sm text-gray-500">DU Health Centre</p>
                      <p className="text-sm text-gray-500">Completed</p>
                    </div>
                    <Button variant="outline" size="sm">View details</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full border-t items-center px-4 md:px-6">
        <p className="text-xs text-gray-500">© 2025 Life Link. All rights reserved.</p>
      </footer>
    </div>
  )
}