import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education",
  description: "Educational background and academic journey of Hedwig Adityas.",
};

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
