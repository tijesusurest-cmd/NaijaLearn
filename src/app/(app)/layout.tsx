"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  Award,
  UserCircle,
  BarChart3,
  LogOut,
  Home,
  Shield,
  Trophy,
  Book,
  Mic,
} from "lucide-react";
import Logo from "@/components/logo";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { getAuth, signOut } from "firebase/auth";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // const { user, isUserLoading } = useUser();
  const router = useRouter();
  const auth = getAuth();

  // MOCK USER - To bypass login for development
  const isUserLoading = false;
  const user = {
    uid: 'mock-user-id',
    displayName: 'Dev User',
    email: 'dev@example.com',
    photoURL: 'https://picsum.photos/seed/1/100/100',
  };


  // useEffect(() => {
  //   if (!isUserLoading && !user) {
  //     router.push('/login');
  //   }
  // }, [isUserLoading, user, router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };
  
  if (isUserLoading || !user) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="p-4 border-b">
          <Skeleton className="h-8 w-32" />
        </header>
        <div className="flex-1 p-6">
          <Skeleton className="h-full w-full" />
        </div>
         <div className="p-4 border-t md:hidden">
          <div className="flex justify-around">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { href: "/dashboard", label: "Learn", icon: Home },
    { href: "/lexicon", label: "Lexicon", icon: Book },
    { href: "/practice", label: "Practice", icon: Mic },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/achievements", label: "Badges", icon: Award },
    { href: "/profile", label: "Profile", icon: UserCircle },
  ];

  return (
     <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
        </main>
        <footer className="sticky bottom-0 w-full bg-background border-t md:hidden">
            <nav className="flex justify-around items-center h-16">
                {menuItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link href={item.href} key={item.href} className="relative flex flex-col items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                            <item.icon className={cn("h-6 w-6", isActive && "text-primary")} />
                            <span className={cn("text-xs mt-1", isActive && "text-primary font-semibold")}>{item.label}</span>
                             {isActive && (
                                <motion.div
                                    layoutId="active-nav-indicator"
                                    className="absolute -bottom-1 h-1 w-8 rounded-full bg-primary"
                                />
                            )}
                        </Link>
                    )
                })}
            </nav>
        </footer>
     </div>
  );
}
