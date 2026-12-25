// import { ResumeButton } from "@/components/ui/resume-button";
import { ThemeToggleButton } from "@/components/ui/ThemeToggleButton";
import { SnowToggle } from "@/features/snow";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconHome,
} from "@tabler/icons-react";
import { LINKEDIN_URL, GITHUB_URL, X_URL } from "@/lib/url";

export const NavbarLinks = [
  {
    title: "Home",
    icon: (
      <IconHome />
    ),
    href: "/",
  },
  {
    title: "LinkedIn",
    icon: (
      <IconBrandLinkedin />
    ),
    href: LINKEDIN_URL,
  },
  {
    title: "Twitter",
    icon: (
      <IconBrandX />
    ),
    href: X_URL,
  },
  {
    title: "GitHub",
    icon: (
      <IconBrandGithub />
    ),
    href: GITHUB_URL,
  },
  //{
    //title: "CV",
    //icon: <ResumeButton />,
  //},
  {
    title: "Snow",
    icon: <SnowToggle />,
  },
  {
    title: "Change Theme",
    icon: <ThemeToggleButton />,
    className: "[@media(min-width:1216px)_and_(min-height:843px)]:hidden",
  },
];
