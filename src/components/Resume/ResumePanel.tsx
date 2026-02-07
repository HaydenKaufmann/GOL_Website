import { useState } from "react";
import { IntroContent } from "./IntroContent";
import { WriteupsContent } from "./WriteupsContent";
import { ResumeContent } from "./ResumeContent";
import "./Resume.css";

type TabId = "intro" | "writeups" | "resume";

/** Tabbed resume panel (intro, writeups, resume content). */
export function ResumePanel() {
  const [activeTab, setActiveTab] = useState<TabId>("intro");

  const panelId =
    activeTab === "intro"
      ? "resume-panel-intro"
      : activeTab === "writeups"
        ? "resume-panel-writeups"
        : "resume-panel-resume";
  const tabLabelId =
    activeTab === "intro"
      ? "tab-intro"
      : activeTab === "writeups"
        ? "tab-writeups"
        : "tab-resume";

  const renderContent = () => {
    switch (activeTab) {
      case "intro":
        return <IntroContent />;
      case "writeups":
        return <WriteupsContent />;
      case "resume":
        return <ResumeContent />;
    }
  };

  return (
    <section
      className="resume-tab"
      role="region"
      aria-label="Content"
    >
      <div className="resume-tab__tabs" role="tablist" aria-label="Content tabs">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "intro"}
          aria-controls="resume-panel-intro"
          id="tab-intro"
          className={`resume-tab__tab ${activeTab === "intro" ? "resume-tab__tab--active" : ""}`}
          onClick={() => setActiveTab("intro")}
        >
          Intro
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "writeups"}
          aria-controls="resume-panel-writeups"
          id="tab-writeups"
          className={`resume-tab__tab ${activeTab === "writeups" ? "resume-tab__tab--active" : ""}`}
          onClick={() => setActiveTab("writeups")}
        >
          Write-ups
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "resume"}
          aria-controls="resume-panel-resume"
          id="tab-resume"
          className={`resume-tab__tab ${activeTab === "resume" ? "resume-tab__tab--active" : ""}`}
          onClick={() => setActiveTab("resume")}
        >
          Resume
        </button>
      </div>
      <div className="resume-tab__paper">
        <div
          className="resume-tab__inner"
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabLabelId}
        >
          {renderContent()}
        </div>
      </div>
    </section>
  );
}
