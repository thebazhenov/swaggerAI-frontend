import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronRight, FileCode2, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Explorer = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loadingSpec, setLoadingSpec] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [spec, setSpec] = useState<any>(null);
  const [endpoints, setEndpoints] = useState<Array<{ path: string; methods: Array<{ type: string; description: string }> }>>([]);
  const [openEndpoints, setOpenEndpoints] = useState<string[]>(["users"]);

  const getMethodColor = (method: string) => {
    const colors: Record<string, string> = {
      GET: "bg-accent/20 text-accent border-accent/30",
      POST: "bg-primary/20 text-primary border-primary/30",
      PUT: "bg-highlight/20 text-highlight border-highlight/30",
      DELETE: "bg-destructive/20 text-destructive border-destructive/30",
    };
    return colors[method] || "bg-secondary";
  };

  const handleGenerateTests = () => {
    toast({
      title: "Generating tests",
      description: "Creating Python autotests from API specification...",
    });
    setTimeout(() => {
      navigate("/preview");
    }, 1000);
  };

  const toggleEndpoint = (path: string) => {
    setOpenEndpoints((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    );
  };

  // Fetch latest swagger spec from backend
  useEffect(() => {
    const fetchSpec = async () => {
      setLoadingSpec(true);
      setError(null);
      try {
        const res = await fetch("http://localhost:8000/explorer", { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
        const data = await res.json();

        // swagger_json may be stored as string in DB
        const raw = data?.swagger_json ?? data?.swagger ?? null;
        let swaggerObj = raw;
        if (typeof raw === "string") {
          try {
            swaggerObj = JSON.parse(raw);
          } catch (e) {
            // leave as string
          }
        }

        setSpec(data);

        const paths = (swaggerObj && swaggerObj.paths) || {};
        const built = Object.entries(paths).map(([path, methodsObj]) => {
          const methods: Array<{ type: string; description: string }> = Object.entries((methodsObj as any) || {}).map(
            ([m, info]) => ({ type: m.toUpperCase(), description: (info && (info.summary || info.description)) || "" }),
          );
          return { path, methods };
        });
        setEndpoints(built);
      } catch (err: any) {
        setError(err?.message || "Failed to load spec");
        toast({ title: "Error", description: err?.message || "Failed to load spec", variant: "destructive" });
      } finally {
        setLoadingSpec(false);
      }
    };

    fetchSpec();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">API Explorer</h1>
            <p className="text-muted-foreground">
              Review endpoints and generate tests
            </p>
          </div>
          <Button onClick={handleGenerateTests} className="gap-2 bg-primary hover-glow">
            <Play className="w-4 h-4" />
            Generate Tests
          </Button>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Endpoints Overview</CardTitle>
            <CardDescription>
              {loadingSpec ? "Loading..." : endpoints.length + " endpoints detected"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {loadingSpec ? (
              <div className="p-6 text-center text-sm text-muted-foreground">Загрузка спецификации...</div>
            ) : error ? (
              <div className="p-6 text-center text-sm text-destructive">{error}</div>
            ) : endpoints.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">No endpoints found in spec</div>
            ) : (
              endpoints.map((endpoint) => (
                <Collapsible
                  key={endpoint.path}
                  open={openEndpoints.includes(endpoint.path)}
                  onOpenChange={() => toggleEndpoint(endpoint.path)}
                >
                  <Card className="bg-secondary/50 border-border">
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 cursor-pointer hover:bg-secondary/30 transition-colors rounded-t-lg">
                        <div className="flex items-center gap-3">
                          <ChevronRight
                            className={`w-5 h-5 transition-transform ${
                              openEndpoints.includes(endpoint.path) ? "rotate-90" : ""
                            }`}
                          />
                          <FileCode2 className="w-5 h-5 text-primary" />
                          <code className="text-sm font-mono">{endpoint.path}</code>
                        </div>
                        <Badge variant="outline" className="bg-background">
                          {endpoint.methods.length} methods
                        </Badge>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="space-y-2 pt-4">
                        {endpoint.methods.map((method, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border hover:border-primary/30 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <Badge className={getMethodColor(method.type)}>
                                {method.type}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {method.description}
                              </span>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Explorer;
