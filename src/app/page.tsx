"use client";

import { useState } from "react";
import ComicIssueIntro from "@/components/v2/ComicIssueIntro";
import ComicHeader from "@/components/v2/ComicHeader";
import HeroChapter from "@/components/v2/HeroChapter";
import OriginChapter from "@/components/v2/OriginChapter";
import ArsenalChapter from "@/components/v2/ArsenalChapter";
import EducationCertsChapter from "@/components/v2/EducationCertsChapter";
import MissionsChapter from "@/components/v2/MissionsChapter";
import HobbiesChapter from "@/components/v2/HobbiesChapter";
import SignalFooterChapter from "@/components/v2/SignalFooterChapter";
import Footer from "@/components/v2/Footer";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="relative w-full min-h-screen">
      {/* Spider-Man Web & Title Intro */}
      {!introDone && <ComicIssueIntro onComplete={() => setIntroDone(true)} />}

      {/* Sticky Comic Masthead */}
      <ComicHeader />

      {/* Scroll-Driven Graphic Novel Storytelling Flow */}
      <main>
        <HeroChapter />
        <OriginChapter />
        <ArsenalChapter />
        <EducationCertsChapter />
        <MissionsChapter />
        <HobbiesChapter />
        <SignalFooterChapter />
      </main>

      {/* Professional Footer */}
      <Footer />
    </div>
  );
}
