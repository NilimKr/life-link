import Link from "next/link"
import { ArrowRight, Droplet, Heart, Users } from "lucide-react"

import { Button } from "components/ui/button"
import { MobileNav } from "components/mobile-nav"

export default function Home() {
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
        <Link className="flex items-center justify-center" href="#">
          <Droplet className="h-6 w-6 text-red-600" />
          <span style={{fontFamily: 'Verdana'}} className="ml-2 text-xl font-bold">LifeLink</span>
        </Link>
        <nav className="ml-auto hidden md:flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#about">
            About
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#how">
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
      <main className="flex-1">
        <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-red-50 flex justify-center items-center">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-4">
                <h1 style={{fontFamily: 'Verdana'}} className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Connect Blood Donors with Recipients
                </h1>
                <p className="font-family: Tahoma text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Life Link helps match blood donors with recipients in need. Our platform makes it easy to find
                  compatible donors based on blood type, location, and availability.
                </p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Link href="/register?type=donor">
                    <Button size="lg" className="bg-red-600 hover:bg-red-700">
                      Become a Donor
                    </Button>
                  </Link>
                  <Link href="/register?type=recipient">
                    <Button size="lg" variant="outline">
                      Find a Donor
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="mx-auto lg:mx-0 relative">
                <div className="relative h-[350px] w-[350px] rounded-full bg-red-100 flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Droplet className="h-32 w-32 text-red-600" />
                  </div>
                  <div className="absolute top-0 right-0 h-24 w-24 bg-white rounded-full flex items-center justify-center shadow-lg animate-bubble-1">
                    <span className="text-2xl font-bold text-red-600">A+</span>
                  </div>
                  <div className="absolute bottom-0 left-0 h-24 w-24 bg-white rounded-full flex items-center justify-center shadow-lg animate-bubble-2">
                    <span className="text-2xl font-bold text-red-600">O-</span>
                  </div>
                  <div className="absolute top-0 left-[25%] h-20 w-20 bg-white rounded-full flex items-center justify-center shadow-lg animate-bubble-3">
                    <span className="text-xl font-bold text-red-600">B+</span>
                  </div>
                  <div className="absolute bottom-[25%] right-0 h-20 w-20 bg-white rounded-full flex items-center justify-center shadow-lg animate-bubble-4">
                    <span className="text-xl font-bold text-red-600">AB-</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="how" className="w-full py-12 md:py-24 lg:py-32 flex justify-center items-center">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 style={{fontFamily: 'Verdana'}} className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">How It Works</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform makes it easy to connect blood donors with recipients in need.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                  <Users className="h-8 w-8 text-red-600" />
                </div>
                <h3 style={{fontFamily: 'Verdana'}} className="text-xl font-bold">Register</h3>
                <p className="text-gray-500">
                  Create an account as a donor or recipient. Provide your blood type and location information.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                  <Droplet className="h-8 w-8 text-red-600" />
                </div>
                <h3 style={{fontFamily: 'Verdana'}} className="text-xl font-bold">Match</h3>
                <p className="text-gray-500">
                  Our system automatically matches donors with compatible recipients based on blood type and location.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                  <Heart className="h-8 w-8 text-red-600" />
                </div>
                <h3 style={{fontFamily: 'Verdana'}} className="text-xl font-bold">Connect</h3>
                <p className="text-gray-500">
                  Connect with your matches through our secure messaging system and arrange donation details.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 flex justify-center items-center">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 style={{fontFamily: 'Verdana'}} className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Blood Type Compatibility
                </h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Understanding blood type compatibility is crucial for successful transfusions.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-screen-2xl py-12">
              <div className="grid gap-4 md:grid-cols-4">
                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold mb-4">Universal Donor</h3>
                  <div className="flex items-center justify-center h-24 w-24 mx-auto bg-red-100 rounded-full mb-4">
                    <span className="text-2xl font-bold text-red-600">O-</span>
                  </div>
                  <p className="text-gray-500 text-center">
                    O- blood can be given to anyone, making it the universal donor type.
                  </p>
                </div>
                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold mb-4">Universal Recipient</h3>
                  <div className="flex items-center justify-center h-24 w-24 mx-auto bg-red-100 rounded-full mb-4">
                    <span className="text-2xl font-bold text-red-600">AB+</span>
                  </div>
                  <p className="text-gray-500 text-center">
                    AB+ can receive blood from any donor, making it the universal recipient type.
                  </p>
                </div>
                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold mb-4">Rarest Blood Type</h3>
                  <div className="flex items-center justify-center h-24 w-24 mx-auto bg-red-100 rounded-full mb-4">
                    <span className="text-2xl font-bold text-red-600">AB-</span>
                  </div>
                  <p className="text-gray-500 text-center">
                    AB- is found only in 1% of the population, also known as "Golden Blood".
                  </p>
                </div>
                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold mb-4">Most Common Type</h3>
                  <div className="flex items-center justify-center h-24 w-24 mx-auto bg-red-100 rounded-full mb-4">
                    <span className="text-2xl font-bold text-red-600">O+</span>
                  </div>
                  <p className="text-gray-500 text-center">
                    O+ is the most common blood type found in approximately 37% of the population.
                  </p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Link href="/compatibility">
                  <Button variant="outline" className="gap-1">
                    View Full Compatibility Chart
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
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
