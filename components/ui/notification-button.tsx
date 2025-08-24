"use client"

import * as React from "react"
import { Bell } from "lucide-react"
import { Button } from "./button"
import { Badge } from "./badge"
import { cn } from "@/lib/utils"

interface NotificationButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  unreadMessages?: number
  upcomingAppointments?: number
  className?: string
}

export function NotificationButton({
  unreadMessages = 0,
  upcomingAppointments = 0,
  className,
  ...props
}: NotificationButtonProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const buttonRef = React.useRef<HTMLButtonElement>(null)

  const totalNotifications = unreadMessages + upcomingAppointments

  // Close popup when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className="relative">
      <Button
        ref={buttonRef}
        variant="ghost"
        size="icon"
        className={cn("relative", className)}
        onClick={() => setIsOpen(!isOpen)}
        {...props}
      >
        <Bell className="h-5 w-5" />
        {totalNotifications > 0 && (
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-600"></span>
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
          <div className="py-1" role="menu" aria-orientation="vertical">
            <div className="px-4 py-2 border-b">
              <p className="text-sm font-medium">Notifications</p>
            </div>

            {unreadMessages > 0 && (
              <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center justify-between">
                  <p className="text-sm">Unread Messages</p>
                  <Badge className="bg-red-600">{unreadMessages}</Badge>
                </div>
              </div>
            )}

            {upcomingAppointments > 0 && (
              <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center justify-between">
                  <p className="text-sm">Upcoming Appointments</p>
                  <Badge className="bg-blue-600">{upcomingAppointments}</Badge>
                </div>
              </div>
            )}

            {totalNotifications === 0 && (
              <div className="px-4 py-2">
                <p className="text-sm text-gray-500">No new notifications</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}