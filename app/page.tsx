import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Palette,
  Users,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

export default function RTAStudioLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Grid Pattern Background */}
      <div className="fixed inset-0 grid-pattern opacity-30" />

      {/* Hero Glow Effect */}
      <div className="fixed inset-0 hero-glow" />

      {/* Header */}
      <header className="relative z-10 border-b border-border/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Palette className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold">RTA Studio</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#download"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Download
            </a>
            <a
              href="#support"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Support
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-24 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <Badge
            variant="secondary"
            className="mb-8 bg-primary/10 text-primary border-primary/20 text-sm px-4 py-2"
          >
            Creative Platform • Mobile & Web
          </Badge>

          <h1 className="text-5xl lg:text-7xl font-bold mb-8 text-balance leading-tight">
            The Creative Platform for
            <span className="text-primary"> Visual Collaboration</span>
          </h1>

          <p className="text-xl lg:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto text-pretty leading-relaxed">
            RTA Studio is a creative platform that lets users manage multiple
            projects and collaborate visually. With a powerful web canvas, you
            can design, edit, and share your work seamlessly between mobile and
            web. Perfect for teams, freelancers, and anyone who wants to bring
            ideas to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-6 text-lg font-semibold rounded-xl"
              asChild
            >
              <a
                href="https://drive.google.com/file/d/16vk5D3NOrA3phJz2d945gURkA-52fqxw/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="w-6 h-6 mr-3" />
                Download APK
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-10 py-6 text-lg bg-transparent border-border/50 hover:bg-card/50 rounded-xl"
            >
              <Globe className="w-6 h-6 mr-3" />
              Try Web Version
            </Button>
          </div>

          {/* App Preview */}
          <div className="relative max-w-md mx-auto">
            <div className="bg-card/50 border border-border/30 rounded-3xl p-3 shadow-2xl backdrop-blur-sm">
              <div className="bg-muted/50 rounded-2xl aspect-[9/19] flex items-center justify-center overflow-hidden">
                <img
                  src="/rta-studio-mobile-app-interface-with-creative-canv.jpg"
                  alt="RTA Studio Mobile Interface"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full animate-pulse" />
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary/30 rounded-full animate-pulse delay-1000" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 text-balance">
              Everything you need to create
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Powerful tools designed for modern creative workflows
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 bg-card/30 backdrop-blur-sm border-border/30 hover:bg-card/50 transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Layers className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">
                Project Management
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Organize multiple creative projects with intuitive tools. Keep
                track of progress, deadlines, and team collaboration all in one
                place.
              </p>
            </Card>

            <Card className="p-8 bg-card/30 backdrop-blur-sm border-border/30 hover:bg-card/50 transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Palette className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Web Canvas</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Design and edit with a powerful web-based canvas that syncs
                seamlessly between your mobile device and desktop browser.
              </p>
            </Card>

            <Card className="p-8 bg-card/30 backdrop-blur-sm border-border/30 hover:bg-card/50 transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">
                Visual Collaboration
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Work together in real-time with your team. Share feedback,
                iterate quickly, and bring creative visions to life
                collaboratively.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="relative z-10 py-24 bg-card/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl lg:text-6xl font-bold mb-8 text-balance">
            Get started with RTA Studio
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty">
            Download the Android app and start creating amazing projects today.
            Compatible with Android 6.0 and above.
          </p>

          <div className="max-w-lg mx-auto mb-12">
            <Card className="p-8 bg-card/50 border-border/30 backdrop-blur-sm">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                  <Download className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold">RTA Studio</h3>
                  <p className="text-muted-foreground">
                    Latest version • Free download
                  </p>
                </div>
              </div>
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold rounded-xl"
                size="lg"
                asChild
              >
                <a
                  href="https://drive.google.com/file/d/16vk5D3NOrA3phJz2d945gURkA-52fqxw/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="w-6 h-6 mr-3" />
                  Download APK for Android
                </a>
              </Button>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto text-sm text-muted-foreground">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Safe and secure download
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              No registration required
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Regular updates included
            </div>
          </div>
        </div>
      </section>

      {/* Installation Guide */}
      <section className="relative z-10 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 text-balance">
              Simple installation
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Get RTA Studio running on your Android device in just three easy
              steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-primary border-2 border-primary/20">
                1
              </div>
              <h3 className="text-2xl font-semibold mb-4">Download the APK</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Click the download button above to save the RTA Studio APK file
                to your Android device.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-primary border-2 border-primary/20">
                2
              </div>
              <h3 className="text-2xl font-semibold mb-4">
                Enable Installation
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Go to Settings → Security → Allow installation from unknown
                sources to enable APK installation.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-primary border-2 border-primary/20">
                3
              </div>
              <h3 className="text-2xl font-semibold mb-4">Install & Create</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Tap the downloaded APK file, follow the installation prompts,
                and start creating amazing projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/Support Section */}
      <section id="support" className="relative z-10 py-24 bg-card/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 text-balance">
              Need help? We're here for you
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Get support, ask questions, or share feedback with our community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 bg-card/30 backdrop-blur-sm border-border/30 text-center hover:bg-card/50 transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Email Support</h3>
              <p className="text-muted-foreground mb-6">
                Get help directly from our support team
              </p>
              <Button
                variant="outline"
                className="border-primary/20 text-primary hover:bg-primary/10 bg-transparent"
              >
                support@rtastudio.com
              </Button>
            </Card>

            <Card className="p-8 bg-card/30 backdrop-blur-sm border-border/30 text-center hover:bg-card/50 transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Community</h3>
              <p className="text-muted-foreground mb-6">
                Join our community for tips and inspiration
              </p>
              <Button
                variant="outline"
                className="border-primary/20 text-primary hover:bg-primary/10 bg-transparent"
              >
                Join Discord
              </Button>
            </Card>

            <Card className="p-8 bg-card/30 backdrop-blur-sm border-border/30 text-center hover:bg-card/50 transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Live Chat</h3>
              <p className="text-muted-foreground mb-6">
                Chat with us in real-time during business hours
              </p>
              <Button
                variant="outline"
                className="border-primary/20 text-primary hover:bg-primary/10 bg-transparent"
              >
                Start Chat
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/30 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Palette className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold">RTA Studio</span>
            </div>

            <div className="flex items-center gap-8 text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a
                href="#support"
                className="hover:text-foreground transition-colors"
              >
                Support
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                About
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-border/30 text-center text-muted-foreground">
            <p>
              © 2025 RTA Studio. All rights reserved. Empowering creativity
              through visual collaboration.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
