"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { useBrandedToast } from "./ToastProvider";

const MOCK_COMPANY = {
  id: "mock-company-1",
  slug: "techcrop",
  name: "TechCrop",
  loo_url: "https://example.com/logo.png",
  branding_colours: {
    primary: "#0c1e56",
    secondary: "#9fb8cf",
  },
  website_uri: "https://techcrop.com",
  contact_email: "contact@techcrop.com ",
};

export default function TechCorp({
  recordIdFromURL,
}: {
  recordIdFromURL: string | null;
}) {
  const { slug } = useParams();
  const [loading, setLoading] = useState(false);
  const [assessmentResults, setAssessmentResults] = useState<any>(null);

  const { showSuccess, showError } = useBrandedToast();

  // use company branded colours from MOCK_COMPANY.branding_colours
  const primaryColor = MOCK_COMPANY.branding_colours.primary;
  const secondaryColor = MOCK_COMPANY.branding_colours.secondary;

  const brandStyles = useMemo(
    () => ({
      mainGradient: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
      subtleGradient: `linear-gradient(135deg, ${primaryColor}20 0%, ${secondaryColor}15 100%)`,
      hoverGradient: `linear-gradient(135deg, ${primaryColor}20 0%, ${secondaryColor}20 100%)`,
    }),
    [primaryColor, secondaryColor],
  );

  (useEffect(() => {
    setLoading(false);
  }),
    []);
}
