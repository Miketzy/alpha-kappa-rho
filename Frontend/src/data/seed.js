// Seed data for the Alpha Kappa Rho — Davao Grand Council admin dashboard.
// Loaded into localStorage on first run; edits persist there. Reset via Settings.

export const ORG = {
  name: "Alpha Kappa Rho",
  org: "AKRHO International",
  council: "Davao Grand Council",
  tagline: "Honor • Integrity • Dignity",
  charter: "Humanitarian Service Fraternity (1973) & Sorority (1975), Inc.",
  founded: "1973",
  location: "Davao City, Philippines",
};

export const members = [
  { id: "m-001", name: "Juan Miguel Santos", alias: "Tigreng", batch: "2015", status: "active", position: "Grand Chancellor", course: "BS Civil Engineering", email: "jm.santos@akr.ph", phone: "0917 555 0101", joined: "2015-06-12", address: "Buhangin, Davao City" },
  { id: "m-002", name: "Carlo Dominguez", alias: "Bantay", batch: "2016", status: "active", position: "Vice Grand Chancellor", course: "BS Accountancy", email: "carlo.d@akr.ph", phone: "0917 555 0102", joined: "2016-01-20", address: "Matina, Davao City" },
  { id: "m-003", name: "Rafael Villanueva", alias: "Haring", batch: "2016", status: "active", position: "Secretary", course: "BS Information Technology", email: "rafael.v@akr.ph", phone: "0917 555 0103", joined: "2016-08-03", address: "Toril, Davao City" },
  { id: "m-004", name: "Mark Anthony Reyes", alias: "Bagsik", batch: "2014", status: "active", position: "Treasurer", course: "BS Business Admin", email: "mark.reyes@akr.ph", phone: "0917 555 0104", joined: "2014-09-15", address: "Bajada, Davao City" },
  { id: "m-005", name: "Emmanuel Cruz", alias: "Yelo", batch: "2017", status: "active", position: "Auditor", course: "BS Nursing", email: "emman.cruz@akr.ph", phone: "0917 555 0105", joined: "2017-02-11", address: "Mintal, Davao City" },
  { id: "m-006", name: "Joshua Fernandez", alias: "Kidlat", batch: "2018", status: "active", position: "P.R.O.", course: "AB Communication", email: "josh.f@akr.ph", phone: "0917 555 0106", joined: "2018-07-22", address: "Ecoland, Davao City" },
  { id: "m-007", name: "Ryan Christopher Lim", alias: "Bagwis", batch: "2018", status: "active", position: "Sergeant-at-Arms", course: "BS Criminology", email: "ryan.lim@akr.ph", phone: "0917 555 0107", joined: "2018-11-30", address: "Sasa, Davao City" },
  { id: "m-008", name: "Paolo Gutierrez", alias: "Tala", batch: "2019", status: "active", position: "Member", course: "BS Architecture", email: "paolo.g@akr.ph", phone: "0917 555 0108", joined: "2019-03-18", address: "Catalunan, Davao City" },
  { id: "m-009", name: "Nathaniel Bautista", alias: "Sigwa", batch: "2019", status: "active", position: "Member", course: "BS Mechanical Eng", email: "nathan.b@akr.ph", phone: "0917 555 0109", joined: "2019-06-05", address: "Agdao, Davao City" },
  { id: "m-010", name: "Angelo Mendoza", alias: "Ulap", batch: "2020", status: "active", position: "Member", course: "BS Psychology", email: "angelo.m@akr.ph", phone: "0917 555 0110", joined: "2020-01-27", address: "Panacan, Davao City" },
  { id: "m-011", name: "Kevin Torres", alias: "Alon", batch: "2020", status: "active", position: "Member", course: "BS Computer Science", email: "kevin.t@akr.ph", phone: "0917 555 0111", joined: "2020-09-14", address: "Maa, Davao City" },
  { id: "m-012", name: "Francis Aquino", alias: "Baha", batch: "2021", status: "active", position: "Member", course: "BS Marine Transportation", email: "francis.a@akr.ph", phone: "0917 555 0112", joined: "2021-02-08", address: "Bunawan, Davao City" },
  { id: "m-013", name: "Daniel Ramos", alias: "Bulkan", batch: "2021", status: "pending", position: "Neophyte", course: "BS Electrical Eng", email: "daniel.r@akr.ph", phone: "0917 555 0113", joined: "2021-10-19", address: "Calinan, Davao City" },
  { id: "m-014", name: "Christian Navarro", alias: "Init", batch: "2022", status: "pending", position: "Neophyte", course: "BS Pharmacy", email: "chris.n@akr.ph", phone: "0917 555 0114", joined: "2022-03-25", address: "Cabantian, Davao City" },
  { id: "m-015", name: "Gabriel Salvador", alias: "Bagyo", batch: "2013", status: "alumni", position: "Adviser", course: "Doctor of Medicine", email: "gabriel.s@akr.ph", phone: "0917 555 0115", joined: "2013-05-30", address: "Lanang, Davao City" },
  { id: "m-016", name: "Vincent Castro", alias: "Lawin", batch: "2012", status: "alumni", position: "Adviser", course: "Juris Doctor", email: "vincent.c@akr.ph", phone: "0917 555 0116", joined: "2012-08-11", address: "Obrero, Davao City" },
  { id: "m-017", name: "Adrian Flores", alias: "Tadhana", batch: "2017", status: "inactive", position: "Member", course: "BS Tourism", email: "adrian.f@akr.ph", phone: "0917 555 0117", joined: "2017-07-09", address: "Mandug, Davao City" },
  { id: "m-018", name: "Leonardo Pascual", alias: "Gabi", batch: "2019", status: "active", position: "Member", course: "BS Agriculture", email: "leo.p@akr.ph", phone: "0917 555 0118", joined: "2019-12-01", address: "Tugbok, Davao City" },
  { id: "m-019", name: "Miguel Ocampo", alias: "Araw", batch: "2020", status: "active", position: "Member", course: "BS Hospitality Mgt", email: "miguel.o@akr.ph", phone: "0917 555 0119", joined: "2020-06-16", address: "Talomo, Davao City" },
  { id: "m-020", name: "Sebastian Rivera", alias: "Bituin", batch: "2021", status: "active", position: "Member", course: "BS Political Science", email: "seb.r@akr.ph", phone: "0917 555 0120", joined: "2021-11-23", address: "Bangkal, Davao City" },
  { id: "m-021", name: "Joseph Aguilar", alias: "Yagit", batch: "2015", status: "inactive", position: "Member", course: "BS Fisheries", email: "joseph.a@akr.ph", phone: "0917 555 0121", joined: "2015-04-02", address: "Bago Aplaya, Davao City" },
  { id: "m-022", name: "Patrick Domingo", alias: "Silakbo", batch: "2022", status: "pending", position: "Neophyte", course: "BS Medical Tech", email: "patrick.d@akr.ph", phone: "0917 555 0122", joined: "2022-08-30", address: "Ma-a, Davao City" },
  { id: "m-023", name: "Dominic Guzman", alias: "Alab", batch: "2018", status: "active", position: "Member", course: "BS Accountancy", email: "dominic.g@akr.ph", phone: "0917 555 0123", joined: "2018-05-14", address: "Ubalde, Davao City" },
  { id: "m-024", name: "Isaiah Morales", alias: "Ningas", batch: "2014", status: "suspended", position: "Member", course: "BS Entrepreneurship", email: "isaiah.m@akr.ph", phone: "0917 555 0124", joined: "2014-10-28", address: "Piapi, Davao City" },
];

export const events = [
  { id: "e-001", title: "48th Founding Anniversary", type: "Anniversary", date: "2026-09-15", time: "18:00", venue: "Grand Regal Hotel, Lanang", status: "upcoming", capacity: 200, registered: 156, description: "Grand anniversary celebration with fellowship dinner and awarding of loyalty pins." },
  { id: "e-002", title: "Monthly General Assembly", type: "Meeting", date: "2026-09-05", time: "15:00", venue: "AKR Davao Chapter House", status: "upcoming", capacity: 60, registered: 42, description: "Regular monthly assembly — reports, planning, and open forum." },
  { id: "e-003", title: "Brigada Eskwela Volunteer Drive", type: "Community", date: "2026-08-30", time: "07:00", venue: "Bangkal Elementary School", status: "upcoming", capacity: 50, registered: 38, description: "School repainting and classroom repair outreach." },
  { id: "e-004", title: "Bloodletting Program", type: "Community", date: "2026-08-12", time: "08:00", venue: "SM City Davao Atrium", status: "completed", capacity: 100, registered: 87, description: "Partnership with Red Cross Davao — 87 successful donors." },
  { id: "e-005", title: "Leadership Training Seminar", type: "Training", date: "2026-07-26", time: "09:00", venue: "Ateneo de Davao University", status: "completed", capacity: 45, registered: 45, description: "Officer development and parliamentary procedure workshop." },
  { id: "e-006", title: "Inter-Council Basketball Cup", type: "Sports", date: "2026-07-10", time: "13:00", venue: "Almendras Gym", status: "completed", capacity: 80, registered: 64, description: "Friendly tournament among Mindanao ground councils." },
  { id: "e-007", title: "Feeding Program — Boston St. Kids", type: "Community", date: "2026-06-21", time: "10:00", venue: "Boston, Davao City", status: "completed", capacity: 40, registered: 33, description: "Feeding for 120 street children with health kit distribution." },
  { id: "e-008", title: "Rites & Initiation Ceremony", type: "Ceremony", date: "2026-10-04", time: "16:00", venue: "AKR Davao Chapter House", status: "upcoming", capacity: 30, registered: 8, description: "Formal initiation of the 2026 neophyte batch." },
  { id: "e-009", title: "Fellowship Night", type: "Social", date: "2026-06-01", time: "19:00", venue: "Jack's Ridge, Matina", status: "cancelled", capacity: 70, registered: 51, description: "Postponed due to weather advisory." },
];

export const announcements = [
  { id: "a-001", title: "Anniversary Ticket Sales Now Open", body: "Tickets for the 48th Founding Anniversary are now available. Coordinate with your batch representative. Early-bird rate ends September 1.", author: "Joshua Fernandez", role: "P.R.O.", date: "2026-08-22", priority: "high", category: "Events", pinned: true },
  { id: "a-002", title: "Dues Collection for Q3 2026", body: "Reminder to all active brods: Q3 dues (₱1,500) are due on or before September 5. Settle with the Treasurer or via the official GCash number.", author: "Mark Anthony Reyes", role: "Treasurer", date: "2026-08-20", priority: "high", category: "Finance", pinned: true },
  { id: "a-003", title: "Call for Brigada Eskwela Volunteers", body: "We need 50 volunteers for the Bangkal Elementary outreach on August 30. Sign up in the Events tab. Breakfast and lunch will be provided.", author: "Rafael Villanueva", role: "Secretary", date: "2026-08-18", priority: "normal", category: "Community", pinned: false },
  { id: "a-004", title: "New Chapter House Guidelines", body: "Please observe the updated house rules effective September 1. Full document circulated in the official group chat.", author: "Juan Miguel Santos", role: "Grand Chancellor", date: "2026-08-15", priority: "normal", category: "General", pinned: false },
  { id: "a-005", title: "Congratulations, Bloodletting Donors!", body: "Salamat sa 87 brods and volunteers na nag-donate ng dugo last August 12. You helped save lives. Mabuhay ang AKRHO!", author: "Joshua Fernandez", role: "P.R.O.", date: "2026-08-13", priority: "low", category: "Community", pinned: false },
  { id: "a-006", title: "Neophyte Orientation Schedule", body: "The 2026 neophyte batch orientation is set for September 20. Attendance is mandatory. Bring valid ID and medical clearance.", author: "Ryan Christopher Lim", role: "Sergeant-at-Arms", date: "2026-08-10", priority: "normal", category: "Membership", pinned: false },
];

export const finances = [
  { id: "f-001", date: "2026-08-20", member: "Carlo Dominguez", type: "income", category: "Membership Dues", amount: 1500, status: "paid", note: "Q3 2026 dues" },
  { id: "f-002", date: "2026-08-20", member: "Rafael Villanueva", type: "income", category: "Membership Dues", amount: 1500, status: "paid", note: "Q3 2026 dues" },
  { id: "f-003", date: "2026-08-19", member: "Emmanuel Cruz", type: "income", category: "Membership Dues", amount: 1500, status: "paid", note: "Q3 2026 dues" },
  { id: "f-004", date: "2026-08-18", member: "Angelo Mendoza", type: "income", category: "Membership Dues", amount: 750, status: "partial", note: "Q3 2026 dues (partial)" },
  { id: "f-005", date: "2026-08-15", member: "Alumni Association", type: "income", category: "Donation", amount: 25000, status: "paid", note: "Anniversary sponsorship" },
  { id: "f-006", date: "2026-08-14", member: "Kevin Torres", type: "income", category: "Membership Dues", amount: 0, status: "unpaid", note: "Q3 2026 dues (pending)" },
  { id: "f-007", date: "2026-08-12", member: "Chapter Fund", type: "expense", category: "Community Program", amount: 12000, status: "paid", note: "Bloodletting logistics & snacks" },
  { id: "f-008", date: "2026-08-05", member: "Chapter Fund", type: "expense", category: "Events", amount: 8500, status: "paid", note: "General assembly venue & meals" },
  { id: "f-009", date: "2026-07-28", member: "Local Business Partner", type: "income", category: "Sponsorship", amount: 15000, status: "paid", note: "Basketball cup sponsor" },
  { id: "f-010", date: "2026-07-26", member: "Chapter Fund", type: "expense", category: "Training", amount: 6200, status: "paid", note: "Leadership seminar materials" },
  { id: "f-011", date: "2026-07-10", member: "Chapter Fund", type: "expense", category: "Sports", amount: 9800, status: "paid", note: "Basketball cup — jerseys & referee" },
  { id: "f-012", date: "2026-06-21", member: "Chapter Fund", type: "expense", category: "Community Program", amount: 14500, status: "paid", note: "Feeding program supplies" },
  { id: "f-013", date: "2026-08-21", member: "Dominic Guzman", type: "income", category: "Membership Dues", amount: 1500, status: "paid", note: "Q3 2026 dues" },
  { id: "f-014", date: "2026-08-10", member: "Chapter Fund", type: "expense", category: "Utilities", amount: 3400, status: "paid", note: "Chapter house electricity & water" },
];

// Membership growth + dues collection over the last 8 months (for the dashboard).
export const monthlyTrends = [
  { month: "Jan", members: 18, dues: 21000 },
  { month: "Feb", members: 19, dues: 24000 },
  { month: "Mar", members: 20, dues: 19500 },
  { month: "Apr", members: 20, dues: 27000 },
  { month: "May", members: 21, dues: 22500 },
  { month: "Jun", members: 22, dues: 30000 },
  { month: "Jul", members: 23, dues: 40200 },
  { month: "Aug", members: 24, dues: 32250 },
];

// Attendance rate per recent event (%)
export const attendanceByEvent = [
  { event: "Gen. Assembly", rate: 78 },
  { event: "Bloodletting", rate: 87 },
  { event: "Leadership", rate: 100 },
  { event: "Basketball", rate: 80 },
  { event: "Feeding", rate: 83 },
];

export const activityFeed = [
  { id: "act-1", actor: "Mark Anthony Reyes", action: "recorded a dues payment from", target: "Dominic Guzman", time: "2 hours ago", kind: "finance" },
  { id: "act-2", actor: "Joshua Fernandez", action: "posted an announcement", target: "Anniversary Ticket Sales", time: "3 hours ago", kind: "announcement" },
  { id: "act-3", actor: "Rafael Villanueva", action: "added a new event", target: "Rites & Initiation Ceremony", time: "1 day ago", kind: "event" },
  { id: "act-4", actor: "Ryan Christopher Lim", action: "updated the status of", target: "Christian Navarro to Neophyte", time: "2 days ago", kind: "member" },
  { id: "act-5", actor: "Emmanuel Cruz", action: "closed the audit for", target: "July 2026", time: "3 days ago", kind: "finance" },
  { id: "act-6", actor: "Carlo Dominguez", action: "marked attendance for", target: "Bloodletting Program", time: "4 days ago", kind: "event" },
];
