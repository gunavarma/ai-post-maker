"use client";

import { useState } from "react";
import {
  Check,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  Wand2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const platforms = [
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "bg-[#0077b5]" },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "bg-[#1877f2]" },
  {
    id: "instagram",
    name: "Instagram",
    icon: Instagram,
    color: "bg-gradient-to-tr from-[#f09433] to-[#bc1888]",
  },
];

export default function GeneratePage() {
  const [step, setStep] = useState(1);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<
    Record<string, string>
  >({});

  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate API call
    setTimeout(() => {
      setGeneratedContent({
        linkedin:
          "🚀 Exciting news! We're launching our new AI-powered post maker today. It's designed to streamline your social media workflow. Check it out! #SaaS #AI #Productivity",
        facebook:
          "We're launching our new AI-powered post maker today! 🚀 Streamline your social media workflow and save time. Try it out now!",
        instagram:
          "Exciting news! ✨ We're launching our new AI-powered post maker today. \n\nStreamline your social media workflow and save time. ⏱️\n\nLink in bio! 🔗\n\n#SaaS #AI #Productivity #SocialMediaManager",
      });
      setIsGenerating(false);
      setStep(3);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Generate Post</h1>
        <p className="text-muted-foreground">
          Creates content optimized for each platform in seconds.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
        <div
          className={cn(
            "flex items-center gap-2",
            step >= 1 && "text-primary font-medium"
          )}
        >
          <div
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full border text-xs",
              step >= 1
                ? "border-primary bg-primary text-primary-foreground"
                : "border-muted-foreground"
            )}
          >
            1
          </div>
          Select Platforms
        </div>
        <ChevronRight className="h-4 w-4" />
        <div
          className={cn(
            "flex items-center gap-2",
            step >= 2 && "text-primary font-medium"
          )}
        >
          <div
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full border text-xs",
              step >= 2
                ? "border-primary bg-primary text-primary-foreground"
                : "border-muted-foreground"
            )}
          >
            2
          </div>
          Topic & Settings
        </div>
        <ChevronRight className="h-4 w-4" />
        <div
          className={cn(
            "flex items-center gap-2",
            step >= 3 && "text-primary font-medium"
          )}
        >
          <div
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full border text-xs",
              step >= 3
                ? "border-primary bg-primary text-primary-foreground"
                : "border-muted-foreground"
            )}
          >
            3
          </div>
          Review & Post
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Left Column: Controls */}
        <div className="md:col-span-2 space-y-6">
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Select Platforms</CardTitle>
                <CardDescription>
                  Choose where you want to post this content.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-3">
                {platforms.map((platform) => (
                  <div
                    key={platform.id}
                    onClick={() => togglePlatform(platform.id)}
                    className={cn(
                      "cursor-pointer rounded-xl border-2 p-4 transition-all hover:border-primary/50 hover:bg-muted/50",
                      selectedPlatforms.includes(platform.id)
                        ? "border-primary bg-primary/5"
                        : "border-transparent bg-muted/50"
                    )}
                  >
                    <div className="flex flex-col items-center gap-3 text-center">
                      <div
                        className={cn(
                          "p-3 rounded-full text-white",
                          platform.color
                        )}
                      >
                        <platform.icon className="h-6 w-6" />
                      </div>
                      <span className="font-medium">{platform.name}</span>
                      {selectedPlatforms.includes(platform.id) && (
                        <Badge variant="secondary" className="mt-1">
                          Selected
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  disabled={selectedPlatforms.length === 0}
                  onClick={() => setStep(2)}
                >
                  Next Step
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Content Details</CardTitle>
                <CardDescription>
                  What should this post be about?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Topic or URL</label>
                  <Input placeholder="e.g. New feature launch for our dashboard..." />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Tone</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <option>Professional</option>
                      <option>Casual</option>
                      <option>Excited</option>
                      <option>Witty</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Goal</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <option>Engagement</option>
                      <option>Clicks</option>
                      <option>Awareness</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Additional Instructions (Optional)
                  </label>
                  <Textarea placeholder="Mention 50% off discount..." />
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button onClick={handleGenerate} disabled={isGenerating}>
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generate Content
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <Tabs defaultValue={selectedPlatforms[0]} className="w-full">
                <TabsList className="w-full justify-start">
                  {selectedPlatforms.map((p) => {
                    const platform = platforms.find((pl) => pl.id === p);
                    return (
                      <TabsTrigger
                        key={p}
                        value={p}
                        className="flex-1 sm:flex-none"
                      >
                        {platform?.icon && (
                          <platform.icon className="mr-2 h-4 w-4" />
                        )}
                        {platform?.name}
                      </TabsTrigger>
                    );
                  })}
                </TabsList>
                {selectedPlatforms.map((p) => (
                  <TabsContent key={p} value={p} className="mt-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          Edit {platforms.find((pl) => pl.id === p)?.name} Post
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Textarea
                          className="min-h-[200px] text-base"
                          value={generatedContent[p]}
                          onChange={(e) =>
                            setGeneratedContent((prev) => ({
                              ...prev,
                              [p]: e.target.value,
                            }))
                          }
                        />
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>
                            {generatedContent[p]?.length || 0} characters
                          </span>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleGenerate()}
                            >
                              <Wand2 className="mr-2 h-3 w-3" />
                              Regenerate
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between border-t bg-muted/50 px-6 py-4">
                        <Button variant="ghost" onClick={() => setStep(2)}>
                          Back
                        </Button>
                        <div className="flex gap-2">
                          <Button variant="outline">Schedule</Button>
                          <Button>Post Now</Button>
                        </div>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          )}
        </div>

        {/* Right Column: Preview / Helper */}
        <div className="hidden md:block space-y-6">
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {step < 3 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                  <Wand2 className="mb-4 h-12 w-12 opacity-20" />
                  <p>Content preview will appear here after generation.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-lg border bg-card p-4 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-full bg-gray-200" />
                      <div>
                        <div className="h-4 w-24 rounded bg-gray-200 mb-1" />
                        <div className="h-3 w-16 rounded bg-gray-100" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 w-full rounded bg-gray-100" />
                      <div className="h-4 w-[90%] rounded bg-gray-100" />
                      <div className="h-4 w-[60%] rounded bg-gray-100" />
                    </div>
                    <div className="mt-4 h-48 w-full rounded bg-gray-100" />
                  </div>
                  <p className="text-xs text-center text-muted-foreground">
                    Generic Preview Mode
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
