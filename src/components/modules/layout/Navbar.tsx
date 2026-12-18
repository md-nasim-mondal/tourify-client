"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, User, Settings, LogOut, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";
import LogoutButton from "../auth/LogoutButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user: userInfo } = useUser();
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore Tours" },
    { href: "/destinations", label: "Destinations" },
    { href: "/planner", label: "Trip Planner" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const userMenu = userInfo
    ? [
        ...(userInfo.role === "TOURIST"
          ? [
              { href: "/dashboard/tourist", label: "Dashboard", icon: User },
              {
                href: "/dashboard/tourist/bookings",
                label: "My Bookings",
                icon: User,
              },
              {
                href: "/dashboard/tourist/wishlist",
                label: "Saved Tours",
                icon: Heart,
              },
            ]
          : []),
        ...(userInfo.role === "GUIDE"
          ? [
              { href: "/dashboard/guide", label: "Dashboard", icon: User },
              { href: "/dashboard/guide/listings", label: "My Listings", icon: User },
              { href: "/dashboard/guide/bookings", label: "Bookings", icon: User },
            ]
          : []),
        ...(userInfo.role === "ADMIN" || userInfo.role === "SUPER_ADMIN"
          ? [
              {
                href: "/dashboard/admin",
                label: "Admin Dashboard",
                icon: User,
              },
              { href: "/dashboard/admin/users", label: "Manage Users", icon: User },
              {
                href: "/dashboard/admin/listings",
                label: "Manage Listings",
                icon: User,
              },
              {
                href: "/dashboard/admin/bookings",
                label: "Manage Bookings",
                icon: User,
              },
            ]
          : []),
        { href: "/dashboard/profile/me", label: "Profile", icon: Settings },
      ]
    : [];

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <MapPin className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              Tourify
            </span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            {userInfo?.role === "TOURIST" && (
              <Link
                href="/dashboard/tourist/wishlist"
                aria-label="Saved tours"
                className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-primary"
              >
                <Heart className="h-4 w-4" />
              </Link>
            )}

            {!userInfo ? (
              <>
                <Link
                  href="/register"
                  className="text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  Become a Guide
                </Link>
                <Button asChild variant="outline" size="sm">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/register">Sign Up</Link>
                </Button>
              </>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-9 w-9 rounded-full ring-1 ring-border"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={userInfo.photo} alt={userInfo.name} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {userInfo.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{userInfo.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {userInfo.email}
                      </p>
                      <span className="w-fit rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                        {userInfo.role.replace("_", " ")}
                      </span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {userMenu.map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        href={item.href}
                        className="flex cursor-pointer items-center gap-2"
                      >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <div className="flex cursor-pointer items-center text-red-600 focus:bg-red-50 focus:text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      <LogoutButton />
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          <button
            className="p-2 text-muted-foreground hover:text-primary lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="border-t border-border py-4 lg:hidden">
            <div className="space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-border pt-3">
                {!userInfo ? (
                  <div className="flex gap-2">
                    <Button asChild variant="outline" className="flex-1">
                      <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                        Login
                      </Link>
                    </Button>
                    <Button asChild className="flex-1">
                      <Link
                        href="/register"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Sign Up
                      </Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {userMenu.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block py-1.5 text-sm text-muted-foreground hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                    <div className="pt-2">
                      <LogoutButton />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
