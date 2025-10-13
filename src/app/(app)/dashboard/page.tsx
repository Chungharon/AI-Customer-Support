"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { trpc } from "@/trpc/client";

type SeniorId = "margaret" | "robert" | "dorothy" | "frank" | "helen";

type Senior = {
  id: SeniorId;
  name: string;
  initial: string;
  location: string;
  age: number;
  lastContact: string;
  duration: string;
  wellness: {
    scoreText: string;
    level: "good" | "warning" | "urgent";
  };
};

export default function DashboardPage() {
  const { data: session } = trpc.auth.session.useQuery();
  const displayName = (session as any)?.user?.name || (session as any)?.user?.email || "Account";
  const initials = (displayName || "")
    .split(" ")
    .map((p: string) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  // <!-- Header -->
  const router = useRouter();
  const seniors: Senior[] = useMemo(
    () => [
      {
        id: "margaret",
        name: "Margaret Johnson",
        initial: "M",
        location: "Chicago, IL",
        age: 78,
        lastContact: "Today 2:15 PM",
        duration: "15 min",
        wellness: { scoreText: "Wellness: 8.4/10", level: "good" },
      },
      {
        id: "robert",
        name: "Robert Chen",
        initial: "R",
        location: "Boston, MA",
        age: 82,
        lastContact: "Yesterday 4:30 PM",
        duration: "12 min",
        wellness: { scoreText: "Wellness: 6.8/10", level: "warning" },
      },
      {
        id: "dorothy",
        name: "Dorothy Williams",
        initial: "D",
        location: "Portland, OR",
        age: 78,
        lastContact: "Today 9:45 AM",
        duration: "18 min",
        wellness: { scoreText: "Wellness: 9.1/10", level: "good" },
      },
      {
        id: "frank",
        name: "Frank Martinez",
        initial: "F",
        location: "Phoenix, AZ",
        age: 85,
        lastContact: "2 days ago",
        duration: "6 min",
        wellness: { scoreText: "Wellness: 4.2/10", level: "urgent" },
      },
      {
        id: "helen",
        name: "Helen Davis",
        initial: "H",
        location: "Seattle, WA",
        age: 74,
        lastContact: "Today 11:20 AM",
        duration: "14 min",
        wellness: { scoreText: "Wellness: 7.9/10", level: "good" },
      },
    ],
    []
  );

  const [selectedSeniorId, setSelectedSeniorId] = useState<SeniorId>("margaret");
  const selectedSenior = seniors.find((s) => s.id === selectedSeniorId)!;

  const [takeaways, setTakeaways] = useState(
    [
      { label: "Coordinate prescription refill", checked: true },
      { label: "Confirm transport for appointment", checked: false },
      { label: "Encourage continued gardening", checked: true },
      { label: "Follow up on granddaughter's visit", checked: false },
    ] as { label: string; checked: boolean }[]
  );

  function openProfilePage(mode: "new" | "edit", seniorId?: SeniorId) {
    try {
      localStorage.setItem("profileMode", mode);
      if (seniorId) localStorage.setItem("selectedSenior", seniorId);
    } catch {}
    router.push("/seniors/profile");
  }

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon" />
            <span style={{ fontFamily: "Georgia, serif" }}>June</span>
          </div>
          <ul className="nav-menu">
            <li>
              <a href="#dashboard" className="nav-link active">
                Dashboard
              </a>
            </li>
            <li>
              <Link href="/seniors" className="nav-link">
                Seniors
              </Link>
            </li>
            <li>
              <a href="#alerts" className="nav-link">
                Alerts
              </a>
            </li>
            <li>
              <a href="#settings" className="nav-link">
                Settings
              </a>
            </li>
          </ul>
          <div className="user-menu">
            <span style={{ color: "var(--text-gray)", fontSize: "0.9rem" }}>
              {displayName}
            </span>
            <div className="user-avatar">{initials}</div>
          </div>
        </div>
      </header>

      <div className="main-container">
        {/* Left Panel - Seniors List */}
        <div className="seniors-panel">
          <div className="panel-header">
            <h2 className="panel-title">Your Seniors</h2>
            <button
              className="btn btn-primary"
              style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}
              onClick={() => openProfilePage("new")}
            >
              + Add New
            </button>
          </div>

          <div className="seniors-grid">
            {seniors.map((s) => (
              <div
                key={s.id}
                className={`senior-card ${selectedSeniorId === s.id ? "active" : ""}`}
                onClick={() => setSelectedSeniorId(s.id)}
              >
                <div className="senior-card-header">
                  <div className="senior-avatar">{s.initial}</div>
                  <div className="senior-name">{s.name}</div>
                </div>
                <div className="senior-details">
                  <p>
                    <strong>Age:</strong> {s.age}
                  </p>
                  <p>
                    <strong>Last Contact:</strong> {s.lastContact}
                  </p>
                  <p>
                    <strong>Duration:</strong> {s.duration}
                  </p>
                  <div className="wellness-score">
                    <div className={`wellness-indicator wellness-${s.wellness.level}`} />
                    <span className="wellness-text">{s.wellness.scoreText}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="main-content">
          {/* Senior Header */}
          <div className="content-header">
            <div className="senior-header">
              <div className="senior-photo">{selectedSenior.initial}</div>
              <div className="senior-details">
                <h1>{selectedSenior.name}</h1>
                <p>
                  <strong>Age:</strong> {selectedSenior.age} • <strong>Location:</strong> {selectedSenior.location}
                </p>
                <p>
                  <strong>Languages:</strong> English • <strong>Living:</strong> Independent
                </p>
                <div className="last-call-status">
                  <div className="call-status-icon status-good" />
                  <span>
                    Last call: Today 2:15 PM (15 min conversation)
                  </span>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button
                className="btn btn-secondary"
                onClick={() => openProfilePage("edit", selectedSenior?.id)}
              >
                ✏️ Edit Profile
              </button>
              <button className="btn btn-primary">📞 Contact</button>
            </div>
          </div>

          {/* Current Alerts */}
          <div className="panel">
            <h3>Current Alerts</h3>
            <div className="alerts-list">
              <div className="alert-item alert-warning">
                <h5>Prescription Refill Due</h5>
                <p>Lisinopril prescription expires in 3 days. Pharmacy contacted.</p>
                <div className="alert-action">Mark as resolved</div>
              </div>

              <div className="alert-item alert-urgent">
                <h5>Doctor Appointment Tomorrow</h5>
                <p>
                  Dr. Smith at 2:30 PM. Transportation arranged with senior shuttle service.
                </p>
                <div className="alert-action">Confirm details</div>
              </div>
            </div>
          </div>

          {/* Weekly AI Insights */}
          <div className="summary-card" style={{ marginTop: "2rem" }}>
            <h3>🤖 Weekly AI Insights</h3>
            <p className="summary-text">
              Overall, Margaret has had an excellent week with consistent medication
              adherence and improved sleep patterns. Her mood has been notably positive,
              especially when discussing her garden and family. She's been more active
              physically, which correlates with better sleep quality. The upcoming doctor's
              appointment has been properly coordinated, and her prescription refill alert is
              being managed proactively. Continue encouraging her gardening activities as they
              provide significant emotional benefit.
            </p>

            <h4 style={{ marginBottom: "1rem", color: "var(--text-dark)" }}>
              Key Actions This Week:
            </h4>
            <div className="key-takeaways">
              {takeaways.map((t, i) => (
                <div key={t.label} className="takeaway-item">
                  <div
                    className={`takeaway-checkbox ${t.checked ? "checked" : ""}`}
                    onClick={() =>
                      setTakeaways((prev) => {
                        const next = [...prev];
                        next[i] = { ...next[i], checked: !next[i].checked };
                        return next;
                      })
                    }
                  />
                  <span>{t.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Trends & Metrics */}
          <div className="panel" style={{ marginTop: "2rem" }}>
            <h3>Weekly Trends & Metrics</h3>
            <div className="trends-grid">
              <div className="trend-card">
                <div className="trend-icon sleep">💤</div>
                <div className="trend-value">7.2h</div>
                <div className="trend-label">Avg Sleep</div>
                <div className="trend-change trend-up">↗ +0.5h vs last week</div>
              </div>

              <div className="trend-card">
                <div className="trend-icon meals">🍽️</div>
                <div className="trend-value">95%</div>
                <div className="trend-label">Meals</div>
                <div className="trend-change trend-stable">→ Consistent</div>
              </div>

              <div className="trend-card">
                <div className="trend-icon meds">💊</div>
                <div className="trend-value">100%</div>
                <div className="trend-label">Medications</div>
                <div className="trend-change trend-stable">→ Perfect adherence</div>
              </div>

              <div className="trend-card">
                <div className="trend-icon mood">😊</div>
                <div className="trend-value">8.4/10</div>
                <div className="trend-label">Mood</div>
                <div className="trend-change trend-up">↗ +0.7 vs last week</div>
              </div>

              <div className="trend-card">
                <div className="trend-icon" style={{ background: "#e0e7ff" }}>
                  🚶
                </div>
                <div className="trend-value">4.2k</div>
                <div className="trend-label">Steps/Day</div>
                <div className="trend-change trend-up">↗ +300 vs last week</div>
              </div>

              <div className="trend-card">
                <div className="trend-icon" style={{ background: "#fef7cd" }}>
                  📞
                </div>
                <div className="trend-value">14</div>
                <div className="trend-label">Calls This Week</div>
                <div className="trend-change trend-stable">→ 2 calls/day avg</div>
              </div>
            </div>
          </div>

          {/* Recent Call History */}
          <div className="panel" style={{ marginTop: "2rem" }}>
            <h3>Recent Call History</h3>
            <div className="call-timeline">
              <div className="call-entry">
                <div className="call-time">Today 2:15 PM</div>
                <div className="call-details">
                  <h5>Daily Check-in ✅</h5>
                  <p>
                    Discussed her rose garden progress and upcoming visit from granddaughter.
                    Mood was cheerful and energetic. Mentioned she's been sleeping better since
                    adjusting room temperature.
                  </p>
                  <div className="call-duration">
                    Duration: 15 minutes • Topics: Gardening, Family, Sleep
                  </div>
                </div>
              </div>

              <div className="call-entry">
                <div className="call-time">Yesterday 9:30 AM</div>
                <div className="call-details">
                  <h5>Medication Reminder ✅</h5>
                  <p>
                    Confirmed morning medications taken. Discussed mild headache from previous
                    day - resolved with hydration. Reminded about doctor's appointment next week.
                  </p>
                  <div className="call-duration">Duration: 8 minutes • Topics: Health, Medications</div>
                </div>
              </div>

              <div className="call-entry">
                <div className="call-time">Oct 15 6:45 PM</div>
                <div className="call-details">
                  <h5>Evening Chat ✅</h5>
                  <p>
                    Long conversation about her late husband's favorite recipes. June helped her
                    find the ingredients for pot roast online. Emotional but positive conversation.
                  </p>
                  <div className="call-duration">Duration: 22 minutes • Topics: Cooking, Memory, Grief</div>
                </div>
              </div>

              <div className="call-entry">
                <div className="call-time">Oct 15 11:20 AM</div>
                <div className="call-details">
                  <h5>Grocery Planning ✅</h5>
                  <p>
                    Planned weekly grocery list together. Helped schedule delivery for Thursday.
                    Discussed dietary preferences and new recipe ideas.
                  </p>
                  <div className="call-duration">Duration: 12 minutes • Topics: Meal Planning, Shopping</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}