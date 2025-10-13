"use client";

import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./styles.css";
import { trpc } from "@/trpc/client";

export default function SeniorProfilePage() {
  const router = useRouter();
  const { data: session } = trpc.auth.session.useQuery();
  const displayName = (session as any)?.user?.name || (session as any)?.user?.email || "Account";
  const initials = (displayName || "")
    .split(" ")
    .map((p: string) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Derive mode and selected senior id from localStorage (set by dashboard)
  const [mode, setMode] = React.useState<"new" | "edit">("new");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  useEffect(() => {
    try {
      const m = (localStorage.getItem("profileMode") as any) || "new";
      const id = localStorage.getItem("selectedSenior") || null;
      setMode(m === "edit" ? "edit" : "new");
      setSelectedId(id);
      // clear after read
      localStorage.removeItem("profileMode");
      localStorage.removeItem("selectedSenior");
    } catch {}
  }, []);

  // Prefill data if edit
  const { data: seniorDetails } = trpc.dashboard.getSeniorById.useQuery(
    { id: selectedId as string },
    { enabled: mode === "edit" && !!selectedId }
  );

  // Mutations
  const createSenior = trpc.dashboard.createSenior.useMutation({
    onSuccess: () => router.push("/dashboard"),
  });
  const updateSenior = trpc.dashboard.updateSenior.useMutation({
    onSuccess: () => router.push("/dashboard"),
  });
  const deleteSenior = trpc.dashboard.deleteSenior.useMutation({
    onSuccess: () => router.push("/dashboard"),
  });

  // Handlers
  function saveProfile(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const form = document.getElementById("profileForm") as HTMLFormElement | null;
    if (!form) return;
    const fd = new FormData(form);

    // Minimal mapping to API fields
    const payload = {
      name: `${fd.get("firstName") || ""} ${fd.get("lastName") || ""}`.trim(),
      location: `${fd.get("city") || ""}, ${fd.get("state") || ""}`.trim(),
      wellnessScore: undefined as number | undefined,
      languages: (fd.get("languages") as string) || undefined,
      livingStatus: (fd.get("livingArrangement") as string) || undefined,
      age: undefined as number | undefined,
    };

    if (mode === "edit" && selectedId) {
      updateSenior.mutate({ id: selectedId, ...payload });
    } else {
      createSenior.mutate(payload);
    }
  }

  function cancelProfile() {
    router.push("/dashboard");
  }

  function handleDelete() {
    if (!selectedId) return;
    if (confirm("Are you sure you want to delete this profile?")) {
      deleteSenior.mutate({ id: selectedId });
    }
  }

  // Simple hydration for edit mode (fill a few fields)
  useEffect(() => {
    if (mode !== "edit" || !seniorDetails?.senior) return;
    const form = document.getElementById("profileForm") as HTMLFormElement | null;
    if (!form) return;
    const s: any = seniorDetails.senior;
    const [firstName, ...lastParts] = (s.name || "").split(" ");
    const lastName = lastParts.join(" ");
    (form.querySelector("#firstName") as HTMLInputElement).value = firstName || "";
    (form.querySelector("#lastName") as HTMLInputElement).value = lastName || "";
    (form.querySelector("#city") as HTMLInputElement).value = (s.location || "").split(", ")[0] || "";
    (form.querySelector("#state") as HTMLInputElement).value = (s.location || "").split(", ")[1]?.trim() || "";
  }, [mode, seniorDetails]);

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon"></div>
            <span style={{ fontFamily: "Georgia, serif" }}>June</span>
          </div>
          <ul className="nav-menu">
            <li>
              <Link href="/dashboard" className="nav-link">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/seniors" className="nav-link active">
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
        {/* Page Header */}
        <div className="page-header">
          <div className="page-title">
            <a href="#" className="back-button" onClick={(e) => { e.preventDefault(); router.push("/dashboard"); }}>
              ←
            </a>
            <h1 id="pageTitle">{mode === "edit" ? "Edit Profile" : "Add New Senior"}</h1>
          </div>
          <div className="header-actions">
            <button type="button" className="btn btn-secondary" onClick={cancelProfile}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" onClick={saveProfile}>
              💾 Save Profile
            </button>
          </div>
        </div>

        {/* Profile Form */}
        <form className="form-container" id="profileForm" onSubmit={(e) => { e.preventDefault(); saveProfile(e); }}>
          {/* Basic Information */}
          <div className="form-section">
            <h2 className="section-title">👤 Basic Information</h2>
            <div className="profile-photo-section">
              <div className="profile-photo" id="profilePhoto">
                <span id="photoInitials"></span>
                <div className="photo-upload-btn">📷</div>
              </div>
              <div>
                <p style={{ color: "var(--text-gray)", marginBottom: "0.5rem" }}>Profile Photo</p>
                <input type="file" id="photoUpload" accept="image/*" style={{ display: "none" }} />
                <button type="button" className="btn btn-secondary" onClick={() => (document.getElementById("photoUpload") as HTMLInputElement)?.click()}>
                  Upload Photo
                </button>
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="firstName" className="form-label required">
                  First Name
                </label>
                <input type="text" id="firstName" name="firstName" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="lastName" className="form-label required">
                  Last Name
                </label>
                <input type="text" id="lastName" name="lastName" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="dateOfBirth" className="form-label required">
                  Date of Birth
                </label>
                <input type="date" id="dateOfBirth" name="dateOfBirth" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="gender" className="form-label">
                  Gender
                </label>
                <select id="gender" name="gender" className="form-select">
                  <option value="">Select Gender</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="form-section">
            <h2 className="section-title">📞 Contact Information</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="phone" className="form-label required">
                  Primary Phone
                </label>
                <input type="tel" id="phone" name="phone" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input type="email" id="email" name="email" className="form-input" />
              </div>
              <div className="form-group full-width">
                <label htmlFor="address" className="form-label required">
                  Address
                </label>
                <input type="text" id="address" name="address" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="city" className="form-label required">
                  City
                </label>
                <input type="text" id="city" name="city" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="state" className="form-label required">
                  State
                </label>
                <input type="text" id="state" name="state" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="zipCode" className="form-label required">
                  ZIP Code
                </label>
                <input type="text" id="zipCode" name="zipCode" className="form-input" required />
              </div>
            </div>
          </div>

          {/* Living Situation */}
          <div className="form-section">
            <h2 className="section-title">🏠 Living Situation</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="livingArrangement" className="form-label">
                  Living Arrangement
                </label>
                <select id="livingArrangement" name="livingArrangement" className="form-select">
                  <option value="">Select Arrangement</option>
                  <option value="independent">Independent Living</option>
                  <option value="assisted">Assisted Living</option>
                  <option value="family">Lives with Family</option>
                  <option value="nursing-home">Nursing Home</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="languages" className="form-label">
                  Primary Language
                </label>
                <select id="languages" name="languages" className="form-select">
                  <option value="">Select Language</option>
                  <option value="english">English</option>
                  <option value="spanish">Spanish</option>
                  <option value="french">French</option>
                  <option value="german">German</option>
                  <option value="chinese">Chinese</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group full-width">
                <label htmlFor="careProvider" className="form-label">
                  Care Provider/Facility
                </label>
                <input type="text" id="careProvider" name="careProvider" className="form-input" placeholder="Name of facility or primary care provider" />
              </div>
            </div>
          </div>

          {/* Medical Information */}
          <div className="form-section">
            <h2 className="section-title">⚕️ Medical Information</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="primaryDoctor" className="form-label">
                  Primary Doctor
                </label>
                <input type="text" id="primaryDoctor" name="primaryDoctor" className="form-input" placeholder="Dr. Smith" />
              </div>
              <div className="form-group">
                <label htmlFor="doctorPhone" className="form-label">
                  Doctor's Phone
                </label>
                <input type="tel" id="doctorPhone" name="doctorPhone" className="form-input" />
              </div>
              <div className="form-group full-width">
                <label className="form-label">Medical Conditions</label>
                <div id="medicalConditionsList"></div>
                <div className="add-condition-btn" onClick={() => addCondition()}>+ Add Another Condition</div>
              </div>
            </div>
          </div>

          {/* Medications */}
          <div className="form-section">
            <h2 className="section-title">💊 Current Medications</h2>
            <div className="form-group full-width">
              <div id="medicationsList"></div>
              <div className="add-medication-btn" onClick={() => addMedication()}>+ Add Another Medication</div>
            </div>
          </div>

          {/* Preferences & Notes */}
          <div className="form-section">
            <h2 className="section-title">💭 Preferences & Care Notes</h2>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Preferred Call Times</label>
                <div className="form-checkbox-group">
                  <div className="checkbox-item">
                    <input type="checkbox" id="morning" name="callTimes[]" value="morning" />
                    <label htmlFor="morning">Morning (8-12 PM)</label>
                  </div>
                  <div className="checkbox-item">
                    <input type="checkbox" id="afternoon" name="callTimes[]" value="afternoon" />
                    <label htmlFor="afternoon">Afternoon (12-6 PM)</label>
                  </div>
                  <div className="checkbox-item">
                    <input type="checkbox" id="evening" name="callTimes[]" value="evening" />
                    <label htmlFor="evening">Evening (6-10 PM)</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="callFrequency" className="form-label">
                  Call Frequency
                </label>
                <select id="callFrequency" name="callFrequency" className="form-select">
                  <option value="">Select Frequency</option>
                  <option value="daily">Daily</option>
                  <option value="twice-daily">Twice Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="as-needed">As Needed</option>
                </select>
              </div>
              <div className="form-group full-width">
                <label htmlFor="interests" className="form-label">
                  Interests & Hobbies
                </label>
                <textarea id="interests" name="interests" className="form-textarea" placeholder="Gardening, cooking, reading, family activities, etc..."></textarea>
              </div>
              <div className="form-group full-width">
                <label htmlFor="careNotes" className="form-label">
                  Special Care Instructions
                </label>
                <textarea id="careNotes" name="careNotes" className="form-textarea" placeholder="Any special instructions, concerns, or notes for care providers..."></textarea>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <div className="action-left">
              {mode === "edit" && (
                <button type="button" className="btn btn-danger" id="deleteBtn" onClick={handleDelete}>
                  🗑️ Delete Profile
                </button>
              )}
            </div>
            <div className="action-right">
              <button type="button" className="btn btn-secondary" onClick={cancelProfile}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" onClick={saveProfile}>
                💾 Save Profile
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

// Dynamic form list handlers (simplified, client-side only)
function addCondition() {
  const container = document.getElementById("medicalConditionsList");
  if (!container) return;
  const count = container.querySelectorAll(".condition-entry").length + 1;
  const wrapper = document.createElement("div");
  wrapper.className = "condition-entry";
  wrapper.innerHTML = `
  <div class="condition-header">
    <h4>Condition ${count}</h4>
    <button type="button" class="remove-condition-btn">×</button>
  </div>
  <div class="form-grid">
    <div class="form-group">
      <label class="form-label">Condition</label>
      <select name="conditionName[]" class="form-select condition-select">
        <option value="">Select Condition</option>
        <option value="hypertension">Hypertension (High Blood Pressure)</option>
        <option value="diabetes-type1">Diabetes Type 1</option>
        <option value="diabetes-type2">Diabetes Type 2</option>
        <option value="arthritis">Arthritis</option>
        <option value="osteoarthritis">Osteoarthritis</option>
        <option value="rheumatoid-arthritis">Rheumatoid Arthritis</option>
        <option value="heart-disease">Heart Disease</option>
        <option value="stroke">Stroke</option>
        <option value="copd">COPD</option>
        <option value="asthma">Asthma</option>
        <option value="dementia">Dementia</option>
        <option value="alzheimers">Alzheimer's Disease</option>
        <option value="parkinsons">Parkinson's Disease</option>
        <option value="osteoporosis">Osteoporosis</option>
        <option value="depression">Depression</option>
        <option value="anxiety">Anxiety</option>
        <option value="high-cholesterol">High Cholesterol</option>
        <option value="kidney-disease">Chronic Kidney Disease</option>
        <option value="liver-disease">Liver Disease</option>
        <option value="thyroid">Thyroid Disorder</option>
        <option value="cancer">Cancer</option>
        <option value="vision-problems">Vision Problems</option>
        <option value="hearing-loss">Hearing Loss</option>
        <option value="allergies">Allergies</option>
        <option value="custom">Other (Specify)</option>
      </select>
    </div>
    <div class="form-group custom-condition-group" style="display: none;">
      <label class="form-label">Custom Condition</label>
      <input type="text" name="customCondition[]" class="form-input" placeholder="Enter condition name" />
    </div>
    <div class="form-group">
      <label class="form-label">Status</label>
      <select name="conditionStatus[]" class="form-select">
        <option value="">Select Status</option>
        <option value="controlled">Well Controlled</option>
        <option value="managed">Managed</option>
        <option value="uncontrolled">Uncontrolled</option>
        <option value="mild">Mild</option>
        <option value="moderate">Moderate</option>
        <option value="severe">Severe</option>
        <option value="history">History of</option>
      </select>
    </div>
    <div class="form-group full-width">
      <label class="form-label">Notes</label>
      <input type="text" name="conditionNotes[]" class="form-input" placeholder="Additional details, symptoms, or important information" />
    </div>
  </div>`;
  container.appendChild(wrapper);
  wrapper.querySelector(".remove-condition-btn")?.addEventListener("click", () => wrapper.remove());
  const select = wrapper.querySelector(".condition-select") as HTMLSelectElement | null;
  const customGroup = wrapper.querySelector(".custom-condition-group") as HTMLDivElement | null;
  select?.addEventListener("change", () => {
    if (!customGroup) return;
    if (select.value === "custom") customGroup.style.display = "block";
    else { customGroup.style.display = "none"; const input = customGroup.querySelector("input") as HTMLInputElement | null; if (input) input.value = ""; }
  });
}

function addMedication() {
  const container = document.getElementById("medicationsList");
  if (!container) return;
  const count = container.querySelectorAll(".medication-entry").length + 1;
  const wrapper = document.createElement("div");
  wrapper.className = "medication-entry";
  wrapper.innerHTML = `
  <div class="medication-header">
    <h4>Medication ${count}</h4>
    <button type="button" class="remove-medication-btn">×</button>
  </div>
  <div class="form-grid">
    <div class="form-group">
      <label class="form-label">Medication Name</label>
      <input type="text" name="medicationName[]" class="form-input" placeholder="e.g., Lisinopril" />
    </div>
    <div class="form-group">
      <label class="form-label">Dosage</label>
      <input type="text" name="medicationDosage[]" class="form-input" placeholder="e.g., 10mg" />
    </div>
    <div class="form-group">
      <label class="form-label">Time Taken</label>
      <select name="medicationTime[]" class="form-select">
        <option value="">Select Time</option>
        <option value="morning">Morning</option>
        <option value="noon">Noon</option>
        <option value="afternoon">Afternoon</option>
        <option value="evening">Evening</option>
        <option value="bedtime">Bedtime</option>
        <option value="with-meals">With Meals</option>
        <option value="as-needed">As Needed</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Frequency</label>
      <select name="medicationFrequency[]" class="form-select">
        <option value="">Select Frequency</option>
        <option value="daily">Daily</option>
        <option value="twice-daily">Twice Daily</option>
        <option value="three-times-daily">Three Times Daily</option>
        <option value="weekly">Weekly</option>
        <option value="as-needed">As Needed</option>
        <option value="other">Other</option>
      </select>
    </div>
    <div class="form-group full-width">
      <label class="form-label">Special Instructions</label>
      <input type="text" name="medicationNotes[]" class="form-input" placeholder="e.g., Take with food, avoid alcohol" />
    </div>
  </div>`;
  container.appendChild(wrapper);
  wrapper.querySelector(".remove-medication-btn")?.addEventListener("click", () => wrapper.remove());
}
