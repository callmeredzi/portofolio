import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Professional certifications and achievements of Hedwig Adityas.",
};

export default function CertificationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
