import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Database,
  Eye,
  FileCheck2,
  Gauge,
  GraduationCap,
  IndianRupee,
  Info,
  Landmark,
  Languages,
  Layers,
  LockKeyhole,
  Map,
  MapPinned,
  MessageSquare,
  Network,
  Phone,
  Route,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Target,
  User,
  Users,
  WifiOff,
  X,
} from "lucide-react";

// Adjust these arrays during rehearsal to change every role view at once.
const dpiSources = [
  { label: "APAAR", detail: "Learner ID", icon: BadgeCheck },
  { label: "DigiLocker", detail: "Verified credentials", icon: FileCheck2 },
  { label: "Beckn", detail: "Opportunity discovery", icon: Network },
  { label: "NSQF", detail: "Skills taxonomy", icon: Layers },
];

const lakshmi = {
  id: "lakshmi",
  name: "Lakshmi R.",
  apaarId: "4892 1176 3048",
  district: "Tiruchirappalli, Tamil Nadu",
  background:
    "B.A. Economics graduate, non-STEM, first-generation graduate, unemployed for 8 months.",
  counselorNote:
    "Hard case for pathway discovery, degree skills are real but not obvious to the learner.",
  expectedMonthlyIncome: "Rs 11,000",
  credentials: [
    { title: "B.A. Economics", year: "2025", source: "DigiLocker" },
    { title: "Class 12, Commerce stream", year: "2022", source: "DigiLocker" },
    {
      title: "Basic digital literacy certificate",
      year: "2024",
      source: "DigiLocker",
    },
  ],
  matchedSkills: [
    "basic numeracy",
    "spreadsheet confidence",
    "market awareness",
    "customer communication",
    "records handling",
  ],
};

const students = [
  {
    ...lakshmi,
    pinned: true,
    attention: "Needs direction",
    stream: "Arts",
    readiness: 72,
    lastSeen: "Today",
  },
  {
    id: "arun",
    name: "Arun K.",
    district: "Madurai, Tamil Nadu",
    stream: "Engineering",
    attention: "Interview prep",
    readiness: 81,
    lastSeen: "Yesterday",
  },
  {
    id: "nisha",
    name: "Nisha P.",
    district: "Salem, Tamil Nadu",
    stream: "Commerce",
    attention: "Credential gap",
    readiness: 63,
    lastSeen: "2 days ago",
  },
  {
    id: "muthu",
    name: "Muthu S.",
    district: "Thanjavur, Tamil Nadu",
    stream: "Vocational",
    attention: "Apprenticeship match",
    readiness: 77,
    lastSeen: "3 days ago",
  },
  {
    id: "farah",
    name: "Farah B.",
    district: "Coimbatore, Tamil Nadu",
    stream: "Science",
    attention: "High confidence",
    readiness: 88,
    lastSeen: "This week",
  },
  {
    id: "meena",
    name: "Meena V.",
    district: "Tirunelveli, Tamil Nadu",
    stream: "Arts",
    attention: "Low confidence",
    readiness: 58,
    lastSeen: "This week",
  },
];

const pathways = [
  {
    id: "bfsi",
    name: "BFSI Operations Associate",
    match: 91,
    wageDelta: "1.8x",
    demand: "High, 240 open roles within 40km",
    topUp: "6-week BFSI operations certificate",
    timeToJob: "8 to 10 weeks",
    saturation: "Low saturation, 9 learners currently targeting this pathway",
    nextStep: "Enroll in the short BFSI operations certificate",
    friendlyWhy:
      "Your economics degree and digital literacy fit banking operations work, with strong openings near you.",
    why: [
      "Her economics degree maps to finance, records, and customer workflow skills.",
      "NSQF matching shows she is missing only one practical BFSI credential.",
      "Beckn opportunity signals show strong demand in Tiruchirappalli and nearby branches.",
      "This route avoids the crowded generic Data Analyst queue while preserving wage upside.",
    ],
    opportunities: [
      "Customer operations trainee, private bank service center",
      "Loan documentation assistant, NBFC partner",
      "KYC operations associate, district processing desk",
    ],
  },
  {
    id: "dataops",
    name: "Data Operations Coordinator",
    match: 86,
    wageDelta: "1.6x",
    demand: "Medium-high, 132 open roles within 40km",
    topUp: "4-week spreadsheet and MIS reporting bootcamp",
    timeToJob: "6 to 9 weeks",
    saturation: "Moderate saturation, demand still supports new entrants",
    nextStep: "Complete MIS reporting practice tasks",
    friendlyWhy:
      "Your commerce background and digital certificate can convert into entry-level reporting support.",
    why: [
      "Her Class 12 commerce stream and economics coursework align with data cleaning and reporting.",
      "NSQF matched core digital skills, with a targeted gap in spreadsheet automation.",
      "Employer demand is real, but DISHA avoids labeling this as generic Data Analyst work.",
      "The pathway is narrower, clearer, and less crowded for a first job.",
    ],
    opportunities: [
      "MIS assistant, local logistics operator",
      "Back-office data coordinator, education services firm",
      "Operations reporting trainee, district employer network",
    ],
  },
  {
    id: "field",
    name: "Government Scheme Field Coordinator",
    match: 82,
    wageDelta: "1.5x",
    demand: "Steady, 96 roles and internships within 40km",
    topUp: "2-week beneficiary data and field protocol module",
    timeToJob: "4 to 7 weeks",
    saturation: "Low saturation, strong fit for local-language outreach",
    nextStep: "Attend the field protocol orientation",
    friendlyWhy:
      "Your economics background helps you understand benefits, records, and household finance needs.",
    why: [
      "Her first-generation learner background can support empathetic beneficiary conversations.",
      "Economics coursework maps to public scheme eligibility and basic household finance.",
      "DigiLocker credentials establish eligibility without manual document collection.",
      "Live opportunities show district program partners need trained coordinators.",
    ],
    opportunities: [
      "District livelihood program coordinator intern",
      "Financial inclusion field associate",
      "Skill mission outreach coordinator",
    ],
  },
];

const antiHerding = {
  crowdedPath: "Data Analyst",
  targetCount: 34,
  supportedDemand: 12,
  diversifiedPath: "BFSI Operations",
  explanation:
    "The engine keeps the counselor focused on Lakshmi while also checking cohort-level saturation, so one popular career does not absorb every learner.",
};

const conversationPrompts = [
  "Ask Lakshmi which work setting feels easier to enter first, bank branch, office desk, or field visit.",
  "Explain that BFSI operations is not a fallback, it is a demand-backed pathway from her economics degree.",
  "Agree on one top-up credential and one employer conversation for this week.",
];

const educatorByStream = {
  Engineering: {
    cohort: "Final-year engineering cohort",
    readiness: 76,
    gap: "Applied cloud tools, workplace communication, manufacturing QA basics",
    module: "Add a 20-hour applied cloud and QA bridge module",
    credentials: [
      { label: "Cloud fundamentals", value: 64 },
      { label: "Production QA basics", value: 49 },
      { label: "Interview evidence portfolio", value: 42 },
    ],
    distribution: [18, 33, 31, 18],
  },
  Arts: {
    cohort: "B.A. and B.Sc. non-STEM cohort",
    readiness: 61,
    gap: "Digital tools, BFSI basics, public service workflow literacy",
    module: "Add a 6-week BFSI operations and MIS bridge module",
    credentials: [
      { label: "Spreadsheet and MIS", value: 72 },
      { label: "BFSI operations", value: 68 },
      { label: "Customer communication", value: 51 },
    ],
    distribution: [30, 34, 24, 12],
  },
  Science: {
    cohort: "Science cohort",
    readiness: 69,
    gap: "Lab documentation, healthcare operations, digital reporting",
    module: "Add healthcare operations and documentation practicum",
    credentials: [
      { label: "Healthcare documentation", value: 58 },
      { label: "Digital reporting", value: 46 },
      { label: "Safety protocol", value: 39 },
    ],
    distribution: [24, 31, 30, 15],
  },
  Commerce: {
    cohort: "B.Com and commerce cohort",
    readiness: 73,
    gap: "BFSI tools, GST workflows, customer operations",
    module: "Add a BFSI, GST, and loan documentation sprint",
    credentials: [
      { label: "Loan documentation", value: 63 },
      { label: "GST workflow basics", value: 44 },
      { label: "CRM usage", value: 37 },
    ],
    distribution: [16, 29, 38, 17],
  },
  Vocational: {
    cohort: "Vocational and ITI cohort",
    readiness: 78,
    gap: "Digital logbooks, safety proof, apprenticeship evidence",
    module: "Add a digital worklog and safety evidence module",
    credentials: [
      { label: "Digital logbook", value: 52 },
      { label: "Safety proof", value: 47 },
      { label: "Apprenticeship records", value: 33 },
    ],
    distribution: [12, 24, 41, 23],
  },
};

const heatmapRegions = ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem"];
const heatmapSectors = [
  "BFSI",
  "Manufacturing",
  "Healthcare",
  "IT services",
  "Green energy",
];

const heatmap = {
  BFSI: [
    { status: "Balanced", intensity: 2, note: "Demand steady" },
    { status: "Shortage", intensity: 4, note: "Ops roles rising" },
    { status: "Shortage", intensity: 3, note: "Branch hiring" },
    { status: "Shortage", intensity: 4, note: "240 local roles" },
    { status: "Balanced", intensity: 2, note: "Healthy supply" },
  ],
  Manufacturing: [
    { status: "Balanced", intensity: 2, note: "QA demand stable" },
    { status: "Shortage", intensity: 3, note: "Supplier roles" },
    { status: "Surplus", intensity: 1, note: "Training supply high" },
    { status: "Balanced", intensity: 2, note: "Apprentice fit" },
    { status: "Shortage", intensity: 3, note: "CNC demand" },
  ],
  Healthcare: [
    { status: "Shortage", intensity: 3, note: "Coordinator demand" },
    { status: "Balanced", intensity: 2, note: "Moderate openings" },
    { status: "Shortage", intensity: 4, note: "Patient desk roles" },
    { status: "Balanced", intensity: 2, note: "Good fit" },
    { status: "Surplus", intensity: 1, note: "Training oversupply" },
  ],
  "IT services": [
    { status: "Surplus", intensity: 1, note: "Generic analyst crowding" },
    { status: "Balanced", intensity: 2, note: "Support roles" },
    { status: "Surplus", intensity: 1, note: "Entry crowding" },
    { status: "Surplus", intensity: 1, note: "High learner volume" },
    { status: "Balanced", intensity: 2, note: "Niche support" },
  ],
  "Green energy": [
    { status: "Emerging", intensity: 2, note: "Solar admin roles" },
    { status: "Shortage", intensity: 4, note: "Field ops rising" },
    { status: "Balanced", intensity: 2, note: "Installer support" },
    { status: "Emerging", intensity: 2, note: "Scheme operations" },
    { status: "Shortage", intensity: 3, note: "Maintenance desk" },
  ],
};

const priorityOptions = [
  "Non-STEM employment",
  "Women first-job entry",
  "District BFSI roles",
  "Avoid generic analyst crowding",
];

const tamilLabels = {
  title: "என் அடுத்த வேலைப் பாதை",
  profile: "சரிபார்க்கப்பட்ட சுயவிவரம்",
  bestFit: "சிறந்த பொருத்தம்",
  why: "ஏன் இது?",
  next: "அடுத்த படி",
  start: "தொடங்கு",
  counselor: "ஆலோசகருடன் பேசு",
};

const englishLabels = {
  title: "My next career steps",
  profile: "Verified profile",
  bestFit: "Best fit",
  why: "Why this?",
  next: "Next step",
  start: "Start",
  counselor: "Talk to counselor",
};

const roles = [
  { id: "counselor", label: "Career Counselor", icon: Users },
  { id: "learner", label: "Learner", icon: Smartphone },
  { id: "educator", label: "Educator", icon: GraduationCap },
  { id: "government", label: "Government Admin", icon: Landmark },
];

function SourceChip({ source, compact = false }) {
  const Icon = source.icon;
  return (
    <span className={`source-chip ${compact ? "compact" : ""}`}>
      <Icon size={compact ? 14 : 16} />
      <strong>{source.label}</strong>
      {!compact && <span>{source.detail}</span>}
    </span>
  );
}

function OfflineBadge({ label = "Offline-ready" }) {
  return (
    <span className="offline-badge">
      <WifiOff size={15} />
      {label}
    </span>
  );
}

function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="toast" role="status">
      <CheckCircle2 size={18} />
      <span>{message}</span>
      <button type="button" aria-label="Close message" onClick={onClose}>
        <X size={16} />
      </button>
    </div>
  );
}

function RoleSwitcher({ activeRole, onChange }) {
  return (
    <aside className="role-shell" aria-label="Demo navigation">
      <div className="role-kicker">Demo role switcher</div>
      <div className="role-switcher">
        {roles.map((role) => {
          const Icon = role.icon;
          const isActive = activeRole === role.id;
          return (
            <button
              type="button"
              key={role.id}
              className={`role-button ${isActive ? "active" : ""}`}
              onClick={() => onChange(role.id)}
              aria-pressed={isActive}
            >
              <Icon size={18} />
              <span>{role.label}</span>
            </button>
          );
        })}
      </div>
      <OfflineBadge />
    </aside>
  );
}

function DpiRail() {
  return (
    <div className="dpi-rail" aria-label="DPI integration">
      {dpiSources.map((source) => (
        <SourceChip key={source.label} source={source} />
      ))}
    </div>
  );
}

function App() {
  const [activeRole, setActiveRole] = useState("counselor");
  const [selectedStudentId, setSelectedStudentId] = useState("lakshmi");
  const [selectedPathway, setSelectedPathway] = useState(pathways[0].id);
  const [query, setQuery] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const [overrideNote, setOverrideNote] = useState(
    "Discuss BFSI Operations first, then compare with Data Operations if Lakshmi prefers office work.",
  );
  const [opportunitiesOpen, setOpportunitiesOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState(0);
  const [language, setLanguage] = useState("english");
  const [educatorStream, setEducatorStream] = useState("Arts");
  const [modulePreview, setModulePreview] = useState(false);
  const [govPriority, setGovPriority] = useState(priorityOptions[0]);
  const [diversificationFloor, setDiversificationFloor] = useState(35);
  const [guardrailsApplied, setGuardrailsApplied] = useState(false);
  const [toast, setToast] = useState("");

  const selectedStudent =
    students.find((student) => student.id === selectedStudentId) ?? lakshmi;
  const currentPathway =
    pathways.find((pathway) => pathway.id === selectedPathway) ?? pathways[0];

  const filteredStudents = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return students;
    return students.filter((student) =>
      [student.name, student.district, student.stream, student.attention]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [query]);

  const showToast = (message) => {
    setToast(message);
  };

  return (
    <div className="app">
      <RoleSwitcher activeRole={activeRole} onChange={setActiveRole} />
      <main className="main">
        {activeRole === "counselor" && (
          <CounselorView
            filteredStudents={filteredStudents}
            query={query}
            setQuery={setQuery}
            selectedStudent={selectedStudent}
            selectedStudentId={selectedStudentId}
            setSelectedStudentId={setSelectedStudentId}
            selectedPathway={selectedPathway}
            setSelectedPathway={setSelectedPathway}
            currentPathway={currentPathway}
            noteOpen={noteOpen}
            setNoteOpen={setNoteOpen}
            overrideNote={overrideNote}
            setOverrideNote={setOverrideNote}
            opportunitiesOpen={opportunitiesOpen}
            setOpportunitiesOpen={setOpportunitiesOpen}
            selectedPrompt={selectedPrompt}
            setSelectedPrompt={setSelectedPrompt}
            setActiveRole={setActiveRole}
            showToast={showToast}
          />
        )}
        {activeRole === "learner" && (
          <LearnerView
            language={language}
            setLanguage={setLanguage}
            showToast={showToast}
          />
        )}
        {activeRole === "educator" && (
          <EducatorView
            educatorStream={educatorStream}
            setEducatorStream={setEducatorStream}
            modulePreview={modulePreview}
            setModulePreview={setModulePreview}
            showToast={showToast}
          />
        )}
        {activeRole === "government" && (
          <GovernmentView
            govPriority={govPriority}
            setGovPriority={setGovPriority}
            diversificationFloor={diversificationFloor}
            setDiversificationFloor={setDiversificationFloor}
            guardrailsApplied={guardrailsApplied}
            setGuardrailsApplied={setGuardrailsApplied}
            showToast={showToast}
          />
        )}
      </main>
      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}

function CounselorView({
  filteredStudents,
  query,
  setQuery,
  selectedStudent,
  selectedStudentId,
  setSelectedStudentId,
  selectedPathway,
  setSelectedPathway,
  currentPathway,
  noteOpen,
  setNoteOpen,
  overrideNote,
  setOverrideNote,
  opportunitiesOpen,
  setOpportunitiesOpen,
  selectedPrompt,
  setSelectedPrompt,
  setActiveRole,
  showToast,
}) {
  const lakshmiSelected = selectedStudentId === "lakshmi";

  return (
    <section className="view">
      <HeaderBand
        eyebrow="DISHA, Career Pathway Intelligence"
        title="Counselor dashboard"
        copy="A government-administered intelligence layer on existing DPI, translating verified credentials and live demand into explainable next-best steps."
        icon={Brain}
        right={<DpiRail />}
      />

      <div className="counselor-grid">
        <section className="panel student-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">Counselor</span>
              <h2>Revathi Narayanan</h2>
              <p>District Skill Centre, Tiruchirappalli</p>
            </div>
            <ShieldCheck size={26} />
          </div>
          <div className="stat-strip">
            <Stat label="Students assigned" value="812" icon={Users} />
            <Stat label="Need attention this week" value="47" icon={Bell} />
          </div>
          <label className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, district, stream"
            />
          </label>
          <div className="student-list">
            {filteredStudents.map((student) => (
              <button
                type="button"
                key={student.id}
                className={`student-row ${
                  selectedStudentId === student.id ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedStudentId(student.id);
                  if (student.id === "lakshmi") {
                    showToast("Lakshmi briefing opened");
                  } else {
                    showToast("Student summary opened for demo");
                  }
                }}
              >
                <span className="avatar">{student.name.charAt(0)}</span>
                <span className="student-copy">
                  <strong>
                    {student.name}
                    {student.pinned && <span className="pin">Pinned</span>}
                  </strong>
                  <small>
                    {student.stream}, {student.attention}
                  </small>
                </span>
                <span className="readiness">{student.readiness}%</span>
              </button>
            ))}
          </div>
        </section>

        <section className="briefing-stack">
          {!lakshmiSelected ? (
            <OtherStudentBrief
              student={selectedStudent}
              onReturn={() => {
                setSelectedStudentId("lakshmi");
                showToast("Returned to Lakshmi, the hero case");
              }}
            />
          ) : (
            <>
              <ProfileBriefing
                selectedPathway={selectedPathway}
                setSelectedPathway={setSelectedPathway}
                setNoteOpen={setNoteOpen}
                noteOpen={noteOpen}
                currentPathway={currentPathway}
                opportunitiesOpen={opportunitiesOpen}
                setOpportunitiesOpen={setOpportunitiesOpen}
                selectedPrompt={selectedPrompt}
                setSelectedPrompt={setSelectedPrompt}
                setActiveRole={setActiveRole}
                showToast={showToast}
              />
              {noteOpen && (
                <section className="panel note-panel">
                  <div className="panel-heading inline">
                    <div>
                      <span className="section-kicker">
                        Human-in-the-loop
                      </span>
                      <h3>Override or add counselor note</h3>
                      <p>AI assists, counselor decides.</p>
                    </div>
                    <button
                      type="button"
                      className="icon-button"
                      aria-label="Close note panel"
                      onClick={() => setNoteOpen(false)}
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <textarea
                    value={overrideNote}
                    onChange={(event) => setOverrideNote(event.target.value)}
                    rows={4}
                    aria-label="Counselor note"
                  />
                  <div className="action-row">
                    <button
                      type="button"
                      className="primary-button"
                      onClick={() => {
                        setNoteOpen(false);
                        showToast("Counselor note saved in demo state");
                      }}
                    >
                      <ClipboardCheck size={18} />
                      Save note
                    </button>
                    <button
                      type="button"
                      className="ghost-button"
                      onClick={() =>
                        setOverrideNote(
                          "Prioritize BFSI Operations, keep Data Operations as backup if Lakshmi prefers an office desk role.",
                        )
                      }
                    >
                      <Settings size={18} />
                      Use suggested note
                    </button>
                  </div>
                </section>
              )}
            </>
          )}
        </section>
      </div>
    </section>
  );
}

function HeaderBand({ eyebrow, title, copy, icon: Icon, right }) {
  return (
    <header className="header-band">
      <div className="header-left">
        <span className="eyebrow">
          <Icon size={18} />
          {eyebrow}
        </span>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
      {right && <div className="header-right">{right}</div>}
    </header>
  );
}

function Stat({ label, value, icon: Icon }) {
  return (
    <div className="stat">
      <Icon size={19} />
      <span>
        <strong>{value}</strong>
        <small>{label}</small>
      </span>
    </div>
  );
}

function OtherStudentBrief({ student, onReturn }) {
  return (
    <section className="panel empty-brief">
      <div className="profile-title-row">
        <span className="avatar large">{student.name.charAt(0)}</span>
        <div>
          <span className="section-kicker">Student summary</span>
          <h2>{student.name}</h2>
          <p>
            {student.district}, {student.stream}, readiness {student.readiness}%
          </p>
        </div>
      </div>
      <p>
        This click-through keeps the full responsible AI briefing focused on
        Lakshmi R., the non-STEM hard case for the hackathon story.
      </p>
      <button type="button" className="primary-button" onClick={onReturn}>
        Open Lakshmi briefing
        <ArrowRight size={18} />
      </button>
    </section>
  );
}

function ProfileBriefing({
  selectedPathway,
  setSelectedPathway,
  setNoteOpen,
  noteOpen,
  currentPathway,
  opportunitiesOpen,
  setOpportunitiesOpen,
  selectedPrompt,
  setSelectedPrompt,
  setActiveRole,
  showToast,
}) {
  return (
    <>
      <section className="panel briefing-panel">
        <div className="profile-title-row">
          <span className="avatar large">L</span>
          <div>
            <span className="section-kicker">Profile briefing</span>
            <h2>{lakshmi.name}</h2>
            <p>{lakshmi.background}</p>
          </div>
          <div className="profile-actions">
            <button
              type="button"
              className="ghost-button"
              onClick={() => {
                setOpportunitiesOpen((value) => !value);
                showToast("Opportunity matches toggled");
              }}
            >
              <Eye size={18} />
              {opportunitiesOpen ? "Hide matches" : "Show matches"}
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={() => setActiveRole("learner")}
            >
              <Phone size={18} />
              View learner phone
            </button>
          </div>
        </div>

        <div className="profile-grid">
          <div className="verified-card">
            <div className="mini-heading">
              <ShieldCheck size={20} />
              <span>Verified profile, auto-retrieved, no data entry</span>
            </div>
            <div className="id-card">
              <small>APAAR ID</small>
              <strong>{lakshmi.apaarId}</strong>
              <span>{lakshmi.district}</span>
            </div>
            <div className="credential-list">
              {lakshmi.credentials.map((credential) => (
                <span className="credential-chip" key={credential.title}>
                  <CheckCircle2 size={16} />
                  <span>
                    <strong>{credential.title}</strong>
                    <small>
                      {credential.year}, verified via {credential.source}
                    </small>
                  </span>
                </span>
              ))}
            </div>
            <div className="skill-cloud" aria-label="Matched skills">
              {lakshmi.matchedSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="anti-herding">
            <div className="alert-icon">
              <AlertTriangle size={24} />
            </div>
            <div>
              <span className="section-kicker">Aggregate-aware alert</span>
              <h3>Saturation risk avoided</h3>
              <p>
                {antiHerding.targetCount} of your students are currently
                targeting "{antiHerding.crowdedPath}". Regional demand supports
                about {antiHerding.supportedDemand}. DISHA diversified Lakshmi
                toward an equally strong, less saturated path:{" "}
                <strong>{antiHerding.diversifiedPath}</strong>.
              </p>
              <small>{antiHerding.explanation}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="pathway-grid" aria-label="Recommended pathways">
        {pathways.map((pathway) => (
          <article
            className={`pathway-card ${
              selectedPathway === pathway.id ? "active" : ""
            }`}
            key={pathway.id}
          >
            <button
              type="button"
              className="pathway-top"
              onClick={() => {
                setSelectedPathway(pathway.id);
                showToast(`${pathway.name} selected`);
              }}
            >
              <span>
                <small>Recommended pathway</small>
                <strong>{pathway.name}</strong>
              </span>
              <ChevronRight size={19} />
            </button>
            <div className="pathway-metrics">
              <Metric label="Match" value={`${pathway.match}%`} icon={Target} />
              <Metric
                label="Wage delta"
                value={pathway.wageDelta}
                icon={IndianRupee}
              />
            </div>
            <div className="detail-list">
              <p>
                <Briefcase size={16} />
                {pathway.demand}
              </p>
              <p>
                <BookOpen size={16} />
                Missing top-up: {pathway.topUp}
              </p>
              <p>
                <Gauge size={16} />
                Time to job: {pathway.timeToJob}
              </p>
              <p>
                <Activity size={16} />
                {pathway.saturation}
              </p>
            </div>
            <div className="explainability">
              <span className="mini-heading">
                <Info size={16} />
                Why this?
              </span>
              <ul>
                {pathway.why.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="panel counselor-actions">
        <div>
          <span className="section-kicker">Counselor conversation</span>
          <h3>Suggested talking points</h3>
        </div>
        <div className="prompt-list">
          {conversationPrompts.map((prompt, index) => (
            <button
              type="button"
              key={prompt}
              className={`prompt ${selectedPrompt === index ? "active" : ""}`}
              onClick={() => {
                setSelectedPrompt(index);
                showToast("Talking point selected");
              }}
            >
              <MessageSquare size={17} />
              {prompt}
            </button>
          ))}
        </div>
        {opportunitiesOpen && (
          <div className="opportunity-panel">
            <span className="section-kicker">Beckn opportunity matches</span>
            <h4>{currentPathway.name}</h4>
            <div className="opportunity-list">
              {currentPathway.opportunities.map((opportunity) => (
                <span key={opportunity}>
                  <Briefcase size={16} />
                  {opportunity}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="action-row">
          <button
            type="button"
            className="primary-button"
            onClick={() => setNoteOpen(!noteOpen)}
          >
            <MessageSquare size={18} />
            Override / Add note
          </button>
          <span className="assist-caption">AI assists, counselor decides.</span>
        </div>
      </section>
    </>
  );
}

function Metric({ label, value, icon: Icon }) {
  return (
    <span className="metric">
      <Icon size={17} />
      <span>
        <strong>{value}</strong>
        <small>{label}</small>
      </span>
    </span>
  );
}

function LearnerView({ language, setLanguage, showToast }) {
  const labels = language === "tamil" ? tamilLabels : englishLabels;

  return (
    <section className="view learner-stage">
      <HeaderBand
        eyebrow="Learner view"
        title="Lakshmi's phone experience"
        copy="A narrow, warm, low-literacy-first view with only the best-fit next steps, cached for offline use."
        icon={Smartphone}
        right={<DpiRail />}
      />

      <div className="phone-wrap">
        <div className="phone-frame" aria-label="Learner phone prototype">
          <div className="phone-status">
            <span>DISHA</span>
            <OfflineBadge label="Offline cached" />
          </div>
          <div className="language-toggle" aria-label="Language toggle">
            <button
              type="button"
              className={language === "english" ? "active" : ""}
              onClick={() => setLanguage("english")}
            >
              English
            </button>
            <button
              type="button"
              className={language === "tamil" ? "active" : ""}
              onClick={() => setLanguage("tamil")}
            >
              தமிழ்
            </button>
          </div>

          <section className="phone-hero">
            <span className="avatar large">L</span>
            <div>
              <h2>{labels.title}</h2>
              <p>Lakshmi R., Tiruchirappalli</p>
            </div>
          </section>

          <section className="phone-card">
            <div className="mini-heading">
              <ShieldCheck size={18} />
              <span>{labels.profile}</span>
            </div>
            <p>B.A. Economics, Class 12 Commerce, digital literacy</p>
            <div className="compact-chip-row">
              <SourceChip source={dpiSources[0]} compact />
              <SourceChip source={dpiSources[1]} compact />
            </div>
          </section>

          <section className="phone-pathways">
            {pathways.map((pathway, index) => (
              <article className="phone-card pathway-phone" key={pathway.id}>
                <div className="phone-rank">
                  <span>{index + 1}</span>
                  <strong>
                    {labels.bestFit}: {pathway.name}
                  </strong>
                </div>
                <p>
                  <strong>{labels.why}</strong> {pathway.friendlyWhy}
                </p>
                <div className="phone-metrics">
                  <span>{pathway.wageDelta} wage uplift</span>
                  <span>{pathway.timeToJob}</span>
                </div>
                <p>
                  <strong>{labels.next}</strong> {pathway.nextStep}
                </p>
                <button
                  type="button"
                  className="primary-button wide"
                  onClick={() => showToast(`${pathway.name} next step opened`)}
                >
                  {labels.start}
                  <ArrowRight size={18} />
                </button>
              </article>
            ))}
          </section>

          <button
            type="button"
            className="ghost-button wide"
            onClick={() => showToast("Counselor callback request shown")}
          >
            <Phone size={18} />
            {labels.counselor}
          </button>
        </div>
      </div>
    </section>
  );
}

function EducatorView({
  educatorStream,
  setEducatorStream,
  modulePreview,
  setModulePreview,
  showToast,
}) {
  const streamData = educatorByStream[educatorStream];
  const stages = ["Needs support", "Near ready", "Ready", "Employer ready"];

  return (
    <section className="view">
      <HeaderBand
        eyebrow="Educator view"
        title="Institutional demand alignment"
        copy="Cohort-level guidance for colleges and training providers, focused on curriculum gaps instead of individual learner records."
        icon={GraduationCap}
        right={<DpiRail />}
      />

      <div className="stream-tabs" aria-label="Cohort stream filter">
        {Object.keys(educatorByStream).map((stream) => (
          <button
            type="button"
            key={stream}
            className={educatorStream === stream ? "active" : ""}
            onClick={() => {
              setEducatorStream(stream);
              showToast(`${stream} cohort selected`);
            }}
          >
            {stream}
          </button>
        ))}
      </div>

      <div className="educator-grid">
        <section className="panel readiness-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">{streamData.cohort}</span>
              <h2>Cohort readiness summary</h2>
              <p>
                Readiness is estimated from verified credentials, NSQF skill
                mapping, and Beckn opportunity demand.
              </p>
            </div>
            <BarChart3 size={28} />
          </div>
          <div className="readiness-dial">
            <span style={{ "--value": `${streamData.readiness}%` }}>
              {streamData.readiness}%
            </span>
            <p>Placement-ready with one targeted bridge module</p>
          </div>
          <div className="distribution">
            {streamData.distribution.map((value, index) => (
              <div className="distribution-row" key={stages[index]}>
                <span>{stages[index]}</span>
                <div className="bar-track">
                  <i style={{ width: `${value}%` }} />
                </div>
                <strong>{value}%</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="panel gap-panel">
          <div className="mini-heading">
            <Target size={20} />
            <span>Curriculum-to-demand gap</span>
          </div>
          <h2>{streamData.gap}</h2>
          <p>
            Recommended action: {streamData.module}. This keeps a non-STEM
            pathway visible alongside technical streams.
          </p>
          <button
            type="button"
            className="primary-button"
            onClick={() => {
              setModulePreview((value) => !value);
              showToast("Bridge module preview toggled");
            }}
          >
            <BookOpen size={18} />
            {modulePreview ? "Hide module plan" : "Preview module plan"}
          </button>
          {modulePreview && (
            <div className="module-preview">
              <span>Week 1 to 2, digital tools and verified portfolio</span>
              <span>Week 3 to 4, sector workflow practice</span>
              <span>Week 5 to 6, employer tasks and mock interview</span>
            </div>
          )}
        </section>

        <section className="panel missing-panel">
          <div className="mini-heading">
            <ClipboardCheck size={20} />
            <span>Top missing credentials across cohort</span>
          </div>
          <div className="credential-bars">
            {streamData.credentials.map((credential) => (
              <div className="credential-bar" key={credential.label}>
                <div>
                  <strong>{credential.label}</strong>
                  <span>{credential.value}% of learners missing</span>
                </div>
                <div className="bar-track tall">
                  <i style={{ width: `${credential.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

function GovernmentView({
  govPriority,
  setGovPriority,
  diversificationFloor,
  setDiversificationFloor,
  guardrailsApplied,
  setGuardrailsApplied,
  showToast,
}) {
  return (
    <section className="view">
      <HeaderBand
        eyebrow="Government admin"
        title="Tamil Nadu pathway command view"
        copy="Government remains the system admin. Data stays under public control, consent-based through DEPA, while DISHA sets transparent guardrails."
        icon={Landmark}
        right={
          <div className="gov-chips">
            <span className="source-chip">
              <LockKeyhole size={16} />
              <strong>DEPA consent</strong>
              <span>Mock guardrail</span>
            </span>
            <OfflineBadge />
          </div>
        }
      />

      <div className="health-strip">
        <Stat label="Herding risk" value="Low" icon={Gauge} />
        <Stat label="Pathways diversified this month" value="12,400" icon={Route} />
        <Stat
          label="Emerging shortage"
          value="BFSI Ops, Coimbatore"
          icon={MapPinned}
        />
      </div>

      <div className="government-grid">
        <section className="panel heatmap-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">Supply-demand heatmap</span>
              <h2>Sectors x Tamil Nadu districts</h2>
              <p>
                Violet intensity shows shortage pressure. Soft pink shows
                surplus or herding risk without traffic-light colors.
              </p>
            </div>
            <Map size={30} />
          </div>
          <SupplyDemandHeatmap />
        </section>

        <section className="panel priority-panel">
          <div className="mini-heading">
            <SlidersHorizontal size={20} />
            <span>Recommendation guardrails</span>
          </div>
          <h2>State priorities respected by the engine</h2>
          <div className="priority-list">
            {priorityOptions.map((priority) => (
              <button
                type="button"
                key={priority}
                className={govPriority === priority ? "active" : ""}
                onClick={() => {
                  setGovPriority(priority);
                  showToast(`${priority} selected`);
                }}
              >
                {priority}
              </button>
            ))}
          </div>
          <label className="slider-block">
            <span>Diversification floor, {diversificationFloor}%</span>
            <input
              type="range"
              min="20"
              max="60"
              value={diversificationFloor}
              onChange={(event) =>
                setDiversificationFloor(Number(event.target.value))
              }
            />
          </label>
          <button
            type="button"
            className="primary-button wide"
            onClick={() => {
              setGuardrailsApplied(true);
              showToast("Government guardrails applied in demo");
            }}
          >
            <ShieldCheck size={18} />
            Apply guardrails
          </button>
          {guardrailsApplied && (
            <div className="guardrail-status">
              <Check size={17} />
              Active priority: {govPriority}. Minimum diversification enforced
              at {diversificationFloor}% across district recommendations.
            </div>
          )}
        </section>

        <section className="panel governance-copy">
          <div className="mini-heading">
            <Database size={20} />
            <span>Public infrastructure posture</span>
          </div>
          <p>
            DISHA does not create a new learner database. It reads verified
            credentials through consented DPI rails, maps skills to NSQF and NCO
            concepts, discovers opportunities through Beckn, and returns a
            transparent recommendation for human decision-making.
          </p>
          <button
            type="button"
            className="ghost-button"
            onClick={() => showToast("Policy briefing card prepared")}
          >
            <FileCheck2 size={18} />
            Prepare briefing card
          </button>
        </section>
      </div>
    </section>
  );
}

function SupplyDemandHeatmap() {
  return (
    <div className="heatmap" role="table" aria-label="Supply demand heatmap">
      <div className="heatmap-corner" />
      {heatmapRegions.map((region) => (
        <div className="heatmap-head" key={region} role="columnheader">
          {region}
        </div>
      ))}
      {heatmapSectors.map((sector) => (
        <div className="heatmap-row" key={sector} role="row">
          <div className="heatmap-sector" role="rowheader">
            {sector}
          </div>
          {heatmap[sector].map((cell, index) => (
            <button
              type="button"
              key={`${sector}-${heatmapRegions[index]}`}
              className={`heat-cell intensity-${cell.intensity} ${
                cell.status === "Surplus" ? "surplus" : ""
              }`}
              aria-label={`${sector} in ${heatmapRegions[index]}, ${cell.status}, ${cell.note}`}
              title={`${cell.status}, ${cell.note}`}
            >
              <strong>{cell.status}</strong>
              <span>{cell.note}</span>
            </button>
          ))}
        </div>
      ))}
      <div className="legend">
        <span className="legend-cell intensity-1" />
        <span>Surplus or herding risk</span>
        <span className="legend-cell intensity-2" />
        <span>Balanced</span>
        <span className="legend-cell intensity-4" />
        <span>Shortage pressure</span>
      </div>
    </div>
  );
}

export default App;
