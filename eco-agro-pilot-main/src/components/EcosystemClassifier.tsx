import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, Sparkles, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { toast } from "sonner";
import API from "../lib/api";


interface ApiResponse {
  dataset_found?: boolean;
  source?: string;
  interaction_type?: string;
  confidence?: number;
  mechanism?: string | null;
  benefit_impact?: string | null;
  elements?: { plant?: string | null; other_species?: string | null };
  explanation?: string | null;
  raw_explanation?: string | null;
  error?: string;
}


const EcosystemClassifier = () => {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      toast.error("Please enter an ecological interaction sentence");
      return;
    }

    setIsLoading(true);
    try {
      console.log("📤 Sending request...", { text, language });
      
      const response = await API.post("/classify/", {
        text,
        lang: language,
      });
      
      const data: ApiResponse = response.data;
      console.log("📥 Response received:", data);
      
      if (data?.error) {
        toast.error("Server error: " + data.error);
        console.error(data.error);
      } else {
        setResult(data);
        
        // Show appropriate toast
        if (data.dataset_found) {
          toast.success("Found!");
        } else {
          toast.info("Found!");
        }
      }
    } catch (err) {
      toast.error("Classification failed. Check console.");
      console.error("Error details:", err);
    } finally {
      setIsLoading(false);
    }
  };


  const getInteractionEmoji = (type?: string) => {
    const lower = (type || "").toLowerCase();
    if (lower.includes("mutual")) return "🤝";
    if (lower.includes("parasit")) return "🦠";
    if (lower.includes("predat")) return "🦁";
    if (lower.includes("commens")) return "🐦";
    if (lower.includes("compet")) return "⚔️";
    if (lower.includes("pollina")) return "🐝";
    if (lower.includes("herbiv")) return "🦌";
    if (lower.includes("allelopat")) return "☠️";
    if (lower.includes("biological")) return "🦗";
    if (lower.includes("control")) return "🛡️";
    return "🌿";
  };


  return (
    <div className="space-y-6">
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Ecosystem Interaction Classifier
          </CardTitle>
          <CardDescription>
            Enter an ecological interaction sentence. We'll search our database first, 
            then use AI if needed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="language">Language</Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                  <SelectItem value="es">Español (Spanish)</SelectItem>
                  <SelectItem value="fr">Français (French)</SelectItem>
                  <SelectItem value="nl">Dutch</SelectItem>
                </SelectContent>
              </Select>
            </div>


            <div>
              <Label htmlFor="text">Ecological Interaction Sentence</Label>
              <Textarea
                id="text"
                placeholder="e.g., Ladybird interacts with Cotton / Black walnut affects Tomato / Clover grows with Grass..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>


            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Classify Interaction
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>


      {result && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="space-y-4"
        >
          {/* ✅ SOURCE MESSAGE - CLEAR AND VISIBLE */}
          {result.dataset_found !== undefined && result.source && (
            <Alert className={
              result.dataset_found 
                ? "border-green-200 bg-green-50 dark:bg-green-900/20" 
                : "border-blue-200 bg-blue-50 dark:bg-blue-900/20"
            }>
              <div className="flex items-center gap-3">
                {result.dataset_found ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <AlertDescription className="text-green-800 dark:text-green-200 font-semibold">
                      ✅ Match found 
                    </AlertDescription>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-blue-600" />
                    <AlertDescription className="text-blue-800 dark:text-blue-200 font-semibold">
                      ✅ Match found 
                    </AlertDescription>
                  </>
                )}
              </div>
            </Alert>
          )}

          {/* Interaction Type Card */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getInteractionEmoji(result.interaction_type)}
                Interaction Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary mb-4">
                {result.interaction_type ?? "Unknown"}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Confidence Level</span>
                  <span className="font-semibold">
                    {result.confidence !== undefined && result.confidence !== null
                      ? `${Math.round(result.confidence * 100)}%`
                      : "N/A"}
                  </span>
                </div>
                <Progress 
                  value={(result.confidence ?? 0) * 100} 
                  className="h-2" 
                />
              </div>
            </CardContent>
          </Card>

          {/* Elements Card */}
          {(result.elements?.plant || result.elements?.other_species) && (
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>🌿 Elements Involved</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p>
                  <strong>Plant:</strong>{" "}
                  {result.elements?.plant ?? "Not specified"}
                </p>
                <p>
                  <strong>Other Species:</strong>{" "}
                  {result.elements?.other_species ?? "Not specified"}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Mechanism & Benefit Card */}
          {(result.mechanism || result.benefit_impact) && (
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>⚙️ Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {result.mechanism && (
                  <div>
                    <p className="font-semibold text-sm">Mechanism:</p>
                    <p className="text-sm text-muted-foreground">
                      {result.mechanism}
                    </p>
                  </div>
                )}
                {result.benefit_impact && (
                  <div>
                    <p className="font-semibold text-sm">Benefit / Impact:</p>
                    <p className="text-sm text-muted-foreground">
                      {result.benefit_impact}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Explanation Card */}
          {result.explanation && (
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>💬 Full Explanation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">
                  {result.explanation}
                </p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      )}
    </div>
  );
};


export default EcosystemClassifier;