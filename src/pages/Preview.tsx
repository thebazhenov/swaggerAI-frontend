import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Preview = () => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [testsCode, setTestsCode] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPreview = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("http://localhost:8000/preview", { headers: { Accept: "application/json" } });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err?.detail || err?.message || `${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        const code = data?.tests_code ?? "";
        setTestsCode(String(code));
      } catch (err: any) {
        setError(err?.message || "Failed to load preview");
        toast({ title: "Error", description: err?.message || "Failed to load preview", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    };

    fetchPreview();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(testsCode || "");
    setCopied(true);
    toast({ title: "Copied!", description: "Test code copied to clipboard" });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([testsCode || ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "test_api.py";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Test file has been downloaded",
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Test Preview</h1>
            <p className="text-muted-foreground">
              Review and export generated tests
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCopy} className="gap-2">
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Code
                </>
              )}
            </Button>
            <Button onClick={handleDownload} className="gap-2 bg-primary hover-glow">
              <Download className="w-4 h-4" />
              Download ZIP
            </Button>
          </div>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-mono">test_api.py</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {loading ? (
                <div className="p-6 text-center text-sm text-muted-foreground">Загрузка тестов...</div>
              ) : error ? (
                <div className="p-6 text-center text-sm text-destructive">{error}</div>
              ) : (
                <pre className="bg-background rounded-lg p-4 overflow-x-auto border border-border whitespace-pre-wrap">
                  <code className="text-sm font-mono text-foreground">
                    {testsCode}
                  </code>
                </pre>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Preview;
