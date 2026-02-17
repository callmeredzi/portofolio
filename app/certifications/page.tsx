"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const certifications = [
  {
    id: "1",
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-ASA-123456",
    description: "Demonstrated expertise in designing distributed systems and deploying secure, robust applications on AWS technologies.",
    badge: "Professional",
  },
  {
    id: "2",
    name: "Google Cloud Professional Cloud Architect",
    issuer: "Google Cloud",
    date: "2023",
    credentialId: "GCP-PCA-789012",
    description: "Verified ability to design, develop, and manage robust, secure, scalable, and highly available solutions on Google Cloud.",
    badge: "Professional",
  },
  {
    id: "3",
    name: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta",
    date: "2022",
    credentialId: "META-FE-345678",
    description: "Comprehensive training in React, JavaScript, UI/UX design, and version control for front-end development.",
    badge: "Certificate",
  },
  {
    id: "4",
    name: "Microsoft Certified: Azure Developer Associate",
    issuer: "Microsoft",
    date: "2022",
    credentialId: "AZ-204-901234",
    description: "Validated expertise in cloud development, Azure SDK, and implementing Azure security solutions.",
    badge: "Associate",
  },
  {
    id: "5",
    name: "TOEFL iBT",
    issuer: "ETS",
    date: "2021",
    credentialId: "Score: 105",
    description: "English language proficiency certification with excellent scores in reading, writing, listening, and speaking.",
    badge: "Language",
  },
  {
    id: "6",
    name: "Certified ScrumMaster® (CSM®)",
    issuer: "Scrum Alliance",
    date: "2021",
    credentialId: "CSM-567890",
    description: "Agile project management certification demonstrating knowledge of Scrum framework and agile methodologies.",
    badge: "Agile",
  },
];

export default function CertificationsPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Certifications
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Professional certifications and credentials earned throughout my career.
          </p>
        </div>

        {/* Certification Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{cert.name}</CardTitle>
                      <CardDescription className="text-base font-medium text-gray-700 dark:text-gray-300">
                        {cert.issuer}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="inline-flex items-center rounded-full bg-red-500/10 border border-red-500/30 px-3 py-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {cert.badge}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-gray-200 dark:bg-white/10 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                      {cert.date}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {cert.description}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                      />
                    </svg>
                    <span>ID: {cert.credentialId}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
