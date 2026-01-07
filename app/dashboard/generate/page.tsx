"use client";

import { useState } from "react";
import {
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  Wand2,
  Image as ImageIcon,
  ThumbsUp,
  MessageCircle,
  Share2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  generatePostsAction,
  savePostAction,
} from "@/app/dashboard/generate/actions";
import { toast } from "sonner"; // Assuming sonner or use basic alert

const platforms = [
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-[#0077b5]" },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "text-[#1877f2]" },
  {
    id: "instagram",
    name: "Instagram",
    icon: Instagram,
    color: "text-[#E1306C]",
  },
];

export default function GeneratePage() {
  const [step, setStep] = useState(1); // 1 = Input, 2 = Review
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    "linkedin",
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Professional");

  const [generatedContent, setGeneratedContent] = useState<
    Record<string, string>
  >({});
  const [savingState, setSavingState] = useState<Record<string, boolean>>({});

  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleGenerate = async () => {
    if (!topic) return;
    setIsGenerating(true);

    try {
      const results = await generatePostsAction(topic, tone, selectedPlatforms);
      setGeneratedContent(results);
      setStep(2);
    } catch (e) {
      console.error(e);
      // Toast error here ideally
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async (platformId: string) => {
    const content = generatedContent[platformId];
    if (!content) return;

    setSavingState((prev) => ({ ...prev, [platformId]: true }));
    try {
      await savePostAction(content, platformId);
      // Show success
    } catch (e) {
      console.error(e);
    } finally {
      setSavingState((prev) => ({ ...prev, [platformId]: false }));
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8 pb-12">
      {/* Header */}
      <div className="text-center space-y-2 py-8">
        <h1 className="text-4xl font-normal tracking-tight text-foreground">
          {step === 1 ? "Start a new post" : "Review your drafts"}
        </h1>
        <p className="text-lg text-muted-foreground font-light max-w-lg mx-auto">
          {step === 1
            ? "Select your channels and tell us what you want to say."
            : "We've generated drafts for each selected platform. Edit, schedule, or post."}
        </p>
      </div>

      {step === 1 && (
        <Card className="border-none shadow-[0_1px_3px_rgba(0,0,0,0.1)] p-6 md:p-10">
          <CardContent className="space-y-8 p-0">
            {/* Platform Selection */}
            <div className="space-y-4">
              <label className="text-base font-medium text-foreground">
                Where are we posting?
              </label>
              <div className="flex flex-wrap gap-3">
                {platforms.map((platform) => {
                  const isSelected = selectedPlatforms.includes(platform.id);
                  return (
                    <div
                      key={platform.id}
                      onClick={() => togglePlatform(platform.id)}
                      className={cn(
                        "cursor-pointer flex items-center gap-2 rounded-full border px-4 py-2 transition-all hover:bg-secondary",
                        isSelected
                          ? "border-primary/50 bg-primary/5 text-primary"
                          : "border-border bg-background text-muted-foreground"
                      )}
                    >
                      <platform.icon
                        className={cn("h-5 w-5", isSelected && "fill-current")}
                      />
                      <span className="font-medium">{platform.name}</span>
                      {isSelected && <Check className="h-4 w-4 ml-1" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Topic Input */}
            <div className="space-y-4">
              <label className="text-base font-medium text-foreground">
                What's the topic?
              </label>
              <Textarea
                placeholder="e.g. Discussing the future of remote work and how our tools help..."
                className="min-h-[150px] text-lg p-4 resize-none shadow-sm focus-visible:ring-offset-2"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            {/* Settings Row */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-medium text-muted-foreground">
                  Tone of voice
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="h-12 w-full rounded-xl border border-input bg-background px-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                >
                  <option>Professional</option>
                  <option>Friendly & Casual</option>
                  <option>Excited</option>
                  <option>Thought Leadership</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-medium text-muted-foreground">
                  Campaign Goal
                </label>
                <select className="h-12 w-full rounded-xl border border-input bg-background px-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                  <option>Engagement (Comments)</option>
                  <option>Traffic (Clicks)</option>
                  <option>Awareness (Reach)</option>
                </select>
              </div>
            </div>

            <div className="pt-6">
              <Button
                size="lg"
                className="w-full h-14 text-lg font-medium shadow-md hover:shadow-lg transition-all rounded-full"
                onClick={handleGenerate}
                disabled={
                  isGenerating || !topic || selectedPlatforms.length === 0
                }
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Magic...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" />
                    Generate Drafts
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <div className="space-y-8">
          {/* Drafts List */}
          <div className="grid gap-8">
            {selectedPlatforms.map((p) => {
              const platform = platforms.find((pl) => pl.id === p);
              if (!platform) return null;
              const isSaving = savingState[p];

              return (
                <Card
                  key={p}
                  className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow"
                >
                  <CardHeader className="bg-secondary/30 px-6 py-4 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-2">
                      <platform.icon
                        className={cn("h-5 w-5", platform.color)}
                      />
                      <span className="font-semibold text-foreground">
                        {platform.name} Preview
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setStep(1)}
                        className="h-8"
                      >
                        Regenerate
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="h-8 rounded-full"
                      >
                        Edit
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    {/* Fake Social Media Post UI */}
                    <div className="flex items-start gap-4 max-w-xl mx-auto">
                      <div className="h-12 w-12 rounded-full bg-slate-200 flex-shrink-0" />
                      <div className="flex-1 space-y-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">
                            Your Brand Name
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Just now • 🌐
                          </span>
                        </div>
                        <p className="text-base text-foreground whitespace-pre-wrap leading-relaxed">
                          {generatedContent[p]}
                        </p>
                        {/* Fake Image Placeholder */}
                        <div className="h-64 w-full bg-slate-100 rounded-lg flex items-center justify-center text-muted-foreground border border-dashed border-slate-300">
                          <div className="flex flex-col items-center gap-2">
                            <ImageIcon className="h-8 w-8 opacity-20" />
                            <span className="text-sm">Image Placeholder</span>
                          </div>
                        </div>
                        {/* Fake Social Actions */}
                        <div className="flex items-center justify-between pt-2 text-muted-foreground">
                          <div className="flex gap-6">
                            <ThumbsUp className="h-5 w-5 cursor-pointer hover:text-blue-500" />
                            <MessageCircle className="h-5 w-5 cursor-pointer hover:text-blue-500" />
                            <Share2 className="h-5 w-5 cursor-pointer hover:text-blue-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-secondary/10 px-6 py-4 flex justify-between">
                    <p className="text-sm text-muted-foreground">
                      Scheduled for:{" "}
                      <span className="font-medium text-foreground">
                        Draft (Unscheduled)
                      </span>
                    </p>
                    <Button
                      className="rounded-full px-6"
                      onClick={() => handleSave(p)}
                      disabled={isSaving}
                    >
                      {isSaving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        "Save Draft"
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          <div className="flex justify-center pt-8 pb-20">
            <Button
              variant="outline"
              onClick={() => setStep(1)}
              className="rounded-full px-8 h-12"
            >
              Start Over
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
