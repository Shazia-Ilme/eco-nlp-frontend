import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sprout, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ThemeToggle from '@/components/ThemeToggle';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="flex items-center gap-3 mb-6">
            <Sprout className="w-12 h-12 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">EcoFarm AI</h1>
              <p className="text-muted-foreground">Final Year Project 2025</p>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>🎯 Project Goals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>
                  EcoFarm AI is an innovative platform that combines artificial intelligence with ecological 
                  and agricultural knowledge to empower farmers, researchers, and students worldwide.
                </p>
                <p>
                  Our dual-module system provides both ecosystem interaction classification and intelligent 
                  farming recommendations, making sustainable agriculture accessible to everyone.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>⚙️ Technologies Used</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Frontend</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• React + TypeScript</li>
                      <li>• Tailwind CSS</li>
                      <li>• Framer Motion</li>
                      <li>• Shadcn/ui Components</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Backend & AI</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• FastAPI</li>
                      <li>• Groq LLM</li>
                      <li>• SentenceTransformer</li>
                      <li>• OpenWeather API</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>📊 Dataset & Models</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>
                  Our ecosystem classifier is trained on a comprehensive dataset of ecological interactions, 
                  covering six major types: Mutualism, Parasitism, Predation, Commensalism, Competition, and Other.
                </p>
                <p>
                  The farming advisor utilizes real-time weather data combined with advanced LLMs to provide 
                  context-aware recommendations tailored to your specific location and conditions.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>👥 Team & Acknowledgments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Development Team</h4>
                  <p className="text-sm text-muted-foreground">
                    This project was developed as part of our Final Year Project for 2025.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Special Thanks</h4>
                  <p className="text-sm text-muted-foreground">
                    We extend our gratitude to our mentors, the open-source community, and all the researchers 
                    whose work made this project possible.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>📞 Contact & Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button variant="outline" size="sm">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                  <Button variant="outline" size="sm">
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <footer className="mt-12 text-center text-sm text-muted-foreground">
            <p>© 2025 EcoFarm AI. Built with 💚 for sustainable agriculture.</p>
          </footer>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
