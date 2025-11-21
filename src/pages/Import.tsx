import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Link as LinkIcon, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const Import = () => {
  const [swaggerUrl, setSwaggerUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  const storedUser = localStorage.getItem("authUser");
  const currentEmail = user ?? storedUser ?? null;

  const handleUrlImport = async () => {
    if (!swaggerUrl.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid URL",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      if (!currentEmail) throw new Error("User not authenticated");
      const res = await fetch("http://localhost:8000/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: currentEmail, payload: { url: swaggerUrl } }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.detail || data?.message || res.statusText || "Import failed");
      toast({ title: "Success", description: "Swagger specification imported successfully" });
      navigate("/explorer");
    } catch (err: any) {
      toast({ title: "Error", description: err?.message || "Failed to import", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".json") && !file.name.endsWith(".yaml") && !file.name.endsWith(".yml")) {
      toast({
        title: "Error",
        description: "Please upload a .json or .yaml file",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const text = String(reader.result || "");
        // try parse JSON or YAML; for now assume JSON
        const json = JSON.parse(text);
        if (!currentEmail) throw new Error("User not authenticated");
        const res = await fetch("http://localhost:8000/import", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: currentEmail, payload: json }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.detail || data?.message || res.statusText || "Import failed");
        toast({ title: "Success", description: `File "${file.name}" uploaded successfully` });
        navigate("/explorer");
      } catch (err: any) {
        toast({ title: "Error", description: err?.message || "Failed to import file", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Import Swagger Specification</h1>
          <p className="text-muted-foreground text-lg">
            Import your OpenAPI/Swagger spec to start generating tests
          </p>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Import Method</CardTitle>
            <CardDescription>Choose how to import your API specification</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="url" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-secondary">
                <TabsTrigger value="url">From URL</TabsTrigger>
                <TabsTrigger value="file">Upload File</TabsTrigger>
              </TabsList>

              <TabsContent value="url" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="swagger-url">Swagger URL</Label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="swagger-url"
                        type="url"
                        placeholder="https://api.example.com/openapi.json"
                        value={swaggerUrl}
                        onChange={(e) => setSwaggerUrl(e.target.value)}
                        className="pl-10 bg-input border-border"
                      />
                    </div>
                    <Button 
                      onClick={handleUrlImport} 
                      disabled={loading}
                      className="bg-primary hover:bg-primary/90"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Parsing...
                        </>
                      ) : (
                        "Import"
                      )}
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Enter the URL to your Swagger/OpenAPI JSON or YAML file
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="file" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="file-upload">Upload Specification File</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-4">
                      Click to upload or drag and drop
                    </p>
                    <Input
                      id="file-upload"
                      type="file"
                      accept=".json,.yaml,.yml"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Button 
                      variant="outline" 
                      onClick={() => document.getElementById("file-upload")?.click()}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Select File
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-muted-foreground mt-4">
                      Supported formats: .json, .yaml, .yml
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Import;
