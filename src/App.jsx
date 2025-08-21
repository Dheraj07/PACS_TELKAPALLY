"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card"
import { Badge } from "./components/ui/badge"
import { Separator } from "./components/ui/separator"
import {
  Building2,
  Wheat,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Calendar,
  IndianRupee,
  Truck,
  Factory,
  Droplets,
  Scale,
  ShoppingCart,
  Award,
  TreePine,
  Sun,
  Fuel,
  Snowflake,
} from "lucide-react"

function App() {
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "assets", "initiatives", "activities", "future", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-green-600 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                <Wheat className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">PACS Telkapally</h1>
                <p className="text-sm text-gray-600">Primary Agriculture Cooperative Credit Society Ltd.</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Established: 20.04.1987</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-green-700 text-white sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-start space-x-1 py-3">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About Us" },
              { id: "services", label: "Services" },
              { id: "assets", label: "Assets" },
              { id: "initiatives", label: "Government Initiatives" },
              { id: "activities", label: "Member Activities" },
              { id: "future", label: "Future Prospects" },
              { id: "contact", label: "Contact Us" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 text-sm font-medium rounded transition-colors ${
                  activeSection === item.id ? "bg-green-800 text-white" : "hover:bg-green-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="py-16 bg-gradient-to-r from-green-50 to-green-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Primary Agriculture Cooperative Credit Society Ltd., Telkapally
            </h2>
            <div className="w-full h-64 bg-gray-200 rounded-lg mb-8 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Building2 className="w-16 h-16 mx-auto mb-2" />
                <p>PACS Telkapally Building Banner Image</p>
              </div>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="flex items-center text-green-700">
                      <Calendar className="w-5 h-5 mr-2" />
                      Establishment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">
                      Established on 20.04.1987, reorganized in 2005 through the merger of PACS Rakonda & PACS
                      Chinnamuddunur.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="flex items-center text-green-700">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Success Story
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">
                      Moved to new building in 2012. Achieved profit of ₹4,63,073 by 31 March 2021 without Vaidhyanathan
                      Revival Package. Continuous profit & membership growth.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">About Us</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-700">Our History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Badge variant="outline" className="mt-1">
                          1987
                        </Badge>
                        <p className="text-gray-700">Established as Primary Agriculture Cooperative Credit Society</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Badge variant="outline" className="mt-1">
                          2005
                        </Badge>
                        <p className="text-gray-700">
                          Reorganized through merger of PACS Rakonda & PACS Chinnamuddunur
                        </p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Badge variant="outline" className="mt-1">
                          2012
                        </Badge>
                        <p className="text-gray-700">Moved to new modern building facility</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Badge variant="outline" className="mt-1">
                          2021
                        </Badge>
                        <p className="text-gray-700">Achieved significant profit milestone of ₹4,63,073</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-200 h-32 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <Building2 className="w-8 h-8 mx-auto mb-1" />
                      <p className="text-xs">Old Building</p>
                    </div>
                  </div>
                  <div className="bg-gray-200 h-32 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <Building2 className="w-8 h-8 mx-auto mb-1" />
                      <p className="text-xs">New Building</p>
                    </div>
                  </div>
                </div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-700 flex items-center">
                      <IndianRupee className="w-5 h-5 mr-2" />
                      Financial Growth
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">
                      Our society has demonstrated consistent financial growth and stability, achieving profitability
                      without external revival packages. This success reflects our commitment to sustainable
                      agricultural development and member welfare.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Services</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-700 flex items-center">
                    <IndianRupee className="w-5 h-5 mr-2" />
                    Credit Services
                  </CardTitle>
                  <CardDescription>Financial support for agricultural development</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Agricultural loans for crop cultivation</li>
                    <li>• Equipment financing for farm machinery</li>
                    <li>• Seasonal credit facilities</li>
                    <li>• Emergency financial assistance</li>
                    <li>• Livestock development loans</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-700 flex items-center">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Non-Credit Services
                  </CardTitle>
                  <CardDescription>Essential agricultural supplies and services</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Wheat className="w-4 h-4 text-green-600" />
                      <span>Fertilizer sales</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Wheat className="w-4 h-4 text-green-600" />
                      <span>Seed sales</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Wheat className="w-4 h-4 text-green-600" />
                      <span>Pesticide sales</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Truck className="w-4 h-4 text-green-600" />
                      <span>Tarpaulin covers</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Droplets className="w-4 h-4 text-green-600" />
                      <span>R.O. water plant</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Scale className="w-4 h-4 text-green-600" />
                      <span>Dharma Khanta</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Wheat className="w-4 h-4 text-green-600" />
                      <span>Paddy procurement</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Assets Section */}
      <section id="assets" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Assets</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Telkapally Godown", capacity: "1000 MT", icon: Factory },
                { name: "Chinnamuddunur Godown", capacity: "2000 MT", icon: Factory },
                { name: "Peddur Godown", capacity: "2000 MT", icon: Factory },
                { name: "Rakonda Godown", capacity: "1000 MT (Under Construction)", icon: Factory },
                { name: "Shopping Complexes", capacity: "Multiple Locations", icon: Building2 },
                { name: "Office Buildings", capacity: "Administrative Centers", icon: Building2 },
                { name: "R.O. Plant", capacity: "Chinnamuddunur", icon: Droplets },
                { name: "Dharmakanta", capacity: "Peddur", icon: Scale },
                { name: "Land at Lakhnaram", capacity: "Development Property", icon: MapPin },
              ].map((asset, index) => (
                <Card key={index} className="border-green-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <asset.icon className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{asset.name}</h3>
                        <p className="text-sm text-gray-600">{asset.capacity}</p>
                      </div>
                    </div>
                    <div className="w-full h-24 bg-gray-200 rounded flex items-center justify-center">
                      <span className="text-xs text-gray-500">Asset Image</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Government Initiatives Section */}
      <section id="initiatives" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Government Initiatives</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-700">CSC Services</CardTitle>
                  <CardDescription>Common Service Center offerings</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-700">
                    <li>• CIBIL verification services</li>
                    <li>• Electricity bill payment</li>
                    <li>• Insurance services</li>
                    <li>• Government document services</li>
                    <li>• Digital literacy programs</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-700">Memberships & Recognition</CardTitle>
                  <CardDescription>Affiliated organizations and achievements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">BBSSL</Badge>
                      <span className="text-sm text-gray-700">Member</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">NCDC</Badge>
                      <span className="text-sm text-gray-700">Member</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">NOCL</Badge>
                      <span className="text-sm text-gray-700">Member</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">NCEL</Badge>
                      <span className="text-sm text-gray-700">Member</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-600">FPO</Badge>
                      <span className="text-sm text-gray-700">Selected as Farmer Producer Organization</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Member Activities Section */}
      <section id="activities" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Member Activities</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-700 flex items-center">
                    <IndianRupee className="w-5 h-5 mr-2" />
                    PAIS Scheme
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-3">
                    ₹10 lakh distributed to 5 members under the PAIS scheme for agricultural development.
                  </p>
                  <div className="w-full h-24 bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-xs text-gray-500">Beneficiaries Photo</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-700 flex items-center">
                    <TreePine className="w-5 h-5 mr-2" />
                    Plantation Drives
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-3">
                    Regular plantation drives to promote environmental conservation and sustainable agriculture.
                  </p>
                  <div className="w-full h-24 bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-xs text-gray-500">Plantation Activity Photo</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-700 flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    Recognition
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-3">
                    Staff appreciation from District Collector for outstanding service and community development.
                  </p>
                  <div className="w-full h-24 bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-xs text-gray-500">Award Ceremony Photo</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Future Prospects Section */}
      <section id="future" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Future Prospects</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "Input Sales Centers",
                  description: "New agricultural input distribution centers",
                  icon: ShoppingCart,
                },
                { name: "Micro Irrigation", description: "Water-efficient irrigation systems", icon: Droplets },
                { name: "Seed Processing", description: "Modern seed processing facility", icon: Wheat },
                { name: "Milk Chilling Center", description: "Dairy processing and storage", icon: Factory },
                { name: "Agri Machinery Center", description: "Farm equipment rental and service", icon: Truck },
                { name: "Cold Storage", description: "Post-harvest storage facility", icon: Snowflake },
                { name: "Petrol Bunk", description: "Fuel station for community", icon: Fuel },
                { name: "Solar Farm", description: "Renewable energy generation", icon: Sun },
              ].map((prospect, index) => (
                <Card key={index} className="border-blue-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <prospect.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{prospect.name}</h3>
                        <p className="text-sm text-gray-600">{prospect.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Contact Us</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-700">Office Address</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium">Main Office</p>
                        <p className="text-gray-700">Primary Agriculture Cooperative Credit Society Ltd.</p>
                        <p className="text-gray-700">Telkapally, Telangana</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">Phone Numbers</p>
                        <p className="text-gray-700">+91 XXXX-XXXXXX</p>
                        <p className="text-gray-700">+91 XXXX-XXXXXX</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-gray-700">info@pacstelkapally.org</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div>
                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-700">Location Map</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <MapPin className="w-12 h-12 mx-auto mb-2" />
                        <p>Google Maps Embed</p>
                        <p className="text-sm">PACS Telkapally Location</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <Wheat className="w-6 h-6 text-green-800" />
                </div>
                <div>
                  <h3 className="font-bold">PACS Telkapally</h3>
                  <p className="text-sm text-green-200">Serving Agriculture Since 1987</p>
                </div>
              </div>
              <p className="text-green-200 text-sm">
                Primary Agriculture Cooperative Credit Society Ltd., committed to agricultural development and farmer
                welfare.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-green-200">
                <li>
                  <button onClick={() => scrollToSection("about")} className="hover:text-white">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("services")} className="hover:text-white">
                    Services
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("assets")} className="hover:text-white">
                    Assets
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("contact")} className="hover:text-white">
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Government Links</h4>
              <ul className="space-y-2 text-sm text-green-200">
                <li>Ministry of Agriculture</li>
                <li>NCDC</li>
                <li>Telangana State Government</li>
                <li>Common Service Centers</li>
              </ul>
            </div>
          </div>
          <Separator className="my-8 bg-green-700" />
          <div className="text-center text-sm text-green-200">
            <p>&copy; 2024 Primary Agriculture Cooperative Credit Society Ltd., Telkapally. All rights reserved.</p>
            <p className="mt-2">Website developed for government transparency and public information.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
