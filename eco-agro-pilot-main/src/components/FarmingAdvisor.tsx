import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';


interface FarmingResult {
  companion_crops?: string[];
  pesticide_advice?: string;
  fertilizer_advice?: string;
  explanation?: string;
  source?: string;
  dataset_found?: boolean;
}


const soilTypes = ['Clay', 'Sandy', 'Loamy', 'Silt', 'Peaty'];


const FarmingAdvisor = () => {
  const [language, setLanguage] = useState('en');
  const [farmSize, setFarmSize] = useState('');
  const [farmUnit, setFarmUnit] = useState('acres');
  const [soilType, setSoilType] = useState('');
  const [preferredCrops, setPreferredCrops] = useState('');
  const [temperature, setTemperature] = useState('28');
  const [condition, setCondition] = useState('Sunny');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<FarmingResult | null>(null);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!farmSize || !soilType || !preferredCrops) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsLoading(true);
    try {
      console.log('📤 Sending farming request...');
      
      const requestData = {
        text: `Farm size: ${farmSize} ${farmUnit}. Soil type: ${soilType}. Preferred crops: ${preferredCrops}. Temperature: ${temperature}°C. Weather condition: ${condition}.`,
        lang: language,
      };

      console.log('Request data:', requestData);
      
      const response = await axios.post('http://127.0.0.1:8000/farming/', requestData);
      
      console.log('📥 Response received:', response.data);
      
      setResult(response.data);
      toast.success('🎉 Recommendations generated!');
      
    } catch (error: any) {
      console.error('❌ Farming advisor error:', error);
      console.error('Error response:', error.response?.data);
      toast.error('Failed to get recommendations. Check console for details.');
    } finally {
      setIsLoading(false);
    }
  };


  const handleExportPDF = () => {
    toast.info('PDF export coming soon!');
  };


  return (
    <div className="space-y-6">
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            🌾 AI Farming Advisor
          </CardTitle>
          <CardDescription>
            Get personalized farming recommendations based on your farm conditions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Language Selection */}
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

            {/* Farm Size */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="farmSize">Farm Size *</Label>
                <Input
                  id="farmSize"
                  type="number"
                  placeholder="e.g., 10"
                  value={farmSize}
                  onChange={(e) => setFarmSize(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="farmUnit">Unit</Label>
                <Select value={farmUnit} onValueChange={setFarmUnit}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="acres">Acres</SelectItem>
                    <SelectItem value="hectares">Hectares</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Soil Type */}
            <div>
              <Label htmlFor="soilType">Soil Type *</Label>
              <Select value={soilType} onValueChange={setSoilType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select soil type" />
                </SelectTrigger>
                <SelectContent>
                  {soilTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Preferred Crops */}
            <div>
              <Label htmlFor="crops">Preferred Crops *</Label>
              <Input
                id="crops"
                placeholder="e.g., rice, tomato, chillies"
                value={preferredCrops}
                onChange={(e) => setPreferredCrops(e.target.value)}
                required
              />
            </div>

            {/* Weather Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="temp">Temperature (°C)</Label>
                <Input
                  id="temp"
                  type="number"
                  placeholder="28"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="condition">Weather Condition</Label>
                <Input
                  id="condition"
                  placeholder="e.g., Sunny, Cloudy, Rainy"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating Recommendations...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Get Recommendations
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Results Section */}
      {result && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="space-y-4"
        >
          {/* Source Badge */}
          {result.source && (
            <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
              <AlertCircle className="w-4 h-4 text-blue-600" />
              <AlertDescription className="text-blue-800 dark:text-blue-200 ml-2">
                ✅ Recommendations generated by AI (Llama Model)
              </AlertDescription>
            </Alert>
          )}

          {/* Companion Crops */}
          <Card className="glass-card border-0">
            <CardHeader className="flex flex-row justify-between items-center">
              <CardTitle>🌱 Companion Crops</CardTitle>
              <Button variant="outline" size="sm" onClick={handleExportPDF}>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </CardHeader>
            <CardContent>
              {result.companion_crops && result.companion_crops.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {result.companion_crops.map((crop, i) => (
                    <Badge key={i} variant="secondary" className="text-sm py-2 px-3">
                      {crop}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">
                  No specific companion crops suggested.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Pesticide & Fertilizer Advice */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle>💧 Pesticide & Fertilizer Advice</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-semibold text-sm mb-1">🐛 Pesticide:</p>
                <p className="text-sm text-muted-foreground">
                  {result.pesticide_advice || 'N/A'}
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">🌿 Fertilizer:</p>
                <p className="text-sm text-muted-foreground">
                  {result.fertilizer_advice || 'N/A'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Explanation */}
          {result.explanation && (
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>📝 Explanation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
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


export default FarmingAdvisor;