import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, FileCode2, Zap, Settings, Download } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: FileCode2,
      title: "Swagger/OpenAPI Import",
      description: "Import from URL or upload JSON/YAML files",
    },
    {
      icon: Zap,
      title: "Auto Test Generation",
      description: "Generate pytest tests with requests/httpx",
    },
    {
      icon: Settings,
      title: "Flexible Configuration",
      description: "Customize test types, fixtures, and frameworks",
    },
    {
      icon: Download,
      title: "Export & Download",
      description: "Download tests as ZIP or copy to clipboard",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="gradient-text">Auto Test</span>
              <br />
              <span className="text-foreground">Generation Platform</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your Swagger/OpenAPI specs into production-ready Python autotests instantly
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/import">
              <Button size="lg" className="gap-2 hover-glow bg-primary text-primary-foreground group">
                Start Generating Tests
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/explorer">
              <Button size="lg" variant="outline" className="gap-2 border-primary/50 hover:bg-primary/10">
                Explore API
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover-scale"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
