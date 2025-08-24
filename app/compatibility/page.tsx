import Link from "next/link"
import { ArrowLeft, Droplet, Info } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { MobileNav } from "@/components/mobile-nav"

export default function CompatibilityPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <MobileNav
          links={[
            { href: "#", label: "About" },
            { href: "#", label: "How It Works" },
            { href: "#", label: "Contact" },
          ]}
        />
        <Link className="flex items-center justify-center" href="/">
          <Droplet className="h-6 w-6 text-red-600" />
          <span style={{fontFamily: 'Verdana'}} className="ml-2 text-xl font-bold">LifeLink</span>
        </Link>
        <nav className="ml-auto hidden md:flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#">
            About
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#">
            How It Works
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#">
            Contact
          </Link>
        </nav>
        <div className="ml-auto md:ml-4 flex items-center gap-2">
          <Link href="/login">
            <Button variant="outline" size="sm">
              Log In
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm" className="bg-red-600 hover:bg-red-700">
              Register
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2 mb-6">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 style={{fontFamily: 'Verdana'}} className="text-4xl font-bold">Blood Type Compatibility Chart</h1>
          </div>
          <Card className="mb-8">
            <CardHeader>
              <CardTitle style={{fontFamily: 'Verdana'}}>Understanding Blood Type Compatibility</CardTitle>
              <CardDescription>
                Blood type compatibility is crucial for safe transfusions. This chart shows which blood types can donate
                to and receive from other types.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[150px]">Blood Type</TableHead>
                      <TableHead>Can Donate To</TableHead>
                      <TableHead>Can Receive From</TableHead>
                      <TableHead className="text-right">Population %</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">A+</TableCell>
                      <TableCell>A+, AB+</TableCell>
                      <TableCell>A+, A-, O+, O-</TableCell>
                      <TableCell className="text-right">34%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">A-</TableCell>
                      <TableCell>A+, A-, AB+, AB-</TableCell>
                      <TableCell>A-, O-</TableCell>
                      <TableCell className="text-right">6%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">B+</TableCell>
                      <TableCell>B+, AB+</TableCell>
                      <TableCell>B+, B-, O+, O-</TableCell>
                      <TableCell className="text-right">10%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">B-</TableCell>
                      <TableCell>B+, B-, AB+, AB-</TableCell>
                      <TableCell>B-, O-</TableCell>
                      <TableCell className="text-right">2%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">AB+</TableCell>
                      <TableCell>AB+</TableCell>
                      <TableCell>All Blood Types</TableCell>
                      <TableCell className="text-right">3.4%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">AB-</TableCell>
                      <TableCell>AB+, AB-</TableCell>
                      <TableCell>A-, B-, AB-, O-</TableCell>
                      <TableCell className="text-right">0.6%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">O+</TableCell>
                      <TableCell>O+, A+, B+, AB+</TableCell>
                      <TableCell>O+, O-</TableCell>
                      <TableCell className="text-right">38%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">O-</TableCell>
                      <TableCell>All Blood Types</TableCell>
                      <TableCell>O-</TableCell>
                      <TableCell className="text-right">6%</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle style={{fontFamily: 'Verdana'}} className="flex items-center gap-2">
                  Universal Donor
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="h-4 w-4 text-gray-500" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>O- blood can be given to anyone, regardless of their blood type.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
                    <span className="text-2xl font-bold text-red-600">O-</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">
                      O- is considered the universal donor because it can be given to any recipient, regardless of their
                      blood type. This makes O- donors especially valuable in emergency situations when there's no time
                      to determine a patient's blood type.
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Only about 6% of the population has O- blood, making it relatively rare and in high demand.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle style={{fontFamily: 'Verdana'}} className="flex items-center gap-2">
                  Universal Recipient
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="h-4 w-4 text-gray-500" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>AB+ can receive blood from any donor type.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
                    <span className="text-2xl font-bold text-red-600">AB+</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">
                      AB+ is known as the universal recipient because people with this blood type can receive blood from
                      any donor type. This is because AB+ blood has both A and B antigens, as well as the Rh factor.
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      AB+ is the rarest blood type, found in only about 3.4% of the population.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full border-t items-center px-4 md:px-6">
        <p className="text-xs text-gray-500">© 2025 Life Link. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  )
}
