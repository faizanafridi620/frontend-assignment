import "./App.css";
import SideBar from "./components/SideBar";
import SummaryCards from "./components/SummaryCards";
import Header from "./components/Header";
import { workItems, today, client, peopleMap } from "./utils/data";
import { useState } from "react";
import { useEffect } from "react";
import AttentionSection from "./components/AttentionSection";
import { useMemo } from "react";
import WorkFilters from "./components/WorkFilters";
import WorkLists from "./components/WorkLists";

function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("");

  const TEST_STATE = "normal"; // "normal", "empty", "overloaded"

const displayItems = useMemo(() => {
  if (TEST_STATE === "empty") return [];

  if (TEST_STATE === "overloaded") {
    return Array.from({ length: 5 }, (_, copyIndex) =>
      workItems.map((item) => ({
        ...item,
        id: `${item.id}-${copyIndex + 1}`,
      }))
    ).flat();
  }

  return workItems;
}, []);

  const filteredItems = useMemo(() => {
    return displayItems.filter((item) => {
      const statusMatch = !selectedStatus || item.status === selectedStatus;
      const priorityMatch =
        !selectedPriority || item.priority === selectedPriority;

      return statusMatch && priorityMatch;
    });
  }, [selectedStatus, selectedPriority, displayItems]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);

    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <>
      <div className="app-layout">
        <SideBar clients={client} />

        <main className="main">
          <Header isDark={isDark} toggleTheme={toggleTheme} />

          <section className="page-head">
            <p className="eyebrow">Production overview</p>

            <h1>
              All work<span>.</span>
            </h1>

            <p className="subtitle">
              {workItems.length} jobs across {client.length} clients
            </p>
          </section>

          <section className="overview-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">At a glance</p>
                <h2>Work overview</h2>
              </div>
            </div>

            <SummaryCards items={displayItems} today={today} />
            <AttentionSection
              items={displayItems}
              today={today}
              peopleMap={peopleMap}
            />
          </section>
          <section className="mt-10">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Production tracker</p>
                <h2 className="text-2xl font-semibold">All jobs</h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Review all production jobs and their current status.
                </p>
              </div>

              <span className="text-sm text-[var(--muted)]">
                Showing {filteredItems.length} of {displayItems.length} jobs
              </span>
            </div>
            <WorkFilters
              status={selectedStatus}
              setStatus={setSelectedStatus}
              priority={selectedPriority}
              setPriority={setSelectedPriority}
              onReset={() => {
                setSelectedStatus("");
                setSelectedPriority("");
              }}
            />

            <WorkLists
              items={filteredItems}
              today={today}
              peopleMap={peopleMap}
            />
          </section>
        </main>
      </div>
    </>
  );
}

export default App;
