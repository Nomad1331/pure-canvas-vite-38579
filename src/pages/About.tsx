import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 pb-24">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Link to="/">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to App
          </Button>
        </Link>

        <div className="bg-card/80 backdrop-blur-sm rounded-2xl shadow-[var(--shadow-card)] border-2 border-primary/10 p-8 mb-6">
          <h1 className="text-4xl font-bold text-foreground mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            About FlushHub
          </h1>

          <div className="space-y-6 text-foreground/90">
            <p className="text-lg leading-relaxed">
              FlushHub is a bathroom habit tracker that makes monitoring digestive health fun and competitive.
            </p>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">What We Do:</h2>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Track sessions using the Bristol Stool Scale (medical standard)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>View personal analytics and patterns</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Compete on global leaderboards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Earn achievement badges</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Why We Exist:</h2>
              <p className="leading-relaxed">
                Digestive health matters, but tracking it is boring. We made it engaging with gamification and friendly competition.
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">
                <strong className="text-foreground">Built by:</strong> An indie developer
              </p>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground mb-2">Questions?</p>
                <a
                  href="mailto:flushhubofficial1998@gmail.com"
                  className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  flushhubofficial1998@gmail.com
                </a>
                <a
                  href="https://instagram.com/flushhub.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  @flushhub.official
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link to="/privacy">
            <Button variant="link" className="text-muted-foreground hover:text-foreground">
              Privacy Policy
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
