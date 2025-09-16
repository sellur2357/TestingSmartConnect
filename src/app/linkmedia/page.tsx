'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThumbsUp, MessageSquare, Repeat, Send, PlusCircle, Loader2, ImagePlus, Sparkles } from 'lucide-react';
import { Icons } from '@/components/icons';
import { AnimatePresence, motion } from 'framer-motion';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import { generateSocialPostDetails } from '@/ai/flows/generate-social-post-flow';

const initialPosts = [
  {
    id: 1,
    author: 'Innovate LLC',
    authorHandle: 'innovatellc',
    avatar: 'https://placehold.co/40x40.png',
    avatarHint: 'modern company logo',
    content: "We're thrilled to welcome our new cohort of student developers from the SMARTConnect program! Their work on the AI-Powered Analytics Dashboard is already showing incredible promise. #FutureOfTech #Internship #AI",
    postImage: 'https://placehold.co/600x400.png',
    postImageHint: 'students collaborating office',
    likes: 125,
    comments: 18,
    reposts: 23,
  },
  {
    id: 2,
    author: 'TechCorp',
    authorHandle: 'techcorp',
    avatar: 'https://placehold.co/40x40.png',
    avatarHint: 'futuristic tech logo',
    content: 'Huge shoutout to Mike Johnson for his outstanding work on the "Mobile App for Field Agents." The project was a massive success and has already improved our operational efficiency. Thank you, SMARTConnect!',
    postImage: 'https://placehold.co/600x400.png',
    postImageHint: 'mobile app interface',
    likes: 240,
    comments: 45,
    reposts: 50,
  },
   {
    id: 3,
    author: 'AI Insights',
    authorHandle: 'ai_insights',
    avatar: 'https://placehold.co/40x40.png',
    avatarHint: 'ai brain logo',
    content: "The latest capstone projects from SMARTConnect are pushing the boundaries of what's possible with generative AI. The 'E-commerce Recommendation Engine' is a prime example of industry-ready innovation. #GenAI #StudentSuccess",
    postImage: 'https://placehold.co/600x400.png',
    postImageHint: 'abstract neural network',
    likes: 450,
    comments: 88,
    reposts: 112,
  },
  {
    id: 4,
    author: 'University Career Services',
    authorHandle: 'unicareers',
    avatar: 'https://placehold.co/40x40.png',
    avatarHint: 'university campus',
    content: "Our partnership with SMARTConnect continues to provide students with invaluable real-world experience. It's amazing to see the innovative solutions they build for leading companies. #StudentSuccess #CareerReady",
    postImage: 'https://placehold.co/600x400.png',
    postImageHint: 'students graduation ceremony',
    likes: 310,
    comments: 62,
    reposts: 78,
  },
];

type Post = typeof initialPosts[0];

export default function LinkMediaPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % posts.length);
    }, 10000); // Change post every 10 seconds

    return () => clearInterval(interval);
  }, [posts.length]);

  const handleNewPost = (newPost: Post) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
    setCurrentIndex(0); // Show the new post immediately
  };

  const currentPost = posts[currentIndex];

  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between bg-background border-b">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="font-headline">SMARTConnect</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/#features">Features</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/about">About</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/about/step1">Research</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/linkmedia">Social Feed</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Login / Sign Up</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="container mx-auto max-w-2xl">
           <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold font-headline">Live from LinkedIn</h1>
              <p className="text-muted-foreground">See what our partners and students are sharing.</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your Post
                </Button>
              </DialogTrigger>
              <NewPostDialog 
                onPostCreated={handleNewPost}
                closeDialog={() => setIsDialogOpen(false)}
              />
            </Dialog>
          </div>

          <div className="relative h-[550px]">
            <AnimatePresence initial={false}>
              {currentPost ? (
                <motion.div
                  key={currentPost.id}
                  initial={{ opacity: 0, x: 300 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -300 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute w-full"
                >
                  <Card className="overflow-hidden">
                    <CardHeader className="flex flex-row items-center gap-4 p-4">
                      <Avatar>
                        <AvatarImage src={currentPost.avatar} alt={currentPost.author} data-ai-hint={currentPost.avatarHint} />
                        <AvatarFallback>{currentPost.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{currentPost.author}</p>
                        <p className="text-sm text-muted-foreground">@{currentPost.authorHandle}</p>
                      </div>
                    </CardHeader>
                    <CardContent className="px-4 pb-4">
                      <p className="whitespace-pre-wrap mb-4 h-24">{currentPost.content}</p>
                      {currentPost.postImage && (
                        <Image
                          src={currentPost.postImage}
                          alt="Post image"
                          width={600}
                          height={400}
                          className="rounded-lg border w-full h-[250px] object-cover"
                          data-ai-hint={currentPost.postImageHint}
                        />
                      )}
                    </CardContent>
                    <CardFooter className="bg-muted/50 p-2 flex justify-around">
                      <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                        <ThumbsUp className="h-5 w-5" /> {currentPost.likes}
                      </Button>
                      <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                        <MessageSquare className="h-5 w-5" /> {currentPost.comments}
                      </Button>
                      <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                        <Repeat className="h-5 w-5" /> {currentPost.reposts}
                      </Button>
                       <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                        <Send className="h-5 w-5" /> Share
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
      
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground border-t bg-background">
        <p>&copy; {new Date().getFullYear()} SMARTConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}


function NewPostDialog({ onPostCreated, closeDialog }: { onPostCreated: (post: Post) => void; closeDialog: () => void; }) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [generatedHashtags, setGeneratedHashtags] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGenerateDetails = async () => {
    if (!content) return;
    setIsGenerating(true);
    try {
      const result = await generateSocialPostDetails(content);
      if (result) {
        setGeneratedImage(result.imageUrl);
        setGeneratedHashtags(result.hashtags.join(' '));
      }
    } catch (error) {
      console.error('Failed to generate post details:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content || !user) return;
    setIsSubmitting(true);

    let finalContent = content;
    if (generatedHashtags) {
      finalContent += `\n\n${generatedHashtags}`;
    }
    
    const newPost: Post = {
      id: Date.now(),
      author: user.displayName || 'Anonymous',
      authorHandle: user.email?.split('@')[0] || 'user',
      avatar: user.photoURL || 'https://placehold.co/40x40.png',
      avatarHint: 'user profile',
      content: finalContent,
      postImage: generatedImage || 'https://placehold.co/600x400.png',
      postImageHint: 'social media post',
      likes: 0,
      comments: 0,
      reposts: 0,
    };

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onPostCreated(newPost);
    setIsSubmitting(false);
    closeDialog();
  };


  return (
    <DialogContent className="sm:max-w-[425px]">
      <form onSubmit={handleSubmit}>
        <DialogHeader>
          <DialogTitle>Create a new post</DialogTitle>
          <DialogDescription>
            Share an update with your network. Add an image and hashtags to increase engagement.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="post-content" className="text-right">
              Content
            </Label>
            <Textarea
              id="post-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="col-span-3"
              placeholder="What's on your mind?"
              rows={5}
            />
          </div>
           {generatedImage && (
            <div className="col-span-4 flex justify-center">
              <Image src={generatedImage} alt="Generated post image" width={300} height={200} className="rounded-lg border" />
            </div>
          )}
           <div className="col-span-4">
             <Button type="button" variant="outline" className="w-full" onClick={handleGenerateDetails} disabled={isGenerating || !content}>
                {isGenerating ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                {isGenerating ? 'Generating...' : 'Generate Image & Hashtags with AI'}
            </Button>
          </div>
          {generatedHashtags && (
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="hashtags" className="text-right">
                  Hashtags
                </Label>
                <Textarea
                  id="hashtags"
                  value={generatedHashtags}
                  onChange={(e) => setGeneratedHashtags(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g. #AI #Innovation"
                />
            </div>
          )}
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={closeDialog}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting || !content}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isSubmitting ? 'Posting...' : 'Post'}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
