import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Faq() {
  const navigate = useNavigate();

  const faqs = [
    {
      question: "Do I need an email to use FlushHub?",
      answer: "Nope! Just pick a username to join the leaderboard. Email is only needed if you want to sync across devices.",
    },
    {
      question: "Is my data private?",
      answer: "Yes. Your detailed logs stay on your device. Only summary stats (total logs, averages) appear on the public leaderboard.",
    },
    {
      question: "What is the Bristol Stool Scale?",
      answer: "A medical tool doctors use to classify stool consistency (Types 1-7). Read more on our blog.",
    },
    {
      question: "How do I join the leaderboard?",
      answer: "After your first log, you'll be prompted to choose a username. That's it!",
    },
    {
      question: "Can I sync my data across devices?",
      answer: "Yes! Create an account (Settings → Create Account) to sync and protect your username.",
    },
    {
      question: "How do I delete my data?",
      answer: "Go to Settings → Delete All Data. This will remove your local logs and leaderboard entry.",
    },
    {
      question: "Can I change my username?",
      answer: "Yes, go to Settings → Change Username (available for users without accounts).",
    },
    {
      question: "Is this app serious or a joke?",
      answer: "Both! It's functional health tracking wrapped in gamification and humor.",
    },
    {
      question: "How do I contact support?",
      answer: "Email us at flushhubofficial1998@gmail.com or DM @flushhub.official on Instagram",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6 hover:bg-primary/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to App
        </Button>

        <Card className="p-8 shadow-lg border-2 border-primary/20">
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Help & FAQ
          </h1>
          <p className="text-muted-foreground mb-8">
            Everything you need to know about FlushHub
          </p>

          <Accordion type="single" collapsible className="w-full space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-primary/10 rounded-lg px-4 bg-card hover:bg-primary/5 transition-colors"
              >
                <AccordionTrigger className="text-left font-bold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-8 pt-6 border-t border-border">
            <h2 className="text-xl font-bold mb-3">Still have questions?</h2>
            <p className="text-muted-foreground mb-4">
              We're here to help! Reach out to us:
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href="mailto:flushhubofficial1998@gmail.com"
                  className="text-primary hover:underline"
                >
                  flushhubofficial1998@gmail.com
                </a>
              </p>
              <p>
                <span className="font-semibold">Instagram:</span>{" "}
                <a
                  href="https://instagram.com/flushhub.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  @flushhub.official
                </a>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
