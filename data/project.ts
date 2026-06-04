export type CredentialRecord={id:string;name:string;primary:string;secondary:string;issuer:string;region:string;status:string;details:readonly string[];protectedFields:string;hashInput:string;storedHash:string|null;revoked:boolean;publicOnly:boolean};
export type ProjectConfig=typeof project;
export const project={
  number:"35",
  slug:"35-scholarship-smart-contracts",
  title:"Automated Scholarship Disbursement Smart Contracts",
  productName:"ScholarFlow Escrow",
  logo:{mark:"SF",label:"ScholarFlow",walletSuffix:"SCHL"},
  subtitle:"A Stellar escrow and budget dashboard that releases scholarship tranches when enrollment, grades, and attendance milestones are verified.",
  audience:"For government agencies, NGOs, scholarship foundations, schools, and student beneficiaries.",
  problem:"Scholarship funds move through slow administrative layers, causing delays and leakage before money reaches students.",
  impact:"Budgets are committed on-chain, milestones release automatically, and students receive tuition and allowance support without middlemen.",
  primaryAction:"Review scholarship",
  layout:"escrow",
  accent:"#16a34a",
  searchPlaceholder:"Try Aira Mercado, enrolled, first tranche, allowance",
  filters:["Enrolled","Released","Appeal","At Risk","USDC"],
  requiresConsent:true,
  consentText:"Student consent allows funder and school milestone verification.",
  metrics:[
    {value:"100%",label:"funds routed through auditable escrow"},
    {value:"30/35/35",label:"default release schedule by milestone"},
    {value:"2",label:"wallet destinations: school invoice and student allowance"},
    {value:"0",label:"manual cash handoffs required"}
  ],
  workflow:[
    {title:"Program budget escrow",body:"A government agency or NGO deposits USDC into a Soroban program budget with rules, dates, and eligible schools."},
    {title:"Enrollment release",body:"When the school verifies enrollment, 30 percent is released across tuition invoice and student wallet allowance."},
    {title:"Semester milestones",body:"Passing grades and attendance unlock the first and second semester 35 percent tranches."},
    {title:"Appeal reserve",body:"Legitimate delays move into an appeal lane so students are not cut off due to late registrar updates."}
  ],
  integrations:[
    {name:"School enrollment system",body:"Enrollment and attendance evidence for release eligibility."},
    {name:"Registrar grade feed",body:"Passing semester status used for automatic tranche release."},
    {name:"Stellar wallet rail",body:"USDC payments to student wallets and optional school invoice wallets."},
    {name:"Public budget dashboard",body:"Funders and auditors see committed, released, pending, and appeal-reserved totals."}
  ],
  records:[
    {id:"35-001",name:"Aira D. Mercado",primary:"STEM Scholarship",secondary:"Enrollment tranche released",issuer:"DOST Partner Fund",region:"Region V",status:"Verified",details:["30% released","60% tuition, 40% allowance split","Next trigger: semester grades"],protectedFields:"student hash, program id, milestone status, tranche percent, wallet split, verification date",hashInput:"Aira D. Mercado|DOST-STEM-2026|enrolled|30|school-60-student-40|2026-06-01",storedHash:null,revoked:false,publicOnly:false},
    {id:"35-002",name:"Miguel T. Ramos",primary:"CHED UniFAST Support",secondary:"Attendance warning",issuer:"CHED Regional Office",region:"Region III",status:"Review",details:["Enrollment verified","Attendance 78%","Appeal reserve available"],protectedFields:"student hash, program id, milestone status, tranche percent, wallet split, verification date",hashInput:"Miguel T. Ramos|CHED-UNIFAST-2026|attendance-review|30|school-70-student-30|2026-06-02",storedHash:null,revoked:false,publicOnly:false},
    {id:"35-003",name:"Lina P. Abad",primary:"NGO Bridge Grant",secondary:"Second semester released",issuer:"Bayanihan Foundation",region:"BARMM",status:"Verified",details:["35% second-sem released","Grades passed","Food and transport allowance paid"],protectedFields:"student hash, program id, milestone status, tranche percent, wallet split, verification date",hashInput:"Lina P. Abad|BAYANIHAN-2026|second-semester-passed|35|school-50-student-50|2026-05-29",storedHash:null,revoked:false,publicOnly:false}
  ],
  ledger:[
    {time:"2026-06-01 08:15",event:"Program budget funded",actor:"DOST Partner Fund",record:"STEM Scholarship",tx:"ST35A9912A"},
    {time:"2026-06-01 08:23",event:"Enrollment tranche released",actor:"ScholarFlow Escrow",record:"Aira D. Mercado",tx:"ST35B8011C"},
    {time:"2026-06-02 10:44",event:"Appeal reserve opened",actor:"School Coordinator",record:"Miguel T. Ramos",tx:"ST35C7210E"},
    {time:"2026-06-02 13:08",event:"Second-semester tranche paid",actor:"ScholarFlow Escrow",record:"Lina P. Abad",tx:"ST35D44B9F"}
  ],
  action:{title:"Create Scholarship Budget",body:"Commit a program budget, define tranche rules, and map each milestone to direct wallet release logic.",submit:"Create budget",success:"Scholarship budget created with escrow rules, release schedule, and appeal reserve.",fields:[
    {label:"Program and funder",name:"program",placeholder:"DOST STEM Scholarship, DOST Partner Fund"},
    {label:"Budget and asset",name:"budget",placeholder:"100000 USDC on Stellar testnet"},
    {label:"Release rules",name:"rules",type:"textarea",placeholder:"30% enrollment, 35% first semester pass, 35% second semester pass"}
  ]},
  batch:{title:"Milestone Release Queue",body:"Paste students and milestone states to simulate escrow release decisions and appeal routing.",placeholder:"Aira D. Mercado, enrolled, release 30%\nMiguel T. Ramos, attendance 78%, appeal reserve",submit:"Run release queue"},
  signal:{title:"Budget-to-wallet scholarship flow",body:"The unique feature is transparent fund orchestration: committed budget, milestone triggers, wallet splits, and appeal reserve.",items:["Budget escrow","Milestone release","Wallet split"]},
  contractMethods:["create_program(program_id, budget, asset, rules_hash)","enroll_student(program_id, student, award_amount)","approve_milestone(program_id, student, milestone)","release_tranche(program_id, student, token)","open_appeal(program_id, student, reason_hash)"],
  stellar:{caip2:"stellar:testnet",network:"testnet",rpcUrl:"https://soroban-testnet.stellar.org",horizonUrl:"https://horizon-testnet.stellar.org",contractAlias:"CSCHOLAR-ESCROW-35",contractModule:"ScholarshipEscrow",anchor:"School enrollment and grade attestation anchor",finality:"3-5 seconds",asset:"USDC:SAC + XLM fees",paymentRail:"direct Stellar wallet disbursement"},
  standards:["SEP-0010","SEP-0041","SEP-0048","CAP-0046","CAP-0058"],
  zk:{enabled:true,statement:"ZK proof mode can prove low-income eligibility or attendance threshold without exposing household documents.",primitive:"Range proof commitment + nullifier registry"}
} as const;
