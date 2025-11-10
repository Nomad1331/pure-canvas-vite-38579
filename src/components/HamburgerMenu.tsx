import { useState, useEffect } from "react";
import { Menu, Settings, BookOpen, Info, Shield, HelpCircle, LogOut, LogIn, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getUsername, setUsername } from "@/lib/storage";
import { getUserTier, getLeaderboardUsername } from "@/lib/leaderboard";
import { Trophy, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const HamburgerMenu = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [userTier, setUserTier] = useState<'anonymous' | 'leaderboard' | 'verified'>('anonymous');
  const [leaderboardName, setLeaderboardName] = useState<string>("");
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (settingsOpen) {
      loadUserInfo();
    }
  }, [settingsOpen, user]);

  const loadUserInfo = async () => {
    const tier = await getUserTier();
    setUserTier(tier);
    
    if (tier === 'verified') {
      const username = await getUsername();
      setInputValue(username);
    } else if (tier === 'leaderboard') {
      const name = getLeaderboardUsername();
      setLeaderboardName(name || "");
    }
  };

  const handleSaveSettings = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      toast.error("Username cannot be empty");
      return;
    }
    
    if (trimmed.length < 3) {
      toast.error("Username must be at least 3 characters");
      return;
    }
    
    if (trimmed.length > 20) {
      toast.error("Username must be 20 characters or less");
      return;
    }

    await setUsername(trimmed);
    toast.success("Username updated! 🌊");
    setSettingsOpen(false);
    window.location.reload();
  };

  const handleJoinLeaderboard = () => {
    setSettingsOpen(false);
    setMenuOpen(false);
    navigate('/');
    toast.info("Log your next session to join the leaderboard!");
  };

  const handleCreateAccount = () => {
    setSettingsOpen(false);
    setMenuOpen(false);
    navigate('/auth');
  };

  const handleSignOut = async () => {
    await signOut();
    setMenuOpen(false);
    navigate("/");
    toast.success("Logged out successfully");
  };

  const handleSignIn = () => {
    setMenuOpen(false);
    navigate("/auth");
  };

  const handleDeleteAccount = async () => {
    if (!user) {
      toast.error("You must be logged in to delete your account");
      return;
    }

    try {
      // Sign out the user
      await signOut();
      
      toast.success("Please email us at flushhubofficial1998@gmail.com to complete your account deletion. We'll process it within 24 hours.", {
        duration: 7000,
      });
      
      setDeleteDialogOpen(false);
      setSettingsOpen(false);
      navigate("/");
    } catch (error: any) {
      console.error("Sign out error:", error);
      toast.error("Error signing out. Please try again.");
    }
  };

  const menuItems = [
    {
      icon: Settings,
      label: "Settings",
      onClick: () => {
        setMenuOpen(false);
        setSettingsOpen(true);
      },
    },
    {
      icon: BookOpen,
      label: "Blog",
      onClick: () => {
        window.open("https://medium.com/@flushhub", "_blank");
      },
    },
    {
      icon: Info,
      label: "About FlushHub",
      onClick: () => {
        setMenuOpen(false);
        navigate('/about');
      },
    },
    {
      icon: Shield,
      label: "Privacy Policy",
      onClick: () => {
        setMenuOpen(false);
        navigate('/privacy');
      },
    },
    {
      icon: HelpCircle,
      label: "Help / FAQ",
      onClick: () => {
        setMenuOpen(false);
        navigate('/faq');
      },
    },
  ];

  return (
    <>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="fixed top-4 right-4 z-50 hover:bg-primary/10 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 text-foreground" />
          </Button>
        </SheetTrigger>
        <SheetContent 
          side="right" 
          className="w-[300px] sm:w-[400px] bg-card border-l-2 border-primary/20"
        >
          <SheetHeader className="mb-6">
            <SheetTitle className="text-2xl font-black bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Menu
            </SheetTitle>
          </SheetHeader>
          
          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className="w-full justify-start text-base font-semibold h-14 hover:bg-primary/10 hover:text-primary transition-all"
                onClick={item.onClick}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.label}
              </Button>
            ))}
            
            <div className="my-4 border-t border-border" />
            
            {user ? (
              <Button
                variant="ghost"
                className="w-full justify-start text-base font-semibold h-14 hover:bg-destructive/10 hover:text-destructive transition-all"
                onClick={handleSignOut}
              >
                <LogOut className="mr-3 h-5 w-5" />
                Sign Out
              </Button>
            ) : (
              <Button
                variant="ghost"
                className="w-full justify-start text-base font-semibold h-14 hover:bg-accent/20 hover:text-accent transition-all"
                onClick={handleSignIn}
              >
                <LogIn className="mr-3 h-5 w-5" />
                Sign In
              </Button>
            )}
          </nav>
        </SheetContent>
      </Sheet>

      {/* Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>
              {userTier === 'anonymous' && "Join the leaderboard or create an account"}
              {userTier === 'leaderboard' && "Protect your ranking with an account"}
              {userTier === 'verified' && "Manage your account settings"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 pt-4">
            {/* Anonymous User */}
            {userTier === 'anonymous' && (
              <>
                <Card className="p-4 bg-primary/10 border-primary/30">
                  <div className="flex items-start gap-3">
                    <Trophy className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-sm mb-1">Join Global Leaderboard</p>
                      <p className="text-xs text-muted-foreground">
                        Start competing with users worldwide - no email needed!
                      </p>
                    </div>
                  </div>
                </Card>
                <Button
                  onClick={handleJoinLeaderboard}
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
                  size="lg"
                >
                  <Trophy className="w-4 h-4 mr-2" />
                  Join Leaderboard
                </Button>
              </>
            )}

            {/* Leaderboard User */}
            {userTier === 'leaderboard' && (
              <>
                <div className="space-y-2">
                  <Label>Your leaderboard name</Label>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="font-bold">{leaderboardName}</p>
                  </div>
                </div>

                <Card className="p-4 bg-accent/10 border-accent/30">
                  <div className="flex items-start gap-3 mb-4">
                    <Shield className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-sm mb-2">Create Account to Protect Your Ranking</p>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <p>✅ Claim your username forever</p>
                        <p>✅ Sync your data across all devices</p>
                        <p>✅ Never lose your progress</p>
                        <p>✅ Get verified ✓ badge on leaderboard</p>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={handleCreateAccount}
                    className="w-full bg-gradient-to-r from-accent to-primary hover:opacity-90"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Create Account
                  </Button>
                </Card>
              </>
            )}

            {/* Verified User */}
            {userTier === 'verified' && (
              <>
                <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <p className="font-bold text-sm">Verified account ✅</p>
                </div>

                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm">{user?.email}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username-edit">Display Name</Label>
                  <Input
                    id="username-edit"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter your username..."
                    maxLength={20}
                  />
                  <p className="text-xs text-muted-foreground">
                    3-20 characters • This appears on leaderboards
                  </p>
                </div>

                <Button
                  onClick={handleSaveSettings}
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
                >
                  Save Changes
                </Button>

                <div className="pt-6 border-t border-border">
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={() => setDeleteDialogOpen(true)}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete My Account
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    This action cannot be undone
                  </p>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Account Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete your account and remove all your data from our servers, including:
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>All your bathroom logs</li>
                <li>Your leaderboard entry</li>
                <li>Your account credentials</li>
              </ul>
              <p className="mt-3 font-semibold text-primary">You can rejoin anytime with the same email address if you change your mind.</p>
              <p className="mt-2 text-xs">You'll be signed out and we'll send you a confirmation email once deletion is complete (within 24 hours).</p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAccount}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete Everything
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
