import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Privacy = () => {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 pb-24">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link to="/">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to App
          </Button>
        </Link>

        <div className="bg-card/80 backdrop-blur-sm rounded-2xl shadow-[var(--shadow-card)] border-2 border-primary/10 p-8 mb-6">
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-8">Last Updated: {today}</p>

          <div className="space-y-8 text-foreground/90">
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">What We Collect</h2>
              <div className="space-y-3 leading-relaxed">
                <p>
                  We collect only the information necessary to provide FlushHub's core functionality:
                </p>
                <ul className="space-y-2 ml-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>Account Information:</strong> Email address (if you create an account) and username
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>Bathroom Session Data:</strong> Timestamps, Bristol Stool Scale ratings, notes, and other session details you log
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>Usage Data:</strong> Basic analytics to improve the app (pages visited, features used)
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">How We Use It</h2>
              <div className="space-y-3 leading-relaxed">
                <ul className="space-y-2 ml-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>To provide tracking, statistics, and leaderboard features</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>To display your personalized analytics and insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>To calculate and display leaderboard rankings (using anonymized usernames)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>To improve app functionality and user experience</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>To send important service updates (if you have an account)</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">What We Don't Do</h2>
              <div className="space-y-3 leading-relaxed">
                <ul className="space-y-2 ml-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>We <strong>never sell</strong> your personal data to third parties</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>We <strong>never share</strong> your bathroom session data with anyone</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>We <strong>don't use</strong> your data for advertising purposes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>We <strong>don't collect</strong> unnecessary personal information</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Your Rights</h2>
              <div className="space-y-3 leading-relaxed">
                <p>You have complete control over your data:</p>
                <ul className="space-y-2 ml-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>Access:</strong> View all data we have about you
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>Export:</strong> Download your data in a portable format
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>Delete:</strong> Request permanent deletion of your account and all associated data
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>Correct:</strong> Update or correct any inaccurate information
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Data Security</h2>
              <p className="leading-relaxed">
                We use industry-standard security measures to protect your data. All data is encrypted in transit and at rest. However, no method of transmission over the internet is 100% secure, so we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Children's Privacy</h2>
              <p className="leading-relaxed">
                FlushHub is not intended for users under 13 years of age. We do not knowingly collect personal information from children under 13.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Changes to This Policy</h2>
              <p className="leading-relaxed">
                We may update this privacy policy from time to time. We will notify you of any changes by updating the "Last Updated" date at the top of this policy.
              </p>
            </section>

            <section className="pt-6 border-t border-border">
              <h2 className="text-2xl font-bold text-primary mb-4">Contact Us</h2>
              <p className="leading-relaxed mb-3">
                If you have any questions about this privacy policy or your data:
              </p>
              <a
                href="mailto:flushhubofficial1998@gmail.com"
                className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
              >
                <Mail className="w-4 h-4" />
                flushhubofficial1998@gmail.com
              </a>
            </section>
          </div>
        </div>

        <div className="text-center space-x-4">
          <Link to="/about">
            <Button variant="link" className="text-muted-foreground hover:text-foreground">
              About FlushHub
            </Button>
          </Link>
          <Link to="/">
            <Button variant="link" className="text-muted-foreground hover:text-foreground">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
