import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience and professional journey of Hedwig Adityas.",
};

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
