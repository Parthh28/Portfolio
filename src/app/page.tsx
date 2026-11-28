"use client";

import { useState } from "react";
import ComicIssueIntro from "@/components/ComicIssueIntro";
import ComicHeader from "@/components/ComicHeader";
import HeroChapter from "@/components/HeroChapter";
import OriginChapter from "@/components/OriginChapter";
import ArsenalChapter from "@/components/ArsenalChapter";
import EducationCertsChapter from "@/components/EducationCertsChapter";
import MissionsChapter from "@/components/MissionsChapter";
import HobbiesChapter from "@/components/HobbiesChapter";
import SignalFooterChapter from "@/components/SignalFooterChapter";
import Footer from "@/components/Footer";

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
