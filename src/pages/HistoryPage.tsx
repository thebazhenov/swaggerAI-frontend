import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileCode2, Download, Eye, Calendar } from "lucide-react";

const HistoryPage = () => {
  const mockHistory = [
    {
      id: 1,
      name: "User API Tests",
      date: "2025-11-20",
      size: "15 KB",
      endpoints: 8,
    },
    {
      id: 2,
      name: "Auth Service Tests",
      date: "2025-11-19",
      size: "12 KB",
      endpoints: 5,
    },
    {
      id: 3,
      name: "Product API Tests",
      date: "2025-11-18",
      size: "22 KB",
      endpoints: 12,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-4xl font-bold mb-2">Generation History</h1>
          <p className="text-muted-foreground">
            View and manage your previous test generations
          </p>
        </div>

        <div className="grid gap-4">
          {mockHistory.map((item) => (
            <Card key={item.id} className="bg-card border-border hover:border-primary/30 transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileCode2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl mb-2">{item.name}</CardTitle>
                      <CardDescription className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {item.date}
                        </span>
                        <Badge variant="outline">{item.endpoints} endpoints</Badge>
                        <Badge variant="outline">{item.size}</Badge>
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                    <Button size="sm" className="gap-2 bg-primary">
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
