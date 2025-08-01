"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Star,
  Download,
  Play,
  Shield,
  Award,
  Lock,
  CreditCard,
  Building2,
  TrendingUp,
  Smartphone,
  Store,
  Users,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Menu,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react"

export default function SyariahPayLanding() {
  // State management
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null)
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [showDownloadModal, setShowDownloadModal] = useState(false)
  const [activeStep, setActiveStep] = useState(1)

  // Refs for smooth scrolling
  const featuresRef = useRef<HTMLElement>(null)
  const howItWorksRef = useRef<HTMLElement>(null)
  const testimonialsRef = useRef<HTMLElement>(null)
  const contactRef = useRef<HTMLElement>(null)

  // Smooth scroll function
  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  // Email validation
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Handle email submission
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail(email)) {
      setSubmitStatus("error")
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setSubmitStatus("success")
      setEmail("")
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }

    // Reset status after 3 seconds
    setTimeout(() => setSubmitStatus("idle"), 3000)
  }

  // Feature data
  const features = [
    {
      id: "payment",
      icon: CreditCard,
      title: "Pembayaran Digital Syariah",
      description: "Bayar tagihan, top up, dan transfer dengan sistem yang 100% bebas riba dan sesuai syariah Islam",
      color: "green",
      details: {
        benefits: ["Transfer antar bank syariah gratis", "Bayar tagihan tanpa biaya admin", "Top up e-wallet halal"],
        howItWorks: "Sistem pembayaran menggunakan akad wakalah yang sesuai syariah",
        compliance: "Diawasi langsung oleh Dewan Pengawas Syariah",
      },
    },
    {
      id: "banking",
      icon: Building2,
      title: "Multi-Banking Syariah",
      description: "Kelola semua rekening bank syariah Anda dalam satu aplikasi dengan keamanan tingkat bank",
      color: "blue",
      details: {
        benefits: ["Integrasi 15+ bank syariah", "Saldo real-time", "Mutasi otomatis"],
        howItWorks: "Koneksi aman dengan API resmi bank syariah",
        compliance: "Enkripsi end-to-end untuk keamanan data",
      },
    },
    {
      id: "investment",
      icon: TrendingUp,
      title: "Investasi Halal Marketplace",
      description: "Investasi sukuk, saham syariah, dan reksadana halal dengan return optimal dan risiko terukur",
      color: "purple",
      details: {
        benefits: ["Sukuk negara dan korporasi", "Saham syariah terverifikasi", "Reksadana syariah terbaik"],
        howItWorks: "Screening otomatis berdasarkan kriteria DSN-MUI",
        compliance: "Semua produk telah mendapat fatwa halal",
      },
    },
    {
      id: "micro",
      icon: Smartphone,
      title: "Pembayaran Mikro Syariah",
      description: "Solusi pembayaran untuk UMKM dan transaksi kecil dengan biaya rendah dan proses cepat",
      color: "teal",
      details: {
        benefits: ["Biaya transaksi 0.5%", "Settlement dalam 1 hari", "Dashboard analytics"],
        howItWorks: "QR Code dan payment link untuk kemudahan transaksi",
        compliance: "Akad mudharabah untuk bagi hasil yang adil",
      },
    },
    {
      id: "merchant",
      icon: Store,
      title: "Merchant Halal Network",
      description: "Jaringan merchant halal terlengkap dengan verifikasi ketat dan jaminan produk halal",
      color: "orange",
      details: {
        benefits: ["5000+ merchant terverifikasi", "Cashback hingga 10%", "Program loyalitas"],
        howItWorks: "Verifikasi sertifikat halal dan audit berkala",
        compliance: "Kerjasama dengan MUI untuk sertifikasi halal",
      },
    },
    {
      id: "dps",
      icon: Users,
      title: "Dewan Pengawas Syariah Digital",
      description: "Pengawasan real-time oleh dewan syariah untuk memastikan setiap transaksi halal",
      color: "red",
      details: {
        benefits: ["Monitoring 24/7", "Fatwa real-time", "Audit compliance"],
        howItWorks: "AI-powered screening dengan validasi ulama",
        compliance: "Dewan Pengawas Syariah bersertifikat DSN-MUI",
      },
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900">SyariahPay</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection(featuresRef)}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Fitur
              </button>
              <button
                onClick={() => scrollToSection(howItWorksRef)}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Cara Kerja
              </button>
              <button
                onClick={() => scrollToSection(testimonialsRef)}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Testimoni
              </button>
              <button
                onClick={() => scrollToSection(contactRef)}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Kontak
              </button>
            </nav>

            <div className="flex items-center space-x-4">
              <Button
                className="bg-green-500 hover:bg-green-600 text-white hidden md:block"
                onClick={() => setShowDownloadModal(true)}
              >
                Mulai Sekarang
              </Button>

              {/* Mobile menu button */}
              <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t py-4">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection(featuresRef)}
                  className="text-left text-gray-700 hover:text-blue-600 px-4 py-2"
                >
                  Fitur
                </button>
                <button
                  onClick={() => scrollToSection(howItWorksRef)}
                  className="text-left text-gray-700 hover:text-blue-600 px-4 py-2"
                >
                  Cara Kerja
                </button>
                <button
                  onClick={() => scrollToSection(testimonialsRef)}
                  className="text-left text-gray-700 hover:text-blue-600 px-4 py-2"
                >
                  Testimoni
                </button>
                <button
                  onClick={() => scrollToSection(contactRef)}
                  className="text-left text-gray-700 hover:text-blue-600 px-4 py-2"
                >
                  Kontak
                </button>
                <Button
                  className="bg-green-500 hover:bg-green-600 text-white mx-4"
                  onClick={() => setShowDownloadModal(true)}
                >
                  Mulai Sekarang
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white py-20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Star className="h-8 w-8 text-yellow-400 fill-current mr-2 animate-pulse" />
            <h1 className="text-4xl md:text-5xl font-bold">Fintech Halal #1 di Indonesia</h1>
          </div>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Solusi keuangan super app terlengkap yang 100% syariah compliant. Bayar, Transfer, dan Investasi Semuanya
            Halal 🚀
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold transition-all hover:scale-105"
              onClick={() => setShowDownloadModal(true)}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Gratis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent transition-all hover:scale-105"
              onClick={() => setShowVideoModal(true)}
            >
              <Play className="mr-2 h-5 w-5" />
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            Dipercaya oleh 100,000+ Muslim Indonesia
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Dewan DPS</h3>
              <p className="text-gray-600 text-sm">Licensed & Regulated</p>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fatwa DSN-MUI</h3>
              <p className="text-gray-600 text-sm">100% Syariah Compliant</p>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
                <Lock className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Bank Grade Security</h3>
              <p className="text-gray-600 text-sm">256-bit Encryption</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-2">
                <Star className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Fitur Super App Keuangan Syariah</h2>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Semua kebutuhan keuangan halal Anda dalam satu aplikasi yang mudah dan aman
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <Card
                  key={feature.id}
                  className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer"
                  onClick={() => setSelectedFeature(feature.id)}
                >
                  <CardContent className="p-8 text-center">
                    <div
                      className={`w-16 h-16 bg-${feature.color}-100 rounded-full flex items-center justify-center mx-auto mb-6`}
                    >
                      <IconComponent className={`h-8 w-8 text-${feature.color}-600`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 mb-6 text-sm leading-relaxed">{feature.description}</p>
                    <Button className="bg-green-500 hover:bg-green-600 text-white group">
                      Pelajari
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section ref={howItWorksRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">📱 Cara Kerja SyariahPay</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Mulai perjalanan keuangan halal Anda dalam 3 langkah mudah
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: "📱 Download & Daftar",
                description: "Download aplikasi SyariahPay dan daftar dengan KTP untuk verifikasi identitas",
              },
              {
                step: 2,
                title: "🏦 Connect Bank Syariah",
                description: "Hubungkan rekening bank syariah Anda untuk mulai bertransaksi dengan aman",
              },
              {
                step: 3,
                title: "✅ Mulai Transaksi Halal",
                description: "Nikmati semua fitur keuangan syariah dengan jaminan 100% halal",
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className={`text-center cursor-pointer transition-all ${
                  activeStep === item.step ? "scale-105" : "hover:scale-105"
                }`}
                onClick={() => setActiveStep(item.step)}
              >
                <div
                  className={`w-16 h-16 ${
                    activeStep === item.step ? "bg-blue-500" : "bg-gray-400"
                  } text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold transition-colors`}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
                {activeStep === item.step && (
                  <div className="mt-4">
                    <Progress value={100} className="w-full" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">⭐ Dipercaya Jutaan Muslim Indonesia</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "100K+", label: "Pengguna Aktif" },
              { value: "Rp\n500M+", label: "Transaksi Bulanan" },
              { value: "5000+", label: "Merchant Halal" },
              { value: "100%", label: "Syariah Compliant" },
            ].map((stat, index) => (
              <div key={index} className="group hover:scale-110 transition-transform">
                <div className="text-4xl font-bold text-yellow-400 mb-2 group-hover:text-yellow-300 transition-colors">
                  {stat.value}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={testimonialsRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">💬 Kata Mereka tentang SyariahPay</h2>
            <p className="text-gray-600">Testimoni nyata dari pengguna SyariahPay di seluruh Indonesia</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Ahmad Fauzi",
                role: "Pengusaha, Jakarta",
                avatar: "AF",
                testimonial:
                  "Alhamdulillah akhirnya ada fintech yang benar-benar syariah. Saya bisa investasi dan bayar-bayar tanpa khawatir riba. Customer service juga ramah dan responsif.",
              },
              {
                name: "Siti Khadijah",
                role: "Ibu Rumah Tangga, Bandung",
                avatar: "SK",
                testimonial:
                  "Sebagai ibu rumah tangga yang ingin mengelola keuangan keluarga secara syariah, SyariahPay sangat membantu. Fitur multi-banking nya praktis banget!",
              },
              {
                name: "Muhammad Hasan",
                role: "Freelancer, Surabaya",
                avatar: "MH",
                testimonial:
                  "Untuk para freelancer seperti saya yang ingin terhindar dari riba, SyariahPay adalah solusinya. Pembayaran dari klien jadi lebih mudah dan halal.",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4 italic">"{testimonial.testimonial}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white font-semibold">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">🚀 Bergabunglah dengan Revolusi Fintech Halal!</h2>
          <p className="text-xl mb-8 opacity-90">
            Jadilah bagian dari 100,000+ Muslim yang sudah mempercayakan keuangan halal ke SyariahPay
          </p>

          <form onSubmit={handleEmailSubmit} className="max-w-md mx-auto mb-6">
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Masukkan email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white text-gray-900"
                required
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold whitespace-nowrap"
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Mulai Gratis Sekarang"}
              </Button>
            </div>
          </form>

          {/* Status Messages */}
          {submitStatus === "success" && (
            <Alert className="max-w-md mx-auto mb-4 bg-green-100 border-green-300">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Terima kasih! Kami akan mengirimkan informasi ke email Anda.
              </AlertDescription>
            </Alert>
          )}

          {submitStatus === "error" && (
            <Alert className="max-w-md mx-auto mb-4 bg-red-100 border-red-300">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">Mohon masukkan email yang valid.</AlertDescription>
            </Alert>
          )}

          <p className="text-sm opacity-75">Gratis selamanya • Tanpa biaya tersembunyi • 100% Syariah</p>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">📞 Hubungi Kami</h2>
            <p className="text-gray-600">Tim customer service kami siap membantu Anda 24/7</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <Phone className="h-8 w-8 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Telepon</h3>
              <p className="text-gray-600">+62 21 1500-999</p>
              <p className="text-sm text-gray-500">24 jam setiap hari</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <Mail className="h-8 w-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-600">support@syariahpay.id</p>
              <p className="text-sm text-gray-500">Respon dalam 1 jam</p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <MapPin className="h-8 w-8 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Kantor</h3>
              <p className="text-gray-600">Jakarta Pusat</p>
              <p className="text-sm text-gray-500">Senin - Jumat, 9:00 - 18:00</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="text-xl font-bold">SyariahPay</span>
              </div>
              <p className="text-gray-400 mb-4">
                Super app keuangan syariah pertama yang memberikan solusi keuangan halal untuk seluruh umat Muslim
                Indonesia.
              </p>
              <div className="flex space-x-4">
                {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, index) => (
                  <Icon
                    key={index}
                    className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors"
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Perusahaan</h3>
              <ul className="space-y-2 text-gray-400">
                {["Tentang Kami", "Karir", "Blog", "Press Kit", "Hubungi Kami"].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Produk</h3>
              <ul className="space-y-2 text-gray-400">
                {["Pembayaran Digital", "Multi-Banking", "Investasi Halal", "Merchant Network", "API Developer"].map(
                  (item, index) => (
                    <li key={index}>
                      <a href="#" className="hover:text-white transition-colors">
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Dukungan</h3>
              <ul className="space-y-2 text-gray-400">
                {["Pusat Bantuan", "FAQ", "Kebijakan Privasi", "Syarat & Ketentuan", "Keamanan"].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SyariahPay. All rights reserved. | Developed by Agil Seno Adjie</p>
          </div>
        </div>
      </footer>

      {/* Feature Detail Modal */}
      <Dialog open={selectedFeature !== null} onOpenChange={() => setSelectedFeature(null)}>
        <DialogContent className="max-w-2xl">
          {selectedFeature && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{features.find((f) => f.id === selectedFeature)?.title}</DialogTitle>
                <DialogDescription>{features.find((f) => f.id === selectedFeature)?.description}</DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="benefits" className="mt-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="benefits">Keuntungan</TabsTrigger>
                  <TabsTrigger value="how">Cara Kerja</TabsTrigger>
                  <TabsTrigger value="compliance">Compliance</TabsTrigger>
                </TabsList>

                <TabsContent value="benefits" className="mt-4">
                  <ul className="space-y-2">
                    {features
                      .find((f) => f.id === selectedFeature)
                      ?.details.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                  </ul>
                </TabsContent>

                <TabsContent value="how" className="mt-4">
                  <p>{features.find((f) => f.id === selectedFeature)?.details.howItWorks}</p>
                </TabsContent>

                <TabsContent value="compliance" className="mt-4">
                  <p>{features.find((f) => f.id === selectedFeature)?.details.compliance}</p>
                </TabsContent>
              </Tabs>

              <div className="flex gap-4 mt-6">
                <Button className="flex-1 bg-green-500 hover:bg-green-600">Mulai Gunakan</Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  Pelajari Lebih Lanjut
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Video Modal */}
      <Dialog open={showVideoModal} onOpenChange={setShowVideoModal}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Pelajari Lebih Lanjut tentang SyariahPay</DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Play className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Video demo akan segera tersedia</p>
              <p className="text-sm text-gray-500 mt-2">
                Sementara itu, Anda bisa download aplikasi untuk mencoba langsung
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Download Modal */}
      <Dialog open={showDownloadModal} onOpenChange={setShowDownloadModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Download SyariahPay</DialogTitle>
            <DialogDescription>Pilih platform untuk download aplikasi SyariahPay</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <Button className="h-16 flex flex-col items-center justify-center">
              <span className="text-lg mb-1">📱</span>
              <span>App Store</span>
            </Button>
            <Button className="h-16 flex flex-col items-center justify-center">
              <span className="text-lg mb-1">🤖</span>
              <span>Google Play</span>
            </Button>
          </div>
          <p className="text-sm text-gray-500 text-center mt-4">Aplikasi akan segera tersedia di kedua platform</p>
        </DialogContent>
      </Dialog>
    </div>
  )
}
