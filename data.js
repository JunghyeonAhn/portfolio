const UI={
en:{about:"About",impact:"Impact",skills:"Skills",projects:"Projects",experience:"Experience",education:"Education",contact:"Contact",key:"Key decisions",viewProjects:"View all projects",details:"View details",all:"All",visit:"Open the live service",demoTitle:"Try the mockup",demoNote:"Sample data only",problem:"Problem",role:"My role",build:"What I built",result:"Result",tools:"Tools",back:"All projects",allTitle:"All projects",allLead:"Work across CRM, marketing automation, data and side projects.",featured:"Featured projects",home:"Home",lang:"KO",cats:{automation:"Automation",crm:"CRM & Growth",data:"Data",side:"Side project"},notFound:"Project not found."},
ko:{about:"소개",impact:"핵심 성과",skills:"기술",projects:"프로젝트",experience:"경력",education:"학력",contact:"연락처",key:"주요 판단",viewProjects:"전체 프로젝트 보기",details:"자세히 보기",all:"전체",visit:"실제 서비스 바로가기",demoTitle:"목업 체험하기",demoNote:"샘플 데이터만 사용",problem:"문제",role:"맡은 역할",build:"구축 내용",result:"결과",tools:"사용 기술",back:"전체 프로젝트",allTitle:"전체 프로젝트",allLead:"CRM, 마케팅 자동화, 데이터, 사이드 프로젝트를 모았습니다.",featured:"대표 프로젝트",home:"홈",lang:"EN",cats:{automation:"자동화",crm:"CRM·성장",data:"데이터",side:"사이드 프로젝트"},notFound:"프로젝트를 찾을 수 없습니다."}};
const PROFILE={
en:{title:"CRM & Marketing Automation Specialist",summary:"I define marketing problems with data and build the automation that solves them with generative AI.",about:["I work as a Marketing Manager across CRM, paid media, customer insight and launch operations at Coloso (Day1Company).","Before that, I worked as a CX Manager at Noisy Contents, where I redesigned refund flows and built the first tracking system for a new service."],contact:"Reach out by email or LinkedIn."},
ko:{title:"CRM·마케팅 자동화 마케터",summary:"마케팅 문제를 데이터로 정의하고, 생성형 AI로 해결하는 자동화를 구축합니다.",about:["콜로소(데이원컴퍼니)에서 Marketing Manager로 CRM, 광고, 고객 인사이트, 강의 오픈 운영을 맡고 있습니다.","이전에는 노이지 콘텐츠에서 CX Manager로 일하며 환불 프로세스를 개선하고, 신규 서비스의 첫 추적 체계를 구축했습니다."],contact:"이메일이나 링크드인으로 연락해 주세요."}};
const IMPACT={en:[["5.5% → 2.7%","Refund rate of Service A in three months"],["5 min → 16 sec","Certificate issuing time"],["79 events","GA4 and GTM tracking system built solo"],["72K","Community posts and comments collected"]],ko:[["5.5% → 2.7%","3개월 만의 A 서비스 환불률"],["5분 → 16초","증명서 발급 시간"],["이벤트 79개","단독 구축한 GA4·GTM 추적 체계"],["7.2만 건","수집한 커뮤니티 글과 댓글"]]};
const SKILLS={en:[["Marketing & CRM",["Braze campaigns, Liquid and Custom HTML","Meta Ads and X Ads","CRM segmentation and A/B testing"]],["Automation",["Google Apps Script, Python, Selenium","GitHub Actions, Slack API","Duplicate prevention and flag-based workflows"]],["Spreadsheets & Excel",["VLOOKUP, COUNTIF, IMPORTRANGE","Pivot tables for refund and RFM metrics","Charts and sparkline dashboards"]],["GA4 & GTM",["Event taxonomy and tracking design","Funnel, conversion and retention analysis","Looker Studio reporting"]],["SQL",["MySQL and BigQuery","SELECT, JOIN, subqueries, CTE, window functions","DDL and DML"]],["Tableau",["Parameters and calculated fields","Actions and sets for interaction","Storytelling dashboards"]],["Python",["Pandas, NumPy, Seaborn","Correlation analysis with SciPy","Web scraping and text analysis"]],["Generative AI",["Gemini API and prompt design","RAG and multimodal extraction","Output validation"]],["Languages",["Korean: native","English: intermediate","German: A2"]]],ko:[["마케팅·CRM",["Braze 캠페인, Liquid, Custom HTML","Meta Ads, X Ads","CRM 세그먼트와 A/B 테스트"]],["자동화",["Google Apps Script, Python, Selenium","GitHub Actions, Slack API","중복 방지와 Flag 기반 워크플로우"]],["스프레드시트·Excel",["VLOOKUP, COUNTIF, IMPORTRANGE","피벗 테이블로 환불률, RFM 지표 산출","차트와 스파크라인 대시보드"]],["GA4·GTM",["이벤트 택소노미와 추적 설계","퍼널, 전환, 리텐션 분석","Looker Studio 리포트"]],["SQL",["MySQL, BigQuery","SELECT, JOIN, 서브쿼리, CTE, 윈도우 함수","DDL, DML"]],["Tableau",["매개변수와 계산된 필드","동작과 집합으로 상호작용 구현","스토리텔링 대시보드"]],["Python",["Pandas, NumPy, Seaborn","SciPy 상관관계 분석","웹 스크래핑과 텍스트 분석"]],["생성형 AI",["Gemini API와 프롬프트 설계","RAG와 멀티모달 추출","출력 검증"]],["언어",["한국어: 모국어","영어: 중급","독일어: A2"]]]};
const EXPERIENCE={en:[["Coloso (Day1Company)","Marketing Manager","Mar 2026 – Present",["Built internal launch, CRM, ad and customer insight systems with generative AI.","Planned and ran promotions from concept to design, creative and in-app setup."]],["Noisy Contents","CX Manager","Nov 2024 – Sep 2025",["Redesigned the refund flow and reduced Service A's refund rate from 5.5% to 2.7%.","Built GA4 and GTM tracking with 79 events and 21 triggers.","Automated recurring CX work with Apps Script, cutting issuing time from 5 minutes to 16 seconds.","Segmented about 40K customers with a 3×3 RFM matrix and tested CRM workflows."]],["Selfmade Gym","Marketing and Administrative Coordinator","Dec 2023 – Apr 2024",["Published 100 Naver blog posts in 5 months, with 70% ranking in top search results.","Built a keyword tracker that helped raise blog visitors by about 20%.","Converted 6 of 7 consultations into memberships."]],["Mind Contact Counselling Center","Assistant Counsellor","Jan 2022 – Jan 2023",["Supported counselling sessions and improved methods using client feedback."]],["Republic of Korea Marine Corps","Sergeant","Feb 2018 – Oct 2019",["Completed military service as an artillery observer in a 4.2-inch mortar unit."]]],ko:[["콜로소(데이원컴퍼니)","Marketing Manager","2026.03 ~ 재직 중",["강의 오픈, CRM, 광고, 고객 인사이트 시스템을 생성형 AI로 기획·구축했습니다.","프로모션 기획부터 디자인, 소재 제작, 인앱 세팅까지 운영했습니다."]],["노이지 콘텐츠","CX Manager","2024.11 ~ 2025.09",["환불 프로세스를 재설계해 A 서비스 환불률을 5.5%에서 2.7%로 낮췄습니다.","GA4·GTM 추적 체계를 이벤트 79개, 트리거 21개로 구축했습니다.","반복 CX 업무를 Apps Script로 자동화해 발급 시간을 5분에서 16초로 줄였습니다.","고객 약 4만 명을 3×3 RFM 매트릭스로 나누고 CRM 워크플로우를 실험했습니다."]],["셀프메이드짐","마케팅·운영 코디네이터","2023.12 ~ 2024.04",["5개월간 네이버 블로그 100편을 작성했고 70%가 검색 상위에 노출됐습니다.","키워드 트래커로 블로그 방문자를 약 20% 늘렸습니다.","상담 7건 중 6건을 회원으로 전환했습니다."]],["마인드 컨택 상담센터","상담 보조 인턴","2022.01 ~ 2023.01",["상담 진행을 보조하고 내담자 피드백을 상담 방식 개선에 반영했습니다."]],["대한민국 해병대","병장","2018.02 ~ 2019.10",["4.2인치 박격포 부대 관측병으로 복무했습니다."]]]};
const EDUCATION={en:[["Best Project Award, CX Data Service Project","LG Electronics DX School, Cohort 5","Mar 2026"],["Tableau Bootcamp, Cohort 30","Salesforce","Jan 2026"],["LG Electronics DX School, Cohort 5","LG Electronics","Dec 2025 – Mar 2026"],["Data Analyst Course","SeSAC","May – Aug 2024"],["Google Data Analytics Certificate","Coursera","Apr 2024"],["SQL Introduction Course","Datarian","Mar 2024"],["B.A. in Christian Education, GPA 4.13/4.5","Sungkyul University","Mar 2017 – Feb 2023"]],ko:[["고객경험데이터처리 서비스 프로젝트 최우수상","LG전자 DX School 5기","2026.03"],["태블로 신병 훈련소 30기","Salesforce","2026.01"],["LG전자 DX School 5기","LG전자","2025.12 ~ 2026.03"],["새싹 데이터 분석가 양성 코스","SeSAC","2024.05 ~ 2024.08"],["Google Data Analytics Certificate","Coursera","2024.04"],["데이터리안 SQL 입문반","데이터리안","2024.03"],["기독교교육과 졸업, 학점 4.13/4.5","성결대학교","2017.03 ~ 2023.02"]]};
/* images: file names in assets/project-images. demo: file in demos, or null. */
const PROJECTS=[
{id:"launch-workspace",cat:"automation",featured:1,images:["public/workspace-1.webp"],demo:"demos/launch-workspace.html",tools:"Google Apps Script · Slack API · GA4 · Meta Ads",en:{org:"Coloso",t:"Launch workspace and Slack bot",s:"One tool for launch tasks, reports and reminders.",p:"Launch tasks, reports and message drafts were spread across many sheets.",r:"Planned and built the workspace and bot.",b:["Task board linked with Slack reminders","Post-launch report generator","Schedules based on business days, leave and localized launches"],o:["Used across 100+ courses","Used weekly for launch reports"]},ko:{org:"콜로소",t:"강의 오픈 워크스페이스·슬랙봇",s:"오픈 작업, 리포트, 알림을 하나로 모은 도구입니다.",p:"오픈 작업, 리포트, 문구 초안이 여러 시트에 흩어져 있었습니다.",r:"워크스페이스와 슬랙봇을 기획·구축했습니다.",b:["슬랙 알림과 연동한 작업보드","오픈 후 리포트 생성기","영업일, 연차, 현지화 일정 반영"],o:["100개 이상 코스에서 사용","오픈 리포트 작성에 매주 사용"]}},
{id:"crm-dashboard",cat:"crm",featured:1,images:["public/crm-1.webp","public/crm-2.webp","public/crm-3.webp","public/crm-4.webp"],demo:"demos/crm-dashboard.html",tools:"Braze API · Apps Script · Slack API",en:{org:"Coloso",t:"Braze campaign dashboard",s:"A single view of campaign and A/B results by region.",p:"Campaign results had to be checked across separate regional workspaces.",r:"Planned and built the dashboard and weekly report.",b:["KR, JP and GL campaign collection","A/B and engagement views","Weekly qualitative report to Slack"],o:["Popup tests and holdout comparisons in one place"]},ko:{org:"콜로소",t:"브레이즈 캠페인 대시보드",s:"지역별 캠페인과 A/B 결과를 한 화면에서 봅니다.",p:"캠페인 성과를 지역별 워크스페이스에서 따로 확인해야 했습니다.",r:"대시보드와 주간 리포트를 기획·구축했습니다.",b:["KR, JP, GL 캠페인 수집","A/B와 인게이지먼트 시각화","주간 정성 리포트 슬랙 발송"],o:["팝업 실험과 대조군 비교를 한곳에서 확인"]}},
{id:"meta-x",cat:"automation",featured:1,images:[],demo:null,tools:"Python · GitHub Actions · Meta API · X Ads API",en:{org:"Coloso",t:"Meta-to-X creative pipeline",s:"Automated creative selection and approved uploads.",p:"Marketers moved proven Meta creatives to X by hand.",r:"Designed the labeling rules and built the pipeline.",b:["Daily collection and performance labeling","Original image extraction","Approval-gated uploads with ads paused"],o:["15 test ads uploaded across 9 categories"]},ko:{org:"콜로소",t:"메타 → X 소재 파이프라인",s:"소재 선별과 승인 업로드를 자동화했습니다.",p:"검증된 메타 소재를 마케터가 X로 직접 옮기고 있었습니다.",r:"라벨링 기준을 설계하고 파이프라인을 구축했습니다.",b:["일일 수집과 성과 라벨링","원본 이미지 추출","승인 후 일시정지 상태로 업로드"],o:["소재 15개를 9개 카테고리에 테스트 업로드"]}},
{id:"voc",cat:"data",featured:1,images:["public/voc-1.webp"],demo:"demos/community-voc.html",tools:"Selenium · Supabase · GitHub Actions · Gemini · Streamlit",en:{org:"Coloso",t:"Community VOC dashboard",s:"Daily customer insight from community posts.",p:"Customer opinions across communities were hard to track every day.",r:"Built the pipeline from collection to dashboard.",b:["Scrapers for 5 sources","Sentiment and keyword analysis","Issue summaries with source posts"],o:["About 72K posts and comments collected"]},ko:{org:"콜로소",t:"커뮤니티 VOC 대시보드",s:"커뮤니티 글을 매일 고객 인사이트로 정리합니다.",p:"여러 커뮤니티의 고객 의견을 매일 확인하기 어려웠습니다.",r:"수집부터 대시보드까지 파이프라인을 구축했습니다.",b:["5개 출처 스크래퍼","감성·키워드 분석","원문과 연결한 이슈 요약"],o:["글과 댓글 약 7.2만 건 수집"]}},
{id:"promotion",cat:"crm",images:[],demo:null,flow:{en:["Offer planning","Design brief","Design outsourcing","Ad creative","Popup setup","Review"],ko:["혜택 기획","디자인 기획","디자인 외주","광고 소재","팝업 세팅","회고"]},tools:"Braze · Figma · SMS",en:{org:"Coloso",t:"Live2D promotion",s:"End-to-end campaign planning and operation.",p:"A category promotion needed an offer and message plan across channels.",r:"Led planning, design direction, outsourcing, ad creative and popup setup.",b:["Two-phase promotion structure","In-app messages on key pages","Short-term coupon messaging"],o:["Public results to be added"]},ko:{org:"콜로소",t:"Live2D 프로모션",s:"프로모션을 기획부터 운영까지 담당했습니다.",p:"카테고리 프로모션의 혜택과 채널별 메시지 설계가 필요했습니다.",r:"기획, 디자인 기획과 외주, 광고 소재, 팝업 세팅을 담당했습니다.",b:["1·2차 프로모션 구조 설계","주요 페이지 인앱 메시지 운영","단기 쿠폰 메시지 운영"],o:["공개 가능한 결과 추가 예정"]}},
{id:"sms",cat:"automation",images:[],demo:null,tools:"Python · Google Sheets · Gemini API",en:{org:"Coloso",t:"LLM SMS copy generator",s:"Marketing drafts based on course data and the copy guide.",p:"Writing launch messages took repeated manual research.",r:"Built the dataset, prompts and output checks.",b:["Course page dataset","Copy guide turned into rules","Output length and truncation checks"],o:["Dataset of 1,600+ course pages"]},ko:{org:"콜로소",t:"LLM 문자 생성기",s:"강의 데이터와 사내 가이드로 문자 초안을 만듭니다.",p:"오픈 문자 작성에 반복 조사가 필요했습니다.",r:"데이터셋, 프롬프트, 출력 검증을 구축했습니다.",b:["강의 상세페이지 데이터셋","카피 가이드 규칙화","길이와 잘림 검증"],o:["강의 페이지 1,600개 이상 데이터셋"]}},
{id:"migration",cat:"automation",images:[],demo:null,flow:{en:["Paste URL","Collect page","Extract text","Generate copy","Fill sheet","Map folders"],ko:["URL 입력","페이지 수집","문구 추출","문안 생성","시트 기입","폴더 매핑"]},tools:"Selenium · Apps Script · Gemini",en:{org:"Coloso",t:"Course migration automation",s:"Recovered page copy and automated migration documents.",p:"Migrated courses had missing planning documents.",r:"Built collection, extraction and document workflows.",b:["Page text and image copy extraction","Planning sheet drafts","Document generation and reminders"],o:["153 detail pages collected"]},ko:{org:"콜로소",t:"이관 프로세스 자동화",s:"페이지 문구를 복원하고 이관 문서를 자동화했습니다.",p:"이관 과정 중 기획 문서가 없는 건이 있었습니다.",r:"수집, 추출, 문서 작업 흐름을 구축했습니다.",b:["페이지 글과 이미지 문구 추출","기획 시트 초안 작성","문서 생성과 담당자 알림"],o:["상세페이지 153개 수집"]}},
{id:"ga4-gtm",cat:"data",images:["public/ga4-1.webp","public/ga4-2.webp"],demo:null,tools:"GA4 · GTM · Looker Studio",en:{org:"Noisy Contents",t:"GA4 and GTM tracking system",s:"The first end-to-end tracking for a new service.",p:"The service launched without a traffic and behavior tracking base.",r:"Designed and implemented tracking as the sole owner.",b:["UTM rules by channel","Funnel event taxonomy","Team dashboards"],o:["79 events and 21 triggers"]},ko:{org:"노이지 콘텐츠",t:"GA4·GTM 추적 체계",s:"신규 서비스의 첫 추적 체계를 구축했습니다.",p:"신규 서비스에 유입과 행동을 추적할 기반이 없었습니다.",r:"추적 체계를 단독으로 설계·구현했습니다.",b:["채널별 UTM 규칙","퍼널 이벤트 택소노미","팀별 대시보드"],o:["이벤트 79개, 트리거 21개"]}},
{id:"refund",cat:"crm",images:["public/refund-1.webp","public/refund-2.webp"],demo:null,tools:"Channel Talk · Google Sheets",en:{org:"Noisy Contents",t:"Refund workflow redesign",s:"Turned refund data into a better customer flow.",p:"Refund reasons were grouped too broadly to act on.",r:"Analyzed reasons and redesigned the workflow.",b:["Three-level refund reason categories","FAQ at the start of the flow","Real-time response based on reasons"],o:["Service A refund rate: 5.5% to 2.7% in three months"]},ko:{org:"노이지 콘텐츠",t:"환불 워크플로우 개선",s:"환불 데이터를 고객 흐름 개선으로 연결했습니다.",p:"환불 사유가 뭉뚱그려져 있어 대응하기 어려웠습니다.",r:"사유를 분석하고 워크플로우를 재설계했습니다.",b:["환불 사유 대·중·소 분류","프로세스 앞단 FAQ 배치","사유 기반 실시간 응대"],o:["A 서비스 환불률 3개월 만에 5.5% → 2.7%"]}},
{id:"cx-automation",cat:"automation",images:[],demo:null,tools:"Google Apps Script",en:{org:"Noisy Contents",t:"CX work automation",s:"Automated recurring document work.",p:"Certificates and points were handled manually.",r:"Built the Apps Script automation.",b:["Attendance certificate issuing","Completion and receipt documents","Point recovery process"],o:["Issuing time: 5 minutes to 16 seconds"]},ko:{org:"노이지 콘텐츠",t:"CX 업무 자동화",s:"반복 문서 업무를 자동화했습니다.",p:"증명서와 포인트 업무를 수기로 처리했습니다.",r:"Apps Script 자동화를 구축했습니다.",b:["수강확인증 발급","수료증·영수증 발급","포인트 회수 처리"],o:["발급 시간 5분 → 16초"]}},
{id:"deutsch-tiles",cat:"side",images:[],demo:null,link:"https://deutsch-pearl.vercel.app/",tools:"Next.js · Supabase · Vercel · PostHog",en:{org:"Personal project",t:"Deutsch Tiles",s:"A German learning game built and run solo.",p:"Learners needed a light reason to keep practicing German.",r:"Planned, built, marketed and operated the service.",b:["Quiz and map-painting game","Instagram acquisition channel","Return-visit analysis with PostHog"],o:["Public results to be added"]},ko:{org:"개인 프로젝트",t:"Deutsch Tiles",s:"혼자 만들고 운영하는 독일어 학습 게임입니다.",p:"학습자가 독일어를 계속 연습할 가벼운 이유가 필요했습니다.",r:"기획, 구축, 마케팅, 운영을 맡았습니다.",b:["퀴즈와 지도 칠하기 게임","인스타그램 유입 채널","PostHog 재방문 분석"],o:["공개 가능한 결과 추가 예정"]}}];

/* Extra detail from the internal work summary, edited for public use. */
const MORE={
"launch-workspace":{en:{b:["Task maps differ for standard and localized courses","Slack replies and dashboard checks update the same progress","Reports combine sales, GA4 and Meta ad results","Links to related sheets by task stage","Early-bird and course-viability targets visualized"],o:["Progress records across 103 courses in about 3.5 months","Report generator used by 9 teammates","Common launch work moved into one screen"],d:["Separated each course into one Slack thread to reduce channel noise.","Sent alerts earlier when an owner's Slack status showed leave.","Grouped SMS results by campaign name because content values were not readable.","Replaced partial text matching with block-level regex to fix SMS over-attribution.","Diagnosed holiday, missed-send and leave-detection issues at code level."]},ko:{b:["일반·현지화 강의별 작업 맵 분기","슬랙 응답과 대시보드 체크를 같은 진척도로 반영","매출, GA4, 메타 광고 성과 리포트","작업 단계별 유관 시트 링크 제공","얼리버드와 폐강 기준 시각화"],o:["약 3.5개월간 103개 코스의 진척 기록","리포트 생성기 팀원 9명 사용","오픈 업무를 한 화면으로 통합"],d:["강의마다 슬랙 스레드를 하나로 묶어 채널 피로도를 줄였습니다.","담당자 슬랙 상태에 연차가 있으면 알림을 앞당겼습니다.","문자 성과는 의미 없는 콘텐츠 값 대신 캠페인명으로 묶었습니다.","단순 포함 매칭을 구분 블록 정규식으로 바꿔 문자 과집계를 수정했습니다.","공휴일, 발송 누락, 연차 감지 문제를 코드 단위로 진단했습니다."]}},
"crm-dashboard":{en:{b:["Tabs for general campaigns, A/B tests, best creatives and reports","Filters by workspace, country, status, grade, team and date","Conversion-based best creative ranking","Individual and weekly report generation"],o:["KR, JP and GL results viewed in one place","Weekly reports sent automatically to Slack"],d:["Compared exposed users with holdout groups before judging a popup.","Treated small audiences carefully because control groups can distort results.","Counted only button and body clicks for in-app messages so close actions do not inflate CTR.","Detected inactive campaigns from recent impression drops instead of relying on the last data date.","Kept revenue and campaign names out of this public version."]},ko:{b:["일반 캠페인, A/B 테스트, 베스트 소재, 리포트 탭","워크스페이스, 국가, 상태, 등급, 부서, 기간 필터","전환 기반 베스트 소재 순위","개별·주간 리포트 생성"],o:["KR, JP, GL 성과를 한곳에서 확인","주간 리포트 슬랙 자동 발송"],d:["팝업 효과는 대조군과 비교해 판단했습니다.","소규모 타겟은 대조군 왜곡 가능성을 고려했습니다.","인앱 메시지는 버튼과 본문 클릭만 집계해 닫기 동작으로 CTR이 부풀지 않게 했습니다.","최근 노출 급감을 감지해 실제로 멈춘 캠페인을 구분했습니다.","공개 버전에서는 매출과 캠페인명을 가렸습니다."]}},
"meta-x":{en:{b:["Scheduled collection of Meta and GA4 data","Performance normalized per KRW 100K of spend","Original images saved to Drive with fallbacks","Up to five candidates per category","Checks for copy length, URL, image and ad group"],o:["3,130 creatives narrowed to 410 high performers","15 test ads uploaded in 3 rounds across 9 categories"],d:["Dropped AI-generated creatives and reused proven originals.","Raised the bar from one purchase to the top 30% with at least three purchases.","Kept final activation and settlement with people.","Stored rules as data so criteria can change monthly."]},ko:{b:["메타·GA4 데이터 예약 수집","지출 10만 원당 결제수로 성과 정규화","원본 이미지 드라이브 저장과 폴백","카테고리별 후보 최대 5개 선발","문안 길이, URL, 이미지, 광고그룹 점검"],o:["소재 3,130개를 고성과 410개로 선별","소재 15개를 3차례에 걸쳐 9개 카테고리에 테스트 업로드"],d:["AI 소재 생성 대신 검증된 원본을 쓰도록 방향을 바꿨습니다.","기준을 결제 1건에서 상위 30%, 결제 3건 이상으로 높였습니다.","최종 집행과 정산은 사람이 확인하도록 남겼습니다.","기준을 데이터로 저장해 월 단위로 바꿀 수 있게 했습니다."]}},
"voc":{en:{b:["Collection, sentiment analysis and embedding","Daily keyword, network and issue analysis","Source tracking by board and community","Dashboard filters by keyword, date and category","Issue types and demand views"],o:["Grew from a manual draft to a daily team dashboard","Customer insight used in a promotion plan"],d:["Separated collection from analysis so a scraper failure does not stop the dashboard.","Ran daily analysis on GitHub Actions without a server.","Kept source posts next to AI summaries for verification.","Marked low-confidence views as reference only."]},ko:{b:["수집, 감성 분석, 임베딩","일일 키워드, 연관망, 이슈 분석","게시판과 커뮤니티별 출처 추적","키워드, 기간, 카테고리 필터","이슈 유형과 수요 탭"],o:["수동 초안에서 팀용 일일 대시보드로 발전","고객 의견을 프로모션 기획에 활용"],d:["수집과 분석을 분리해 스크래퍼 장애가 대시보드로 번지지 않게 했습니다.","서버 없이 GitHub Actions로 일일 분석을 실행했습니다.","AI 요약 옆에 원문을 두어 근거를 확인할 수 있게 했습니다.","신뢰도가 낮은 탭은 참고용으로 구분했습니다."]}},
"promotion":{en:{d:["Added urgency through a short coupon period in the second phase.","Expanded in-app messages from main and event pages to course and classroom pages."]},ko:{d:["2차에는 짧은 쿠폰 기간으로 긴급성을 높였습니다.","인앱 메시지를 메인·이벤트 페이지에서 강의 상세·강의장까지 확장했습니다."]}},
"sms":{en:{b:["Input course IDs, new course details and requests","Rules for subject length, body length and opt-out text","No invented discounts or deadlines"],o:["Runs inside the launch workspace"],d:["Used page text as the main source after finding about 75% of curriculum fields empty.","Removed HTML noise and adjusted token settings to fix truncated output."]},ko:{b:["코스ID, 신규 강의 정보, 요청 사항 입력","제목, 본문 길이, 수신거부 문구 규칙화","미제공 할인·마감 정보 생성 금지"],o:["오픈 워크스페이스 안에서 사용"],d:["커리큘럼 값 약 75%가 비어 있어 상세페이지 본문을 주 소스로 썼습니다.","HTML 노이즈 제거와 토큰 설정으로 출력 잘림을 해결했습니다."]}},
"migration":{en:{b:["Paste a URL to run the full flow","Section copy, marketing copy and basic information","Drive folder mapping","Planning document, addendum and email draft generation"],o:["Over 15,000 rows collected","About 80% material link match where files exist"],d:["Used exact URL matching to prevent copy from the wrong course.","Protected guide cells so automation does not damage templates.","Kept human review before sending documents."]},ko:{b:["URL 입력만으로 전체 흐름 실행","섹션별 카피, 마케팅 문안, 기본 정보 생성","드라이브 폴더 매핑","기획문서, 합의서, 메일 초안 생성"],o:["데이터 1.5만 행 이상 수집","자료가 있는 건 기준 링크 약 80% 일치"],d:["URL 완전 일치로 다른 과정 문구가 불러와지는 일을 막았습니다.","안내 셀을 보호해 기존 양식이 손상되지 않게 했습니다.","문서 발송 전 사람의 확인 단계를 남겼습니다."]}}};
PROJECTS.forEach(p=>{const m=MORE[p.id];if(!m)return;["en","ko"].forEach(l=>{const x=m[l];if(x.b)p[l].b=x.b;if(x.o)p[l].o=x.o;if(x.d)p[l].d=x.d})});
PROJECTS.splice(7,0,
{id:"open-report",cat:"data",images:[],demo:null,tools:"Apps Script · BigQuery · Gemini",en:{org:"Coloso",t:"Launch report automation and RAG",s:"Automated report rows and natural-language search.",p:"Launch reports needed repeated manual entry.",r:"Maintained the automation and built the query tool.",b:["Daily report rows from a template","Coupon usage from BigQuery data","Cached reports, sales, ads and creative notes","Web app for natural-language questions"],o:["Past manual entries preserved during automation"],d:["Reserved sheet rows and backfilled data after a timeout issue."]},ko:{org:"콜로소",t:"오픈 리포트 자동화·RAG",s:"리포트 행 추가와 자연어 질의를 자동화했습니다.",p:"오픈 리포트에 반복 수기 입력이 필요했습니다.",r:"자동화를 유지보수하고 질의 도구를 구축했습니다.",b:["템플릿 기반 일일 행 추가","BigQuery 기반 쿠폰 사용량 기입","리포트, 매출, 광고, 소재 정보 캐시화","자연어 질의 웹앱"],o:["기존 수기 입력을 보존하며 자동화"],d:["타임아웃 문제를 여유 행 확보와 백필로 해결했습니다."]}},
{id:"localized-slides",cat:"automation",images:[],demo:null,tools:"Apps Script · Google Slides · Slack API",en:{org:"Coloso",t:"Localized slide automation",s:"Automated recurring speaker slide creation.",p:"Marketers copied and edited slides by hand before each launch.",r:"Built the slide generation and link flow.",b:["Daily D-8 slide generation","Links added to the sheet and dashboard","Links included in Slack reminders"],o:["Replaced a 6–14 minute manual task"]},ko:{org:"콜로소",t:"현지화 슬라이드 자동화",s:"반복되는 연사 슬라이드 제작을 자동화했습니다.",p:"오픈 전 슬라이드를 복제하고 수정하는 수작업이 반복됐습니다.",r:"슬라이드 생성과 링크 연결 흐름을 구축했습니다.",b:["매일 D-8 기준 슬라이드 생성","시트와 대시보드 링크 연결","슬랙 알림에 링크 포함"],o:["건당 6~14분 수작업을 대체"]}});


[["refund",{en:{b:["Analyzed 369 reasons for Service A and 134 for Service B","Benchmarked competitor workflows","Three-level reason categories","Refund and repurchase paths in one flow","Refund requests consolidated into one process"],o:["Service A refund rate: 5.5% to 2.7% in three months","Held at 3.5% even when orders tripled in July","Service B stayed in the 3–4% range without a clear drop"],d:["Separated rules, reasons and customer details before agents joined.","Used price-related reasons to guide customers to better offers.","Learned that Service B needed a service-specific strategy because its goal-driven customers had firmer refund reasons."]},ko:{b:["A 서비스 사유 369건, B 서비스 134건 분석","타사 워크플로우 벤치마킹","환불 사유 대·중·소 분류","환불과 재결제 분기","환불 요청 경로 일원화"],o:["A 서비스 환불률 3개월 만에 5.5% → 2.7%","7월 주문이 약 3배 늘어도 3.5% 유지","B 서비스는 뚜렷한 감소 없이 3~4% 구간 유지"],d:["상담 전 규정, 사유, 고객 정보를 먼저 정리했습니다.","가격 사유 고객에게 더 적합한 혜택을 안내해 재결제를 유도했습니다.","목표가 뚜렷한 B 서비스 고객에게는 별도 전략이 필요하다는 점을 확인했습니다."]}}],
["ga4-gtm",{en:{s:"Built the first tracking system for a new service in three weeks.",b:["Channel source map and UTM standards","Event taxonomy based on user questions","GTM tagging from sign-up to classroom entry","Dashboards for executives, marketing and production"],o:["79 events and 21 triggers","External traffic connected to internal actions","DAU, MAU, stickiness and return visits in dashboards"],d:["Prioritized core metrics to meet the launch date.","Tested BigQuery export, but work stopped because of cost and internal priorities.","Learned that adoption needs stakeholder planning from the start."]},ko:{s:"신규 서비스의 첫 추적 체계를 3주 만에 구축했습니다.",b:["유입 경로 개요도와 UTM 표준화","사용자 질문 기반 이벤트 택소노미","가입부터 강의실 진입까지 GTM 태깅","경영진, 마케팅, 프로덕션 대시보드"],o:["이벤트 79개, 트리거 21개","외부 유입과 내부 행동 연결","DAU, MAU, Stickiness, 재방문 지표 대시보드화"],d:["런칭 일정에 맞춰 핵심 지표 수집을 우선했습니다.","BigQuery 연동을 테스트했지만 비용과 우선순위로 중단됐습니다.","데이터 인프라는 초기부터 활용 계획을 함께 설계해야 한다는 점을 배웠습니다."]}}],
["cx-automation",{en:{b:["Certificates and receipts generated as PDFs","Korean and foreign-language certificate branches","Duplicate prevention and issued-status marks","Cohort sheets for points and CRM messages"],o:["Issuing time: 5 minutes to 16 seconds","Zero manual entry errors after launch","CRM list preparation: 10 minutes to 1 minute","About 90% of off-hour work removed"],d:["Automated only the parts allowed by platform and API limits.","Added branching so different documents share one workflow."]},ko:{b:["수강확인증, 수료증, 영수증 PDF 생성","국문·외국어 수료증 분기","중복 방지와 발급 완료 표시","포인트와 CRM 대상 코호트 시트 생성"],o:["발급 시간 5분 → 16초","수기 오류·중복·누락 0건","CRM 대상자 정리 10분 → 1분","주말·근무 외 업무 약 90% 제거"],d:["플랫폼과 API 제한 안에서 자동화할 범위를 정했습니다.","문서 유형 분기로 하나의 흐름에서 처리했습니다."]}}]
].forEach(([id,x])=>{const p=PROJECTS.find(q=>q.id===id);["en","ko"].forEach(l=>Object.assign(p[l],x[l]))});
PROJECTS.push(
{id:"rfm-crm",cat:"crm",images:[],demo:null,tools:"Google Sheets · CRM workflow",en:{org:"Noisy Contents",t:"RFM segmentation and CRM workflow",s:"Tested targeted coupons across customer segments.",p:"CRM messages were not tailored to customer value and frequency.",r:"Segmented customers and designed messages and visuals.",b:["About 40K customers segmented","3×3 value and frequency matrix","Segment-specific message workflows"],o:["One direct purchase conversion","Early insight into coupon effectiveness by segment"],d:["Treated the low conversion as evidence to redesign the coupon strategy."]},ko:{org:"노이지 콘텐츠",t:"RFM 세그먼트·CRM 워크플로우",s:"고객 세그먼트별 쿠폰 메시지를 실험했습니다.",p:"고객 가치와 구매빈도에 맞춘 CRM 메시지가 없었습니다.",r:"세그먼트와 메시지, 이미지를 직접 설계했습니다.",b:["고객 약 4만 명 세분화","3×3 가치·빈도 매트릭스","세그먼트별 메시지 워크플로우"],o:["구매 전환 1건","세그먼트별 쿠폰 효과에 대한 초기 인사이트"],d:["낮은 전환 결과를 쿠폰 전략 재설계의 근거로 삼았습니다."]}},
{id:"lg-thinq",cat:"data",featured:1,images:["public/lg-1.webp","public/lg-2.webp","public/lg-3.webp","public/lg-4.webp"],demo:null,tools:"Python · KoSentenceBERT · KoELECTRA · K-Means · UMAP · Figma",en:{org:"LG DX School",t:"LG ThinQ service for parents",s:"Best Project Award: IoT service planning from 59,297 text records.",p:"Parents lacked one complete system for information, stress and child safety.",r:"Team project across data collection, preprocessing, text mining and service planning.",b:["Scraped 7 platforms","Built synonym and stop-word dictionaries","Compared embedding models","Clustered text into 4 groups with K-Means","Scored opportunities with importance and satisfaction"],o:["Best Project Award, Mar 2026","Defined target personas and a safety feature concept"],d:["Chose KoSentenceBERT because doc2vec clusters skewed toward one side.","Used elbow and silhouette scores to choose K=4.","Identified a limitation from relying only on text data."]},ko:{org:"LG DX School",t:"LG ThinQ 육아부부 IoT 서비스",s:"텍스트 59,297건으로 기획해 최우수상을 받은 프로젝트입니다.",p:"육아 정보 탐색, 스트레스, 아이 안전을 함께 해결하는 시스템이 없었습니다.",r:"팀에서 데이터 수집, 전처리, 텍스트 마이닝, 서비스 기획을 진행했습니다.",b:["7개 플랫폼 데이터 수집","동의어·불용어 사전 구축","임베딩 모델 비교","K-Means로 4개 군집 도출","중요도·만족도 기반 기회 점수 산출"],o:["2026년 3월 최우수상 수상","타깃 페르소나와 안전 기능 컨셉 도출"],d:["doc2vec 군집 쏠림을 확인해 KoSentenceBERT를 선택했습니다.","엘보우와 실루엣 점수로 K=4를 정했습니다.","텍스트 데이터에만 의존한 한계를 확인했습니다."]}});
PROJECTS.find(p=>p.id==="meta-x").featured=0;PROJECTS.find(p=>p.id==="voc").featured=0;
PROJECTS.sort((a,b)=>(b.featured||0)-(a.featured||0));


/* Updated from the project source code and Notion record. */
[["voc",{tools:"Selenium · KoELECTRA · Ko-SBERT · Kiwi · Supabase · GitHub Actions · Gemini · Streamlit",flow:{en:["Collect 5 communities","Sentiment and tags","Save to Supabase","Daily 2 p.m. analysis","Gemini insight","Dashboard"],ko:["5개 커뮤니티 수집","감성·태그 분류","Supabase 적재","매일 14시 분석","Gemini 인사이트","대시보드"]},en:{b:["Eight dashboard views: posts, trends, bubble chart, issue types, demand, AI issues, sentiment and network","Filters by community, category, source, period and keyword","Daily analysis on GitHub Actions at 2 p.m. KST","Rule-based issue tags with source-post drill-down","Demand queue for course planning","CSV export and anonymous usage logs"],d:["Counted each word once per post so repeated spam does not distort keyword stats.","Detected surges with a Z-score against past relative frequency.","Stored aggregates by community, category and source so filters stay aligned with source posts.","Sent only keywords and evidence sentences to the LLM, with an empty result when evidence is thin.","Used domain keywords to stop everyday words being tagged as speaker names.","Marked sentiment and network views as reference only because their accuracy is not yet stable."]},ko:{b:["게시글, 트렌드, 버블차트, 이슈 유형, 수요 큐, AI 이슈, 여론 온도계, 연관망 8개 화면","커뮤니티, 대분류, 세부 출처, 기간, 키워드 필터","GitHub Actions로 매일 14시 일일 분석 실행","룰 기반 이슈 태그와 원문 드릴다운","강의 기획용 수요 큐","CSV 다운로드와 익명 사용 로그"],d:["단어를 글 단위로 한 번만 세어 도배 글이 통계를 왜곡하지 않게 했습니다.","과거 상대 빈도 대비 Z-score로 급상승 키워드를 판단했습니다.","커뮤니티, 대분류, 세부 출처별 집계를 저장해 필터를 바꿔도 통계와 원문이 맞도록 했습니다.","LLM에는 키워드와 근거 문장만 전달하고, 근거가 부족하면 빈 결과를 반환하게 했습니다.","도메인 키워드 필터로 일상어가 연사명으로 잘못 태깅되는 문제를 줄였습니다.","감성과 연관망은 정확도가 안정적이지 않아 참고용으로 구분했습니다."]}}],
["cx-automation",{tools:"Google Apps Script · Google Sheets · Google Drive API",en:{t:"CX automation: 80% less repetitive work",s:"Jul–Aug 2025. Automated recurring document and CRM preparation work.",p:"About 90% of daily CX work was repetitive manual work, taking 1 to 2 hours a day including weekends.",o:["Issuing time: 3–5 minutes to an average of 16 seconds","Zero manual entry errors, duplicates or omissions","CRM list preparation: 10 minutes to about 1 minute","About 90% of off-hour work removed"],d:["Automated only the parts allowed by platform and API limits.","Added branching so different documents share one workflow.","Kept data extraction, registration and sending manual where permissions did not allow automation."]},ko:{t:"CX 자동화: 반복 업무 80% 절감",s:"2025.7~8. 반복 문서와 CRM 준비 업무를 자동화했습니다.",p:"CX 업무의 약 90%가 수기 반복 작업이었고, 주말을 포함해 하루 1~2시간이 들었습니다.",o:["발급 시간 3~5분 → 평균 16초","수기 오류·중복·누락 0건","CRM 대상자 정리 10분 → 약 1분","주말·근무 외 업무 약 90% 제거"],d:["플랫폼과 API 제한 안에서 자동화할 범위를 정했습니다.","문서 유형 분기로 하나의 흐름에서 처리했습니다.","권한이 없는 데이터 추출, 등록, 발송은 수기로 남겨 범위를 명확히 했습니다."]}}],
["meta-x",{en:{d:["Selected creatives with at least KRW 50K spend, 3 purchases and top-30% purchases per KRW 100K spend.","Excluded promotion campaigns so temporary offers did not distort creative performance.","Limited uploads to one paused test campaign, with human approval and a copy check required.","Logged each upload so a sheet failure could not cause duplicates."]},ko:{d:["지출 5만 원 이상, 구매 3건 이상, 10만 원당 결제수 상위 30%를 고성과 기준으로 삼았습니다.","프로모션 캠페인을 제외해 일시적 혜택이 소재 성과를 왜곡하지 않게 했습니다.","일시정지된 테스트 캠페인에만 올리고, 사람의 승인과 문안 검사를 거치게 했습니다.","업로드 로그를 남겨 시트 기록이 실패해도 중복 업로드되지 않게 했습니다."]}}]
].forEach(([id,x])=>{const p=PROJECTS.find(q=>q.id===id);if(x.tools)p.tools=x.tools;if(x.flow)p.flow=x.flow;["en","ko"].forEach(l=>{p[l].d=[...new Set([...(id==="meta-x"?(p[l].d||[]):[]),...x[l].d])];const {d:_,...r}=x[l];Object.assign(p[l],r)})});

for(let i=PROJECTS.length-1;i>=0;i--)if(["localized-slides","sms","open-report"].includes(PROJECTS[i].id))PROJECTS.splice(i,1);

/* Live2D results from the campaign retrospective. Revenue amounts stay private. */
(p=>{p.en.o=["99.6% of the revenue target reached","Second phase drove about 62% of revenue and 57% of orders in a shorter period","New-customer share of orders rose from 15.8% to 19.6%"];p.en.d=["Moved to a short coupon in the second phase after the first phase drew traffic but converted weakly.","Expanded in-app messages to four placements, including course and classroom pages.","Checked popups against holdout groups instead of crediting Braze-attributed revenue. Results were mixed: one placement was 0.96pp above holdout and two were below."];p.ko.o=["매출 KPI 99.6% 달성","2차가 더 짧은 기간에 매출의 약 62%, 거래의 약 57%를 견인","거래 중 신규 고객 비중 15.8% → 19.6%"];p.ko.d=["1차는 유입에 비해 전환이 낮아, 2차에 단기 쿠폰으로 긴급성을 높였습니다.","인앱 메시지를 강의 상세와 강의장을 포함한 4개 지면으로 확장했습니다.","브레이즈 기여 매출 대신 대조군과 비교해 팝업 효과를 판단했습니다. 1개 지면은 대조군보다 0.96%p 높았고 2개 지면은 낮아 결과가 엇갈렸습니다."]})(PROJECTS.find(p=>p.id==="promotion"));

/* CX automation details from the three Notion sub-projects. */
(p=>{p.images=["public/cx-1.webp","public/cx-2.webp","public/cx-3.webp","public/cx-4.webp"];p.cover="public/cx-2.webp";p.flow={en:["Form request","Hourly trigger","Route by document","Fill template","Save PDF","Mark as issued"],ko:["폼 신청","1시간 트리거","문서 유형 분기","템플릿 입력","PDF 저장","발급 완료 표시"]};
p.en.r="Identified the repetitive tasks, then designed and built each automation. I had no JavaScript experience and used ChatGPT from design through debugging.";
p.en.b=["Service A: attendance confirmations and year-end receipts, with templates chosen by request type and whether attendance rate was requested","Service B: German and Korean completion certificates, with level detection and course hours calculated from product names","Duplicate requests handled with _01 and _02 file names, plus an issued-status mark","Hourly triggers so requests arriving on weekends or at night were already saved to the shared drive","Daily sheets for point recovery and CRM created automatically before work","Signup-date cohorts sorted automatically into email and message send lists"];
p.en.o=["Document issuing: 3–5 minutes to an average of 16 seconds, up to 19 times faster","Zero manual entry errors, duplicates or omissions","Four documents a day: 12–20 minutes to under 1 minute","CRM list preparation: 10 minutes to about 1 minute","About 90% of off-hour work removed"];
p.en.d=["Started with the most repetitive, lowest-difficulty work.","Designed around sheets because platform policy limited direct API access.","Automated only the parts allowed by permissions, and left data extraction and sending manual.","Kept point recovery manual after a policy change on Aug 8 removed the need for filtering.","Some documents stayed manual where payment data was unavailable and volume was low."];
p.ko.r="반복 업무를 찾아 자동화를 직접 설계하고 구축했습니다. JavaScript 경험이 없는 상태에서 ChatGPT를 활용해 설계부터 디버깅까지 수행했습니다.";
p.ko.b=["A 서비스: 수강확인증과 연말정산 영수증, 신청 유형과 수강률 기재 여부에 따라 템플릿 분기","B 서비스: 독문·국문 수료증, 상품명 기반 레벨 판별과 수강 시간 자동 계산","중복 신청은 _01, _02 파일명으로 구분하고 발급 완료 표시","1시간 트리거로 주말·야간 신청 건도 공유 드라이브에 자동 저장","포인트 회수와 CRM용 일일 시트를 업무 시작 전에 자동 생성","가입일 코호트를 이메일·메시지 발송 대상으로 자동 분류"];
p.ko.o=["문서 발급 3~5분 → 평균 16초, 최대 19배 단축","수기 오류·중복·누락 0건","하루 4건 기준 12~20분 → 1분 미만","CRM 대상자 정리 10분 → 약 1분","주말·근무 외 업무 약 90% 제거"];
p.ko.d=["반복성이 높고 난이도가 낮은 업무부터 자동화했습니다.","플랫폼 정책상 직접 API 접근이 제한되어 시트 중심으로 설계했습니다.","권한 안에서 가능한 범위만 자동화하고 데이터 추출과 발송은 수기로 남겼습니다.","8월 8일 정책 변경으로 필터링이 필요 없어진 포인트 회수는 수기로 유지했습니다.","결제 데이터를 확보할 수 없고 발급량이 적은 일부 문서는 수기로 유지했습니다."]})(PROJECTS.find(p=>p.id==="cx-automation"));

/* Custom Braze in-app messages. Sample copy and links, real campaign rates. */
PROJECTS.push({id:"braze-custom",cat:"crm",images:[],cover:"public/braze-coupon.webp",demo:"demos/braze-coupon.html",tools:"Braze Custom HTML · Liquid · JavaScript · CSS · A/B testing",flow:{en:["Basic slide-up","A/B test motion","Higher clicks","More exits found","Add deadline offer","Fewer exits"],ko:["기본 슬라이드업","모션 A/B 테스트","클릭률 상승","이탈 증가 확인","마감 혜택 결합","이탈 감소"]},
en:{org:"Coloso",demoNote:"Rates are from real campaigns. Copy, timers and links are samples.",t:"Braze custom in-app messages",s:"Tested how motion and urgency change clicks and exits.",p:"Promotion messages needed more attention, but a louder popup could also interrupt people.",r:"Planned, built and tested the messages in Braze Custom HTML.",b:["Slide-up with a live countdown and animated ticket","Floating coupon that bounces, pauses on hover and shows LAST CALL in the final hour","Tap-to-tear coupon that reveals an expiry notice","Automatic wording changes near the deadline and hiding afterward","Separate logs for clicks, close buttons and background taps"],o:["Floating popup CTR 10.30% vs 6.03% for the basic slide-up, about 1.7 times higher","Deadline message reached a 31.27% CTR and 19.81% conversion rate, the highest click rate of all campaigns","Background-tap closes: 65.06% in the A/B test to 19.54% in the deadline message"],d:["Sent 99% of traffic to the floating popup, so the two A/B groups were very different in size.","Tracked background taps as well as CTR, which showed motion also raised closes to 65%.","Paired the deadline message with a coupon so people had a clear reason to act.","Ran the deadline message at 100%, so its rates are not a control-group comparison.","Ignored repeat taps after tearing so one action would not close the message or count twice."]},
ko:{org:"콜로소",demoNote:"수치는 실제 캠페인 결과이고, 문구와 타이머, 링크는 샘플입니다.",t:"브레이즈 커스텀 인앱 메시지",s:"모션과 마감 긴급성이 클릭과 이탈을 어떻게 바꾸는지 검증했습니다.",p:"프로모션 메시지의 주목도를 높여야 했지만, 강한 팝업은 사용자를 방해할 수도 있었습니다.",r:"브레이즈 Custom HTML로 메시지를 기획, 구현, 테스트했습니다.",b:["실시간 카운트다운과 티켓 애니메이션을 넣은 슬라이드업","화면을 오가다 마우스를 올리면 멈추고, 마감 1시간 전 LAST CALL로 바뀌는 쿠폰","누르면 찢어지며 소멸 안내가 드러나는 쿠폰","마감에 맞춘 문구 자동 전환과 마감 후 미노출","클릭, 닫기, 배경 탭 분리 기록"],o:["움직이는 팝업 클릭률 10.30%, 기본 슬라이드업 6.03% 대비 약 1.7배","마감 어전시 메시지 클릭률 31.27%, 전환율 19.81%, 전체 캠페인 중 최고 클릭률","배경 탭 종료율 A/B 테스트 65.06% → 마감 어전시 19.54%"],d:["움직이는 팝업에 트래픽 99%를 배분해 두 그룹의 규모 차이가 컸습니다.","CTR뿐 아니라 배경 탭 종료를 함께 봐서, 모션이 종료율도 65%까지 높인다는 점을 확인했습니다.","마감 메시지는 쿠폰과 결합해 행동할 이유를 분명히 했습니다.","마감 메시지는 100% 집행이라 대조군 비교 결과가 아닙니다.","찢은 직후의 연속 탭을 무시해 한 번의 행동이 닫힘이나 중복 집계로 이어지지 않게 했습니다."]}});

/* Display order. Deutsch Tiles is shown separately as a personal product. */
const PROJECT_ORDER=["launch-workspace","crm-dashboard","braze-custom","meta-x","voc","refund","promotion","ga4-gtm","migration","lg-thinq","cx-automation","rfm-crm"];
const PRODUCT=PROJECTS.find(p=>p.id==="deutsch-tiles");
const LISTED=PROJECT_ORDER.map(id=>PROJECTS.find(p=>p.id===id));
LISTED.forEach(p=>{p.featured=["launch-workspace","crm-dashboard","meta-x"].includes(p.id)?1:0});
UI.en.productLabel="Personal product";UI.ko.productLabel="직접 만든 제품";

/* Nov 12 update from the work log. Selection rules, UTM rules and dashboard taxonomy came from the team lead, so they are described as applied, not designed. */
(()=>{const g=id=>PROJECTS.find(p=>p.id===id),set=(id,l,x)=>Object.assign(g(id)[l],x);
set("launch-workspace","en",{o:["Report generator: 115 reports by 9 teammates in about 8 weeks","About 600 progress records across 103 courses in about 3.5 months, around 10 monthly users","Category-level sales added to the launch screen"]});
set("launch-workspace","ko",{o:["리포트 생성기: 약 8주간 팀원 9명이 115건 사용","약 3.5개월간 103개 코스, 약 600건의 진척 기록, 월 10여 명 사용","오픈 화면에 카테고리별 매출 반영"]});
set("meta-x","en",{r:"Built the pipeline end to end and applied the team's selection and UTM rules.",d:["Dropped AI-generated creatives and reused proven originals.","Applied the team's high-performer rules: at least KRW 50K spend, 3 purchases and top 30% per KRW 100K spend, excluding promotion campaigns.","Switched uploads to the X Ads MCP after the REST API was blocked by permissions.","Found that X counts ad text before link shortening, then moved to website cards with step-by-step text trimming.","Replaced a late-running GitHub schedule with an event chain: GA4 collection triggers labeling, which triggers image extraction and candidates.","Excluded early-bird, limited-time, seminar, expired and carousel ads from candidates.","Kept human approval and paused uploads, and logged each upload to prevent duplicates."]});
set("meta-x","ko",{r:"파이프라인을 처음부터 끝까지 구축하고, 팀의 선별 기준과 UTM 규칙을 적용했습니다.",d:["AI 소재 생성 대신 검증된 원본을 쓰도록 방향을 바꿨습니다.","팀의 고성과 기준(지출 5만 원 이상, 구매 3건 이상, 10만 원당 결제수 상위 30%, 프로모션 제외)을 적용했습니다.","REST API가 권한 문제로 막혀 X Ads MCP 경로로 업로드를 전환했습니다.","링크 단축 전 원문 기준으로 글자 수를 세는 문제를 발견해 웹사이트 카드와 단계별 줄이기로 해결했습니다.","늦게 도는 GitHub 예약 실행을 GA4 수집 → 라벨링 → 이미지 추출 → 후보 생성 연쇄 실행으로 바꿨습니다.","얼리버드, 기간 한정, 세미나, 만료, 캐러셀 광고를 후보에서 제외했습니다.","사람의 승인과 일시정지 업로드를 유지하고, 업로드 로그로 중복을 막았습니다."]});
const V=g("voc");V.en.b=[...V.en.b,"Auto-tagging at collection: 18 categories and 12 issue tags","Scraper results sent to Slack","YouTube trend section in pilot"];V.ko.b=[...V.ko.b,"수집 시점 자동 태깅: 대분류 18종, 이슈 태그 12종","스크래퍼 실행 결과 슬랙 발송","유튜브 트렌드 섹션 파일럿 중"];
V.en.d=[...V.en.d,"Fixed silent upsert failures caused by duplicate keys within a batch across 5 scrapers.","Restored Arca Live and Ruliweb collection after finding 5 of 8 channels misconfigured and relevance-sorted search.","Built YouTube collection in Python to reuse the existing classification logic, with separate tables."];
V.ko.d=[...V.ko.d,"배치 안 중복 키로 저장이 통째로 실패하던 문제를 5개 스크래퍼에서 해결했습니다.","채널 8개 중 5개 오설정과 관련도순 정렬 문제를 찾아 아카라이브·루리웹 수집을 복구했습니다.","기존 분류 로직을 재사용하려고 유튜브 수집을 Python으로 만들고 테이블을 분리했습니다."];
const B=g("braze-custom");
B.en.b=[...B.en.b,"Secret slide-up shown only to X visitors, targeted with Liquid"];B.ko.b=[...B.ko.b,"Liquid로 X 유입자에게만 보이는 시크릿 슬라이드업"];
B.en.o=[...B.en.o,"Course promotion popup: 9.09% conversion vs 7.17% for the holdout, about 26.7% higher"];B.ko.o=[...B.ko.o,"개별강의 프로모션 팝업: 전환율 9.09% vs 대조군 7.17%, 약 26.7% 상승"];
B.en.d=["Traffic ended up about 99% on the floating popup, so the two A/B groups were very different in size.","Tracked background taps as well as CTR, which showed motion also raised closes to 65%.","Paired the deadline message with a coupon so people had a clear reason to act.","Ran the deadline message at 100%, so its rates are not a control-group comparison.","Found that popups underperformed holdouts for high-intent visitors and small audiences, which became the basis for exclusion rules.","Used a static slide-up for 69 coupon holders, reaching 25% conversion: readability beat motion for a small, engaged group.","Fixed a popup that never showed: the (?i) regex flag is not supported in browser JavaScript."];
B.ko.d=["트래픽이 움직이는 팝업에 약 99% 쏠려 두 그룹의 규모 차이가 컸습니다.","CTR뿐 아니라 배경 탭 종료를 함께 봐서, 모션이 종료율도 65%까지 높인다는 점을 확인했습니다.","마감 메시지는 쿠폰과 결합해 행동할 이유를 분명히 했습니다.","마감 메시지는 100% 집행이라 대조군 비교 결과가 아닙니다.","고관여 유입과 소규모 타겟에선 팝업이 대조군보다 낮아, 노출 제외 기준의 근거로 삼았습니다.","쿠폰 미사용자 69명에겐 정적 슬라이드업으로 전환율 25%를 기록해, 소수 고관여 타겟엔 가독성이 유리하다는 점을 확인했습니다.","팝업이 뜨지 않던 문제를 브라우저 JS가 (?i) 정규식 플래그를 지원하지 않는 데서 찾아 해결했습니다."];
})();

/* Ojeommeo: second personal product, shown with Deutsch Tiles. */
PROJECTS.push({id:"ojeommeo",cat:"side",images:[],demo:null,link:"https://ojeommeo.vercel.app/",tools:"Next.js · Supabase · Kakao Local API · Kakao Maps · Vercel · Web Audio",flow:{en:["Set office address","Collect nearby places","Filter by time and food","Card roulette","Decide","Directions"],ko:["회사 주소 설정","근처 장소 수집","시간·음식 필터","카드 룰렛","결정","길찾기"]},
en:{org:"Personal project",t:"Ojeommeo: lunch roulette",s:"A web app that picks a lunch spot near your office with a card roulette, then opens directions.",p:"Choosing where to eat is a small daily decision for office workers, and map apps show too many options to settle it quickly.",r:"Planned, designed, built and operated it solo with generative AI, from data and security to motion and analytics.",b:["Card roulette over nearby restaurants and cafes within a chosen walking time","Cuisine chips and lunch, dinner and drinks modes","One-tap 'not open now' report that hides a place at that hour for everyone","Directions handed off to Kakao Map or Naver Map","Growth card that rewards decisions and reviews","In-app browser escape, home-screen install guide and anonymous funnel and retention events"],o:["Launched in November 2026","Usage results to be added"],d:["Kept all data behind server routes: the database blocks direct browser access and the API rejects requests from other sites.","Used a three-level cache (device, database, Kakao) on a 300m grid to stay within the free API quota.","Picked the winner before the animation, so the roulette effect cannot change the result.","Gave growth points only for decisions and reviews, not spins, to prevent tapping for points.","Estimated walking time from distance with a 1.35 detour factor at 67m per minute.","Carried the device ID through the in-app browser escape so return visits are not lost.","Generated sound effects with Web Audio, so the app ships no audio files."]},
ko:{org:"개인 프로젝트",t:"오점머: 점심 룰렛",s:"회사 근처 식당을 카드 룰렛으로 골라주고 길찾기까지 연결하는 웹앱입니다.",p:"직장인에게 점심 메뉴 선택은 매일 반복되는 작은 고민이고, 지도 앱은 선택지가 너무 많아 빨리 정하기 어렵습니다.",r:"생성형 AI를 활용해 데이터, 보안, 모션, 분석까지 혼자 기획·디자인·구축·운영했습니다.",b:["걷는 시간 안의 식당·카페를 카드 룰렛으로 추천","음식 종류 칩과 점심·저녁·술 모드","'지금 영업 안 해요' 1탭 신고로 그 시간대 모두에게 제외","카카오맵·네이버지도 길찾기 연결","결정과 후기로 자라는 성장 카드","인앱 브라우저 탈출, 홈 화면 설치 안내, 익명 퍼널·재방문 이벤트"],o:["2026년 11월 출시","사용 성과 추가 예정"],d:["모든 데이터를 서버 라우트 뒤에 두어 브라우저가 DB에 직접 접근하지 못하고, 다른 사이트의 API 요청은 차단했습니다.","약 300m 격자와 기기·DB·카카오 3단 캐시로 무료 API 쿼터 안에서 운영했습니다.","당첨을 먼저 정하고 룰렛은 연출만 맡겨 효과가 결과를 바꾸지 못하게 했습니다.","성장 점수는 돌리기가 아니라 결정과 후기에만 줘서 연타를 막고 후기를 유도했습니다.","걷는 시간은 직선 거리에 우회 계수 1.35, 분당 67m로 추정했습니다.","인앱 브라우저를 탈출할 때 기기 ID를 넘겨 재방문 추적이 끊기지 않게 했습니다.","효과음을 Web Audio로 합성해 음원 파일 없이 동작하게 했습니다."]}});
const PRODUCTS=["deutsch-tiles","ojeommeo"].map(id=>PROJECTS.find(p=>p.id===id));

/* Dec 23 update: December work, priority order and interactive process diagrams.
   Public version: no revenue amounts, no internal sheet or campaign names, no customer data. */
(()=>{const g=id=>PROJECTS.find(p=>p.id===id);
const add=p=>{if(!g(p.id))PROJECTS.push(p)};

add({id:"x-migration",cat:"automation",images:[],demo:null,tools:"Python · X Ads API · Google Apps Script · Google Sheets",
en:{org:"Coloso",t:"X ads migration: 7,990 targeting rules in one run",s:"Rebuilt live X campaigns under a new payment setup before a fixed deadline.",
p:"After the agency contract changed, every live X campaign had to be set up again under a new insertion order. Doing it by hand meant hundreds of ads and thousands of targeting rules, with a Dec 1 deadline.",
r:"Built the data collection, UTM conversion, automatic creation of campaigns, ad groups and ads, the review sheet and the upload script. The performance team set the scope and reviewed each step.",
b:["Collected about 3,200 ads with their campaigns, ad groups, posts, cards and targeting through the X Ads API, linked by ID","Exclusion rules for paused campaigns, promotion and early-bird ads, and carousels without a landing URL","Converted about 3,000 rows to the new UTM convention, numbering creatives whose key point repeated","Plan preview before every run, resumable runs that skip what already exists, and a stop when a name clashes with a manually made campaign","Everything created paused, so a person turns it on"],
o:["9 campaigns, 87 ad groups, 200 ads and 7,990 targeting rules migrated","Done within the Dec 1 deadline after a one-campaign pilot and team review","Only 2 of 7,992 targeting rules needed a manual check"],
d:["Created objects cannot be deleted, so a single paused campaign went first and the bulk run waited for sign-off.","Kept ad names equal to utm_content, because renaming them would break the link to tracking.","Retrospective: filter rules lived in three places and the counts drifted apart. Reading straight from the API and using the sheet only for mapping and results would have been simpler."]},
ko:{org:"콜로소",t:"X 광고 이관 자동화: 타게팅 7,990건 일괄 세팅",s:"운영 중인 X 캠페인을 새 지불 수단으로 마감 안에 다시 세팅했습니다.",
p:"대행사 계약이 바뀌면서 운영 중인 X 캠페인을 새 I/O(지불 수단)로 모두 다시 세팅해야 했습니다. 수작업이면 광고 수백 건과 타게팅 수천 건이었고, 마감은 12월 1일이었습니다.",
r:"데이터 수집, UTM 변환, 캠페인·광고그룹·광고 자동 생성, 검수 시트, 업로드 스크립트를 맡았습니다. 범위 결정과 검수는 퍼포먼스 팀이 했습니다.",
b:["X Ads API로 광고 약 3,200건과 캠페인·광고그룹·게시물·카드·타게팅을 수집해 ID로 연결","일시정지 캠페인, 프로모션·얼리버드 광고, 링크 없는 캐러셀을 빼는 제외 규칙","약 3,000행을 새 UTM 규칙으로 변환하고, 키포인트가 겹치는 소재는 번호로 구분","실행 전 계획 미리보기, 중단돼도 이어서 실행(이미 만든 건 건너뜀), 수동 생성 캠페인과 이름이 겹치면 중단","모두 일시정지 상태로 생성해 켜기는 사람이 담당"],
o:["캠페인 9·광고그룹 87·광고 200·타게팅 7,990건 이관","캠페인 1개 시험 업로드와 팀 검수를 거쳐 12월 1일 마감 안에 완료","타게팅 7,992건 중 수동 확인이 필요한 건은 2건"],
d:["한 번 만들면 삭제할 수 없어서 일시정지 캠페인 1개로 먼저 검증하고, 승인 후 일괄 생성했습니다.","소재명은 utm_content 값과 같게 유지했습니다. 이름만 바꾸면 추적 주소와 어긋나기 때문입니다.","회고: 필터 규칙이 세 곳에 나뉘어 숫자가 어긋났습니다. API에서 바로 읽고 시트는 매핑과 결과 기록에만 쓰는 구조가 더 단순했을 것입니다."]}});

add({id:"page-pipeline",cat:"data",images:[],demo:null,tools:"Python · Playwright · Google Apps Script · GitHub Actions",
en:{org:"Coloso",t:"Course pages to LLM-ready data in 3 regions",s:"Turned about 3,800 course pages into clean, section-level text for catalog-feed ad copy.",
p:"The global team needed course details to write catalog-feed ad copy, but the details only existed inside each course page.",
r:"Owned steps 1 and 2 of a five-step flow: collection and LLM-ready cleanup. Copywriting, design templates and ad setup belonged to the requesting team.",
b:["Read-only Apps Script builds the URL master from the course issue sheets","Python collects each page without an LLM and splits it into sections","Parser for a newer page template whose speaker and tool blocks load in hidden streaming chunks","Pages that return a 404 view with status 500 are marked as missing instead of failing","Cleanup keeps the original wording and records how many tokens it saved","Monthly GitHub Actions run picks up only new courses, with keys in repository secrets"],
o:["First batch delivered about one day after the request","994 global, 1,102 Japanese and 1,742 Korean courses cleaned","About 45–48% fewer tokens for global and Japanese pages (estimated from character counts)","First batch used for copy on about 131 game-dev courses"],
d:["Traced 5 failed URLs to outdated slugs in the source sheet rather than patching the scraper.","Low match rates came from a narrow request list, so the scope was widened to every course.","Source sheets stay read-only and only empty cells are filled.","When the requester hit the daily Gemini limit after 10 calls, I wrote up batching, paid tiers and the Batch API as options."]},
ko:{org:"콜로소",t:"3개 리전 상세페이지 수집·LLM용 정제",s:"강의 상세페이지 약 3,800개를 카탈로그 광고 카피에 쓸 섹션별 텍스트로 바꿨습니다.",
p:"글로벌 TF가 카탈로그 피드 광고 카피를 쓰려면 강의 정보가 필요했지만, 그 정보는 상세페이지 안에만 있었습니다.",
r:"전체 5단계(수집 → 정제 → 카피 → 템플릿 → 광고 세팅) 중 수집과 LLM용 정제를 맡았습니다. 나머지는 요청 팀의 영역입니다.",
b:["이슈 시트를 조회만 하는 GAS로 URL 마스터 생성","파이썬이 LLM 없이 페이지를 수집하고 섹션별로 분류","연사·사용 툴 정보가 숨은 스트리밍 블록에 들어가는 신규 템플릿 파싱","404 화면을 500으로 돌려주는 페이지는 실패 대신 '페이지 없음'으로 분리","원문은 고치지 않고 정제하며, 줄어든 토큰 수를 함께 기록","GitHub Actions가 매월 신규 강의만 처리, 키는 저장소 Secrets로 관리"],
o:["1차 요청분을 요청 후 약 하루 만에 전달","GL 994·JP 1,102·KR 1,742개 강의 정제","GL·JP 토큰 약 45~48% 절감(글자 수 기반 추정)","1차 데이터가 게임제작 강의 약 131건의 카피 작성에 쓰임"],
d:["수집 실패 5건은 스크래퍼를 고치지 않고, 원천 시트에 남은 구 슬러그가 원인임을 찾아 해결했습니다.","매칭률이 낮았던 원인이 요청 목록의 범위에 있어, 전체 강의로 넓혔습니다.","원천 시트는 조회만 하고 빈칸만 채웁니다.","담당자의 Gemini 호출이 10건 만에 일일 한도에 막혀, 묶음 호출·결제 등급·Batch API를 대안으로 정리해 전달했습니다."]}});

add({id:"solapi",cat:"automation",images:[],demo:null,tools:"Google Apps Script · Solapi API · KakaoTalk notifications",
en:{org:"Coloso",t:"Zapier replaced with Apps Script for KakaoTalk alerts",s:"Sign-ups now get a KakaoTalk message within a minute, without a paid automation subscription.",
p:"Every sign-up for a free live session went through a paid Zapier flow to send a KakaoTalk notification.",
r:"Designed and built the replacement, tested it, and run it in production.",
b:["Read-only access to the sign-up response sheet","Apps Script trigger picks up new rows and calls the Solapi API","Master sheet maps each course to its message template","Test tab used before each new course goes live","Same structure scales to new industries by swapping template variables"],
o:["Messages arrive within about a minute of sign-up","1,991 messages sent in the first 9 days","Apps Script itself costs nothing; the subscription saving will be confirmed from the invoice"],
d:["Kept the original response tab read-only so the form data stays untouched.","Treated the saving as an estimate until the actual Zapier plan and invoice are checked."]},
ko:{org:"콜로소",t:"재피어 → GAS 알림톡 자동 발송 대체",s:"신청 후 1분 안에 알림톡이 가고, 유료 자동화 구독이 필요 없어졌습니다.",
p:"무료 라이브 신청이 들어올 때마다 유료 재피어(Zapier)를 거쳐 알림톡을 보내고 있었습니다.",
r:"대체 구조를 설계·구축하고 테스트한 뒤 실제 운영하고 있습니다.",
b:["신청 응답 시트는 조회만","GAS 트리거가 새 행을 감지해 솔라피 API 호출","강의별 알림톡 템플릿을 매핑하는 마스터 시트","새 강의는 테스트 탭에서 먼저 확인","업종이 늘어도 템플릿 변수만 바꿔 같은 구조로 확장"],
o:["신청 후 약 1분 안에 알림톡 도착","운영 첫 9일 동안 1,991건 발송","GAS 자체 비용 0원, 구독료 절감액은 청구서로 확정 예정"],
d:["원본 응답 탭은 조회만 해서 신청 데이터를 건드리지 않게 했습니다.","재피어 실제 플랜과 청구서를 확인하기 전까지 절감액은 추정치로만 다룹니다."]}});

add({id:"crm-report",cat:"data",images:[],demo:null,tools:"Google Apps Script · Braze API · Bitly API",
en:{org:"Coloso",t:"CRM text-message reporting on autopilot",s:"Send counts and clicks now land in the launch report every morning.",
p:"For every launch, someone looked up text-message send counts in Braze and clicks in three Bitly accounts, then copied them into the report.",
r:"Designed and built the daily job and its safety rules.",
b:["9 a.m. job collects Braze send counts and Bitly clicks across three accounts","10 a.m. job fills clicks for UTM-tagged SMS links","Only launch messages are counted; coupon, sold-out and reminder messages are excluded by keyword","Values refresh until day 7 after launch, then only empty cells are filled","Values typed by people are never overwritten, and every sum is logged with its sources","Stops calling Bitly when an account nears its monthly API limit, so link shortening keeps working"],
o:["Manual lookups and copy-paste removed","Found manual counts running about 16% below Braze send counts on some courses"],
d:["Chose send count from Braze as the single source, because the manual numbers measured something else."]},
ko:{org:"콜로소",t:"CRM 문자 성과 자동 취합",s:"문자 발송 수와 클릭수가 매일 아침 오픈 리포트에 자동으로 들어갑니다.",
p:"오픈마다 담당자가 Braze에서 발송 수를, 비틀리 3개 계정에서 클릭수를 찾아 리포트에 옮겨 적었습니다.",
r:"일일 자동 기입과 안전 규칙을 설계·구축했습니다.",
b:["매일 9시 Braze 발송 수와 비틀리 3개 계정 클릭수 취합","매일 10시 UTM 문자 링크 클릭수 기입","오픈 문자만 집계하고 쿠폰·완판·안내 문자는 제외 단어로 거름","오픈 7일 전까지는 갱신하고, 이후엔 빈칸만 채움","사람이 쓴 값은 덮어쓰지 않고, 합산 출처를 로그로 남김","계정별 월 API 한도에 닿으면 조회를 멈춰 사내 링크 단축 여유 확보"],
o:["수기 조회·복사 업무 제거","일부 강의에서 수기 값이 Braze 발송 수보다 약 16% 낮은 차이 발견"],
d:["수기 값은 다른 지표를 옮긴 것으로 보여, Braze 발송 수를 기준 값으로 정했습니다."]}});

add({id:"best-creative",cat:"data",images:[],demo:null,tools:"Google Apps Script · Meta API · GA4 API · Gemini API",
en:{org:"Coloso",status:"Draft under review",t:"Monthly best-creative report",s:"Picks the top paid creative per category each month and drafts the insight for review.",
p:"Picking last month's best creatives and writing why they worked took a marketer's time every month, and ad numbers alone gave an LLM too little to reason with.",
r:"Designed the selection rules with the team and built the monthly pipeline.",
b:["Daily Meta and GA4 collection","Monthly roll-up on the 5th at 9 a.m.","Purchase best: Meta purchases, then GA payments, then cost per purchase","Traffic best: GA sessions, then CTR","Course pages summarized into JSON (target, pain point, promise, USP, hook) and joined by slug and course ID","LLM drafts insights and to-do / not-to-do lists for a person to review"],
o:["Runs every month in the same format","First draft shared; results are not counted until review is done"],
d:["Added course-page context because ad metrics alone made the insights generic.","Marks creatives that win both lists, and how many months in a row they won.","Never overwrites what a person already wrote."]},
ko:{org:"콜로소",status:"초안 검수 중",t:"월간 베스트 소재 리포트",s:"매월 카테고리별 고성과 소재를 고르고, 인사이트 초안까지 만들어 검수에 넘깁니다.",
p:"지난달 베스트 소재를 고르고 이유를 정리하는 데 매달 시간이 들었고, 광고 수치만으로는 LLM이 근거 있는 인사이트를 쓰기 어려웠습니다.",
r:"팀과 선정 기준을 정하고 월간 파이프라인을 구축했습니다.",
b:["메타·GA4 데일리 수집","매월 5일 9시 월간 집계","구매 BEST: 메타 구매수 → GA 결제수 → CPP 순","유입 BEST: GA 세션 → CTR 순","상세페이지를 JSON(타겟, 페인포인트, 약속, USP, 훅)으로 정리해 슬러그·코스 ID로 연결","LLM이 인사이트와 TO DO / NOT TO DO 초안을 쓰고 사람이 검수"],
o:["매월 같은 형식으로 자동 생성","첫 초안 공유, 검수 전이라 성과 수치로는 쓰지 않음"],
d:["광고 수치만 넣으면 인사이트가 뻔해져서 상세페이지 맥락을 함께 넣었습니다.","두 목록에서 모두 1위인 소재와 연속 선정 개월 수를 표시합니다.","사람이 이미 쓴 값은 덮어쓰지 않습니다."]}});

add({id:"academy",cat:"automation",images:[],demo:null,tools:"Python · Selenium · Gemini API · Google Apps Script · Slack API",
en:{org:"Coloso",t:"Instructor class tracker for 11 academies",s:"Replaced a weekly manual check of instructors' classes with daily collection and alerts.",
p:"Every Thursday, planners visited outside academies one by one to record which instructors were teaching and whether classes were full. The record covered about 741 instructors.",
r:"Built the collection logic and now run and maintain the pipeline. The scoring that uses this data belongs to the planning team.",
b:["Scrapers for 11 academies across Naver Cafe boards and academy websites","Gemini reads timetable images into class, time and status","Upserts by a unique post key, so re-runs never duplicate rows","Monitoring wrapper checks sessions, classifies failures and verifies missed posts without touching the scrapers","Sheet button starts a local scraper through a signal cell","Weekly Slack summary for planners; per-run failures go only to me"],
o:["Weekly manual record of about 741 instructors automated","New, paused and returning instructors flagged automatically"],
d:["Treated flagging an existing instructor as new as the worst error, so new names are checked against the hand-kept sheet first.","Alerts skip time changes and only report new instructors, status changes, breaks and class-count changes.","Academy accounts shown next to an instructor are not stored as the instructor's own social account."]},
ko:{org:"콜로소",t:"외부 아카데미 강사·수업 수집",s:"매주 수기로 확인하던 강사 수업 현황을 매일 수집하고 변동만 알림으로 보냅니다.",
p:"기획팀이 매주 목요일 외부 아카데미를 하나씩 들어가 강사 수업과 마감 여부를 기록했습니다. 대상은 강사 약 741명이었습니다.",
r:"수집 로직 구축에 참여했고, 지금은 파이프라인 운영·관리를 맡고 있습니다. 이 데이터를 쓰는 스코어링은 기획팀 영역입니다.",
b:["네이버 카페와 아카데미 사이트 11곳 수집기","Gemini가 시간표 이미지를 반·시간·상태로 변환","게시글 고유 키로 upsert해 재실행해도 중복 없음","기존 수집기는 그대로 두고 감싸는 모니터링(세션 확인, 실패 분류, 누락 검증)","시트 버튼으로 로컬 수집기를 원격 실행","기획팀엔 주간 요약만, 실행별 실패 알림은 본인 DM으로 분리"],
o:["강사 약 741명 주간 수기 기록을 자동화","신규·휴강·복귀 강사를 자동으로 구분"],
d:["원본에 있는 강사를 신규로 잘못 잡는 것을 가장 심각한 오류로 보고, 신규 후보는 수기 원본과 먼저 대조합니다.","알림은 신규, 상태 변경, 휴강·이탈, 반 증감만 보내고 수업 시간 변경은 뺐습니다.","게시글의 학원 공식 계정은 강사 개인 SNS로 저장하지 않습니다."]}});

/* Updated numbers on existing projects. */
Object.assign(g("launch-workspace").en,{o:["Report generator: 174 reports by 9 teammates in about 13 weeks, 85% by others","736 progress records across 127 courses in about 4.4 months","1,170 Slack task alerts across 190 courses; median reply 3.8 hours, 73% within a day"]});
Object.assign(g("launch-workspace").ko,{o:["리포트 생성기: 약 13주간 팀원 9명이 174건 사용, 85%가 다른 팀원","약 4.4개월간 127개 코스에 진척 기록 736건","슬랙 작업 알림 1,170건(190개 코스), 응답 중앙값 3.8시간, 73%가 하루 안에 응답"]});
Object.assign(g("meta-x").en,{o:["3,130 creatives narrowed to 410 high performers","19 approved creatives uploaded to category ad groups; tested and signed off, waiting for launch"]});
Object.assign(g("meta-x").ko,{o:["소재 3,130개 중 고성과 410개 선별","승인된 소재 19개를 카테고리별 광고그룹에 업로드, 테스트·컨펌 완료 후 운영 시작 대기"]});

PROFILE.en.title="Marketing Ops & CRM Automation";
PROFILE.ko.title="Marketing Ops·CRM 자동화 마케터";
PROFILE.en.summary="I connect customer data to CRM execution and automation, and build the pipelines with generative AI.";
PROFILE.ko.summary="고객 데이터를 CRM 실행과 자동화로 연결하고, 그 파이프라인을 생성형 AI로 직접 구축합니다.";
IMPACT.en=[["7,990","Targeting rules migrated by script before a fixed deadline"],["+26.7%","Conversion vs holdout from an in-app promotion"],["5.5% → 2.7%","Refund rate of Service A in three months"],["3,838","Course pages turned into LLM-ready data"],["< 1 min","Sign-up to KakaoTalk message, 1,991 sent in 9 days"],["174","Reports built in the launch workspace by 9 teammates"],["5 min → 16 sec","Certificate issuing time"],["72K","Community posts and comments collected"]];
IMPACT.ko=[["7,990건","마감 안에 스크립트로 이관한 X 타게팅"],["+26.7%","인앱 프로모션의 대조군 대비 전환율"],["5.5% → 2.7%","3개월 만의 A 서비스 환불률"],["3,838개","LLM용 데이터로 정제한 강의 상세페이지"],["1분 이내","신청 후 알림톡 도착, 9일간 1,991건"],["174건","팀원 9명이 워크스페이스에서 만든 리포트"],["5분 → 16초","증명서 발급 시간"],["7.2만 건","수집한 커뮤니티 글과 댓글"]];
EXPERIENCE.en[0][3]=["Built internal launch, CRM, ad and data pipelines with generative AI, 29 projects in 9 months.","Migrated 200 X ads and 7,990 targeting rules by script within a fixed deadline.","Turned about 3,800 course pages in 3 regions into LLM-ready data for catalog ads.","Planned and ran promotions from concept to design, creative and in-app setup."];
EXPERIENCE.ko[0][3]=["강의 오픈, CRM, 광고, 데이터 파이프라인을 생성형 AI로 기획·구축했습니다(9개월간 과제 29개).","X 광고 200건과 타게팅 7,990건을 스크립트로 마감 안에 이관했습니다.","3개 리전 강의 상세페이지 약 3,800개를 카탈로그 광고용 LLM 데이터로 정제했습니다.","프로모션 기획부터 디자인, 소재 제작, 인앱 세팅까지 운영했습니다."];
})();

/* Interactive process diagrams. Step = [kind, tool, en title, en detail, ko title, ko detail].
   kind: a = automated, h = person, c = check or safeguard, o = outcome. */
const FLOWS={
"x-migration":[
["a","X Ads API","Collect everything","Campaigns, ad groups, about 3,200 ads, posts, cards and targeting, linked by ID.","전체 수집","캠페인, 광고그룹, 광고 약 3,200건, 게시물, 카드, 타게팅을 ID로 연결해 수집합니다."],
["c","Python","Apply exclusions","Drop paused campaigns, promotion and early-bird ads, and carousels without a URL.","제외 규칙","일시정지 캠페인, 프로모션·얼리버드 광고, 링크 없는 캐러셀을 뺍니다."],
["a","Apps Script","Convert UTMs","About 3,000 rows moved to the new convention; repeated key points get numbers.","UTM 변환","약 3,000행을 새 규칙으로 바꾸고, 겹치는 키포인트에는 번호를 붙입니다."],
["h","Performance team","Pilot and review","One campaign uploaded paused, checked by the performance team before going further.","1건 시험·검수","캠페인 1개를 일시정지로 올려 퍼포먼스 팀이 확인한 뒤 다음으로 넘어갑니다."],
["a","Python","Bulk create","Shows the plan first, resumes after a stop, skips what exists, halts on a name clash.","일괄 생성","계획을 먼저 보여 주고, 중단돼도 이어서 실행하며, 이미 만든 건 건너뛰고 이름이 겹치면 멈춥니다."],
["o","","Migrated","9 campaigns, 87 ad groups, 200 ads, 7,990 targeting rules, within the Dec 1 deadline.","이관 완료","캠페인 9, 광고그룹 87, 광고 200, 타게팅 7,990건을 12월 1일 마감 안에 옮겼습니다."]],
"launch-workspace":[
["a","Apps Script","Sync launches","Reads upcoming courses and owners daily; standard and localized courses get different task maps.","오픈 일정 동기화","매일 오픈 예정 강의와 담당자를 읽고, 일반·현지화 강의에 다른 작업 맵을 씁니다."],
["a","Slack API","Schedule alerts","Counts business days back from launch, skips holidays and leave, posts one thread per course.","알림 일정 계산","오픈일에서 영업일을 거꾸로 세고, 공휴일과 연차를 피해 강의마다 스레드 하나로 보냅니다."],
["h","Slack · dashboard","Owners check off","A button in Slack or a check in the dashboard updates the same progress record.","담당자 체크","슬랙 버튼이나 대시보드 체크가 같은 진척도에 반영됩니다."],
["a","GA4 · Meta","Collect results","Daily GA4 and Meta loads, split over three spreadsheets to stay under the cell limit.","성과 수집","GA4·메타 성과를 매일 쌓고, 셀 한도에 맞춰 시트 3개에 나눠 저장합니다."],
["o","","One-screen report","Sales, traffic and ad results for each launch in one report; 174 built by 9 teammates.","리포트 생성","강의별 매출, 유입, 광고 성과를 한 화면 리포트로 만듭니다. 팀원 9명이 174건을 만들었습니다."]],
"braze-custom":[
["h","","Question","Would motion make a promotion popup more noticeable without hurting the visit?","가설","팝업에 모션을 넣으면 방문을 방해하지 않고 주목도를 높일 수 있을까?"],
["a","Braze","A/B exposure","Standard slide-up against a floating popup, same audience and pages.","A/B 노출","같은 대상과 페이지에서 기본 슬라이드업과 떠다니는 팝업을 비교합니다."],
["c","Braze","Measure clicks and exits","Clicks, closes and background taps recorded separately.","클릭·이탈 분리 측정","클릭, 닫기, 배경 탭을 따로 기록합니다."],
["c","","Find the trade-off","Motion lifted CTR about 1.7x but background-tap exits reached 65%.","부작용 발견","모션은 클릭률을 약 1.7배 올렸지만 배경 탭 이탈도 65%까지 높였습니다."],
["h","Custom HTML","Add a reason to act","Deadline countdown plus coupon: CTR 31.27%, exits down to 19.54%.","행동할 이유 추가","마감 카운트다운과 쿠폰을 결합해 클릭률 31.27%, 이탈 19.54%를 기록했습니다."],
["c","Holdout","Check against holdout","Exposed group converted at 9.09% vs 7.17% for the holdout, about 26.7% higher.","대조군 검증","노출군 전환율 9.09%, 대조군 7.17%로 약 26.7% 높았습니다."],
["o","","Exposure rules","High-intent pages and small audiences converted better without a popup, so they are excluded.","노출 제외 기준","고관여 페이지와 소규모 타겟은 팝업이 없을 때 전환이 더 높아 노출에서 뺍니다."]],
"page-pipeline":[
["a","Apps Script","Build URL master","Reads course issue sheets without editing them and lists IDs, slugs and URLs.","URL 마스터","이슈 시트를 고치지 않고 읽어 코스 ID, 슬러그, URL 목록을 만듭니다."],
["a","Python · Playwright","Collect pages","No LLM at this step; a separate parser handles the newer streaming page template.","페이지 수집","이 단계엔 LLM을 쓰지 않고, 신규 스트리밍 템플릿은 별도 파서로 읽습니다."],
["c","","Classify failures","Missing pages, typos, empty slugs and outdated slugs each get their own status.","실패 분류","삭제된 페이지, 오타, 빈 슬러그, 구 슬러그를 각각 다른 상태로 나눕니다."],
["a","Python","Split into sections","Instructor, highlights, curriculum and examples go to their own tabs.","섹션 분류","강사, 하이라이트, 커리큘럼, 예제를 각각의 탭으로 나눕니다."],
["a","Python","Clean for LLMs","Original wording kept; tokens saved are logged per row, about 45–48% for GL and JP.","LLM용 정제","원문은 그대로 두고 행마다 절감 토큰을 기록합니다. GL·JP는 약 45~48% 줄었습니다."],
["a","GitHub Actions","Monthly refresh","Only new courses are processed; keys live in repository secrets.","월간 갱신","신규 강의만 처리하고, 키는 저장소 Secrets에 둡니다."],
["o","","Handed to copy team","3,838 courses ready for catalog-feed copy.","카피 팀 전달","강의 3,838개를 카탈로그 피드 카피용으로 전달합니다."]],
"crm-dashboard":[
["a","Braze API","Collect 3 workspaces","Korean, Japanese and global campaigns pulled into one sheet.","3개 워크스페이스 수집","KR, JP, GL 캠페인을 한 시트로 모읍니다."],
["c","","Count real clicks","Only button and body clicks count, so closing a message does not inflate CTR.","실제 클릭만 집계","버튼과 본문 클릭만 세어 닫기 동작이 클릭률을 부풀리지 않게 합니다."],
["c","","Spot stopped campaigns","A sudden drop in impressions marks a campaign that has actually stopped.","멈춘 캠페인 감지","노출이 갑자기 줄면 실제로 멈춘 캠페인으로 구분합니다."],
["o","","Dashboard","General, A/B, best-creative and report tabs with filters.","대시보드","일반, A/B, 베스트 소재, 리포트 탭과 필터를 제공합니다."],
["a","Slack","Weekly report","A written weekly summary goes to Slack automatically.","주간 리포트","주간 정성 리포트가 슬랙으로 자동 발송됩니다."]],
"meta-x":[
["a","Meta · GA4","Collect daily","Meta at 5:28 and GA4 at 6:34; the GA4 finish starts the next step.","매일 수집","메타는 5시 28분, GA4는 6시 34분에 수집하고, GA4가 끝나면 다음 단계가 시작됩니다."],
["a","GitHub Actions","Label performance","Payments per KRW 100K of spend, with the team's thresholds.","성과 라벨링","지출 10만 원당 결제수와 팀 기준으로 고성과를 가립니다."],
["a","Apps Script","Extract originals","Full-size images saved to Drive, with fallbacks when a source fails.","원본 이미지 추출","원본 해상도 이미지를 드라이브에 저장하고, 실패하면 대체 경로를 씁니다."],
["a","Apps Script · Gemini","Pick candidates","Per-category candidates, copy trimmed to X's limit, UTMs generated.","후보 선발","카테고리별 후보를 고르고, X 글자 수에 맞게 문안을 다듬고 UTM을 만듭니다."],
["h","","Approve","A person approves each row before anything is uploaded.","사람 승인","업로드 전에 사람이 행마다 승인합니다."],
["a","Python","Upload paused","Ads go up paused into category ad groups; results are written back to the sheet.","일시정지 업로드","카테고리별 광고그룹에 일시정지로 올리고 결과를 시트에 다시 기록합니다."]],
"voc":[
["a","Selenium","Collect 5 communities","Posts and comments from five communities, about 72K so far.","5개 커뮤니티 수집","다섯 곳의 게시글과 댓글을 모읍니다. 지금까지 약 7.2만 건입니다."],
["a","KoELECTRA · rules","Tag and score","Sentiment, 18 categories and 12 issue tags assigned at collection.","감성·태그","수집할 때 감성, 대분류 18종, 이슈 태그 12종을 붙입니다."],
["a","Supabase","Store","Upserts with duplicates removed inside each batch.","저장","배치 안 중복을 먼저 지우고 upsert합니다."],
["a","GitHub Actions","Daily analysis","Keyword counts by post, Z-score spikes and keyword networks every afternoon.","일일 분석","매일 오후 글 단위 키워드 빈도, Z-score 급상승, 연관망을 계산합니다."],
["c","Gemini","Grounded summary","Only keywords and evidence sentences go to the LLM; no evidence, no summary.","근거 기반 요약","LLM에는 키워드와 근거 문장만 보내고, 근거가 없으면 요약하지 않습니다."],
["o","Streamlit","Dashboard","Eight views with filters and links back to the original posts.","대시보드","8개 화면과 필터, 원문 링크를 제공합니다."]],
"solapi":[
["h","Sign-up form","Sign-up","A visitor signs up for a free live session.","신청","방문자가 무료 라이브를 신청합니다."],
["a","Google Sheets","Response sheet","The form writes a row; the script only reads this tab.","응답 시트","폼이 행을 추가하고, 스크립트는 이 탭을 읽기만 합니다."],
["a","Apps Script","Detect new rows","A trigger finds rows that have not been sent yet.","새 행 감지","트리거가 아직 보내지 않은 행을 찾습니다."],
["a","Master sheet","Match template","Each course maps to its approved KakaoTalk template.","템플릿 매칭","강의마다 승인된 알림톡 템플릿을 연결합니다."],
["a","Solapi API","Send","The message goes out and the row is marked as sent.","발송","메시지를 보내고 그 행을 발송 완료로 표시합니다."],
["o","","Delivered","Arrives within about a minute; 1,991 sent in 9 days.","도착","약 1분 안에 도착하고, 9일간 1,991건이 나갔습니다."]],
"crm-report":[
["a","Braze API","Send counts","At 9 a.m., counts for launch text messages by tag and name.","발송 수","매일 9시, 태그와 이름으로 오픈 문자 발송 수를 가져옵니다."],
["a","Bitly API","Clicks","Clicks from three regional Bitly accounts, matched to courses.","클릭수","비틀리 3개 계정의 클릭수를 강의와 매칭합니다."],
["c","","Filter","Coupon, sold-out and reminder messages are excluded by keyword.","필터","쿠폰, 완판, 안내 문자는 제외 단어로 거릅니다."],
["c","","Write rules","Refresh until day 7, then fill blanks only; never overwrite a person's value.","기입 규칙","7일까지는 갱신, 이후엔 빈칸만 채우고 사람이 쓴 값은 덮어쓰지 않습니다."],
["c","","API guard","Stops when an account nears its monthly limit.","API 안전장치","계정이 월 한도에 가까워지면 조회를 멈춥니다."],
["o","","Report filled","The launch report is complete every morning, with sources logged.","리포트 기입","매일 아침 오픈 리포트가 채워지고 출처가 로그로 남습니다."]],
"best-creative":[
["a","Meta · GA4","Daily data","Ad and traffic data collected every day.","데일리 데이터","광고와 유입 데이터를 매일 수집합니다."],
["a","Apps Script","Monthly roll-up","On the 5th, last month is ranked for every creative.","월간 집계","매월 5일 지난달 소재 전체 순위를 냅니다."],
["a","","Pick winners","Purchase best and traffic best per category.","1위 선정","카테고리별 구매 BEST와 유입 BEST를 고릅니다."],
["a","Gemini","Add page context","Course-page JSON joined by slug and course ID.","상세페이지 맥락","슬러그와 코스 ID로 상세페이지 JSON을 붙입니다."],
["a","Gemini","Draft insight","Why it worked, plus to-do and not-to-do lists.","인사이트 초안","잘된 이유와 TO DO / NOT TO DO를 씁니다."],
["h","","Review","A person reviews before anything is shared.","사람 검수","공유 전에 사람이 검수합니다."]],
"academy":[
["a","Selenium","Collect 11 academies","Naver Cafe boards and academy sites, scrolled and parsed.","11곳 수집","네이버 카페와 아카데미 사이트를 스크롤해 읽습니다."],
["a","Gemini","Read timetables","Timetable images become class, time and status.","시간표 인식","시간표 이미지를 반, 시간, 상태로 바꿉니다."],
["a","Apps Script","Upsert","A unique post key prevents duplicates on re-runs.","upsert","게시글 고유 키로 재실행해도 중복이 없습니다."],
["c","Python","Verify","Session check, failure types, and a missed-post check.","검증","세션 확인, 실패 유형 분류, 누락 게시글 확인을 합니다."],
["c","","Confirm new names","New instructors are checked against the hand-kept sheet first.","신규 확인","신규 강사는 사람이 관리하는 원본과 먼저 대조합니다."],
["o","Slack","Weekly summary","Planners get changes only; run failures go to me.","주간 요약","기획팀엔 변동만, 실행 실패는 본인에게 갑니다."]],
"refund":[
["c","","Read the reasons","369 reasons for Service A and 134 for Service B.","사유 분석","A 서비스 369건, B 서비스 134건의 사유를 읽었습니다."],
["h","","Benchmark","Compared refund flows of other services.","벤치마킹","다른 서비스의 환불 흐름을 비교했습니다."],
["h","","Re-classify","Three-level categories; many 'changed mind' cases were service mismatch.","재분류","대·중·소 분류로 나누니 단순 변심의 상당수가 서비스 미스매치였습니다."],
["h","","Inform earlier","Lifetime access and how to use digital workbooks shown before the request.","앞단 안내","평생 수강권과 디지털 학습지 이용법을 환불 요청 전에 안내했습니다."],
["h","","Refund or re-buy","Price-driven requests were offered a better-fitting plan.","환불·재결제 분기","가격이 이유인 고객에겐 더 맞는 혜택을 안내했습니다."],
["o","","Result","Service A refund rate 5.5% to 2.7% in three months.","결과","A 서비스 환불률이 3개월 만에 5.5%에서 2.7%로 내려갔습니다."]],
"ga4-gtm":[
["h","","Map sources","Channel map and UTM standards.","유입 경로 정리","채널 지도와 UTM 표준을 만들었습니다."],
["h","","Taxonomy","Events written from the questions the team needed answered.","이벤트 설계","팀이 답을 알고 싶은 질문에서 이벤트를 설계했습니다."],
["a","GTM","Tag","79 events and 21 triggers from sign-up to the classroom.","태깅","가입부터 강의실 진입까지 이벤트 79개, 트리거 21개를 태깅했습니다."],
["c","GA4 DebugView","Verify","Each event checked before launch.","검증","출시 전에 이벤트마다 확인했습니다."],
["o","Looker Studio","Dashboards","DAU, MAU, stickiness and return visits for leadership and teams.","대시보드","DAU, MAU, Stickiness, 재방문을 경영진과 팀에 제공했습니다."]],
"cx-automation":[
["h","Form","Request","A customer submits a document request.","신청","고객이 문서를 신청합니다."],
["a","Apps Script","Hourly trigger","Night and weekend requests are picked up too.","1시간 트리거","야간과 주말 신청도 처리합니다."],
["a","","Route by document","Template chosen by service, type and attendance option.","문서 유형 분기","서비스, 유형, 수강률 기재 여부로 템플릿을 고릅니다."],
["a","","Fill template","Course level and study hours calculated automatically.","템플릿 입력","레벨과 수강 시간을 자동 계산해 넣습니다."],
["a","Drive","Save PDF","Saved to the shared drive; repeats get _01, _02.","PDF 저장","공유 드라이브에 저장하고, 중복 신청은 _01, _02로 구분합니다."],
["o","","Issued","3–5 minutes down to about 16 seconds, zero entry errors.","발급 완료","3~5분이 약 16초로 줄었고 입력 오류는 0건입니다."]],
"migration":[
["h","","Paste URL","A planner pastes a course page URL into the sheet.","URL 입력","기획자가 시트에 상세페이지 URL을 붙여 넣습니다."],
["a","Selenium","Collect page","Text and images in page order, about 15K rows in total.","페이지 수집","텍스트와 이미지를 페이지 순서대로 모읍니다. 전체 약 1.5만 행입니다."],
["a","Gemini","Extract text","Text inside images read; CS and button text left out.","문구 추출","이미지 속 문구까지 읽고, CS 안내와 버튼 문구는 뺍니다."],
["a","Gemini","Generate copy","Section copy plus SEO, SNS, SMS, email and USP drafts.","문안 생성","섹션 카피와 SEO, SNS, SMS, 메일, USP 초안을 만듭니다."],
["c","Apps Script","Fill sheet safely","Guide cells, dropdowns and red text are protected.","안전하게 기입","안내 셀, 드롭다운, 빨간 글씨 셀은 건드리지 않습니다."],
["o","Drive","Map folders","Asset folders linked; about 80% matched where files exist.","폴더 매핑","에셋 폴더를 연결합니다. 자료가 있는 건 기준 약 80% 일치합니다."]],
"promotion":[
["h","","Plan offers","Two phases, with a short coupon window in the second.","혜택 기획","2단계 구조로, 2차에 단기 쿠폰을 넣었습니다."],
["h","","Design brief","Brief and outsourcing for the visuals.","디자인 기획","시안 기획과 외주를 진행했습니다."],
["h","","Ad creative","Creative for paid channels.","광고 소재","유료 채널 소재를 만들었습니다."],
["a","Braze","Popup setup","In-app messages on four page types.","팝업 세팅","4개 지면에 인앱 메시지를 걸었습니다."],
["c","Holdout","Compare","Popup effect judged against a holdout, not attributed revenue.","효과 비교","기여 매출이 아니라 대조군과 비교해 판단했습니다."],
["o","","Review","99.6% of the revenue target; phase two drove about 62% of revenue.","회고","매출 KPI 99.6%, 2차가 매출의 약 62%를 견인했습니다."]],
"lg-thinq":[
["a","Python","Collect","59,297 texts from 7 platforms.","수집","7개 플랫폼에서 텍스트 59,297건을 모았습니다."],
["a","","Clean","Synonym and stopword dictionaries.","전처리","동의어·불용어 사전을 만들었습니다."],
["c","","Compare embeddings","doc2vec clustered unevenly, so KoSentenceBERT was chosen.","임베딩 비교","doc2vec 군집이 쏠려 KoSentenceBERT를 골랐습니다."],
["a","K-Means","Cluster","Elbow and silhouette scores pointed to K=4.","군집화","엘보우와 실루엣 점수로 K=4를 정했습니다."],
["c","","Opportunity score","Importance versus satisfaction per need.","기회 점수","니즈별 중요도와 만족도로 기회 점수를 냈습니다."],
["o","","Service concept","Persona and safety features; best project award.","서비스 컨셉","페르소나와 안전 기능 컨셉을 만들어 최우수상을 받았습니다."]],
"rfm-crm":[
["a","Sheets","Prepare data","About 40K customers by order value and frequency.","데이터 정리","고객 약 4만 명을 객단가와 구매 빈도로 정리했습니다."],
["c","","3×3 matrix","High-value and at-risk groups defined.","3×3 매트릭스","고가치 고객과 이탈 위험 고객을 정의했습니다."],
["h","","Design messages","Coupon message and image per segment.","메시지 설계","세그먼트별 쿠폰 메시지와 이미지를 만들었습니다."],
["a","CRM tool","Send","Workflow sends by segment.","발송","워크플로우로 세그먼트별 발송했습니다."],
["o","","Learn","One purchase; low response led to a new coupon strategy.","결과와 학습","구매 1건, 낮은 응답률을 쿠폰 전략 재설계의 근거로 삼았습니다."]],
"deutsch-tiles":[
["h","Instagram","Reels","Daily German short-form videos bring learners in.","릴스","매일 올리는 독일어 숏폼으로 학습자가 들어옵니다."],
["a","Next.js","First round","A quick quiz round with no sign-up.","첫 판","가입 없이 바로 퀴즈 한 판을 합니다."],
["a","Supabase","Paint the map","Points paint tiles in your country's color.","지도 칠하기","점수로 타일을 내 나라 색으로 칠합니다."],
["a","Web Push","Bring them back","Push, a 7-day reward calendar and team goals.","재방문 장치","웹 푸시, 7일 출석 보상, 나라 공동 목표가 있습니다."],
["c","PostHog","Measure","First-round completion and 7-day return tracked.","측정","첫 판 완료와 7일 재방문을 추적합니다."]],
"ojeommeo":[
["h","","Set office address","Typed once, remembered on the device.","회사 주소 설정","한 번 입력하면 기기에 저장됩니다."],
["a","Kakao Local API","Collect nearby places","300m grid with device, database and API caches.","근처 장소 수집","300m 격자와 기기·DB·API 3단 캐시로 모읍니다."],
["c","","Filter","Walking time, food type, meal mode and places reported closed.","필터","걷는 시간, 음식 종류, 식사 모드, 영업 안 함 신고를 반영합니다."],
["a","","Card roulette","The pick is decided first; the animation only shows it.","카드 룰렛","당첨을 먼저 정하고 룰렛은 연출만 맡습니다."],
["h","","Decide","Deciding and reviewing grow your card.","결정","결정과 후기로 성장 카드가 자랍니다."],
["o","Kakao Map","Directions","Opens walking directions.","길찾기","도보 길찾기를 엽니다."]]
};

/* Priority order. The first six are featured on the home page. */
PROJECT_ORDER.splice(0,PROJECT_ORDER.length,"x-migration","launch-workspace","braze-custom","page-pipeline","crm-dashboard","meta-x","voc","solapi","crm-report","refund","ga4-gtm","cx-automation","best-creative","academy","migration","promotion","lg-thinq","rfm-crm");
LISTED.splice(0,LISTED.length,...PROJECT_ORDER.map(id=>PROJECTS.find(p=>p.id===id)));
LISTED.forEach((p,i)=>{p.rank=i+1;p.featured=i<6?1:0});
Object.assign(UI.en,{flowTitle:"How it works",flowHint:"Select a step, or press play.",play:"Play",pause:"Pause",prev:"Previous step",next:"Next step",kinds:{a:"Automated",h:"Person",c:"Check",o:"Result"}});
Object.assign(UI.ko,{flowTitle:"작동 흐름",flowHint:"단계를 누르거나 재생을 눌러 보세요.",play:"재생",pause:"일시정지",prev:"이전 단계",next:"다음 단계",kinds:{a:"자동",h:"사람",c:"검증",o:"결과"}});

/* Dec 27 layout: four lead case studies, collection work framed by where the data is used, Korean as the default language. */
(()=>{const g=id=>PROJECTS.find(p=>p.id===id);
const M={
"braze-custom":["+26.7%","conversion vs holdout","대조군 대비 전환율"],
"x-migration":["7,990","targeting rules migrated by the deadline","마감 안에 이관한 타게팅"],
"launch-workspace":["174","reports built by 9 teammates","팀원 9명이 만든 리포트"],
"page-pipeline":["3,838","course pages turned into LLM-ready data","LLM용으로 정제한 강의 페이지"],
"voc":["72K","community posts analysed to date","누적 분석한 커뮤니티 글"],
"crm-dashboard":["3 regions","KR, JP and GL campaigns on one screen","KR·JP·GL 캠페인을 한 화면에"],
"meta-x":["410","high performers picked from 3,130 creatives","3,130개 중 고른 고성과 소재"],
"solapi":["< 1 min","from sign-up to KakaoTalk message","신청 후 알림톡 도착까지"],
"crm-report":["16%","gap found between manual and actual send counts","수기 값과 실제 발송 수의 차이 발견"],
"refund":["5.5% → 2.7%","refund rate in three months","3개월 만의 환불률"],
"ga4-gtm":["79","events in a tracking system built solo","혼자 설계한 추적 이벤트"],
"cx-automation":["5 min → 16 s","certificate issuing time","증명서 발급 시간"],
"best-creative":["Monthly","best creatives and insight drafts","베스트 소재와 인사이트 초안"],
"promotion":["99.6%","of the revenue target","매출 KPI 달성"],
"lg-thinq":["Best project","59,297 texts analysed","텍스트 59,297건 분석"],
"rfm-crm":["40K","customers segmented","세분화한 고객 수"],
"migration":["153","course pages restored into planning copy","기획 문안으로 복원한 상세페이지"]};
for(const id in M){const p=g(id);if(!p)continue;p.en.m=[M[id][0],M[id][1]];p.ko.m=[M[id][0].replace("72K","7.2만").replace("3 regions","3개 리전").replace("Monthly","매월").replace("Best project","최우수상").replace("40K","4만"),M[id][2]];}
g("x-migration").ko.m[0]="7,990건";g("launch-workspace").ko.m[0]="174건";g("page-pipeline").ko.m[0]="3,838개";g("meta-x").ko.m[0]="410개";g("solapi").ko.m[0]="1분 이내";g("ga4-gtm").ko.m[0]="79개";g("migration").ko.m[0]="153개";g("cx-automation").ko.m[0]="5분 → 16초";g("rfm-crm").ko.m[0]="4만 명";

/* The SMS copy generator lives inside the launch workspace. */
const L=g("launch-workspace");
L.en.b=[...L.en.b,"SMS copy generator built on a dataset of 1,600+ course pages, following the in-house copy guide"];
L.ko.b=[...L.ko.b,"상세페이지 1,600개 이상으로 만든 데이터셋 위에서 사내 카피 가이드를 지키는 문자 생성기"];

/* Page pipeline: headline framing plus the migration work as a sub-case. */
const PP=g("page-pipeline");
PP.en.t="Course-page data pipeline: 3,838 pages turned into ad copy data";PP.ko.t="상세페이지 데이터 파이프라인: 강의 3,838개를 광고 카피 데이터로";
PP.en.sub={id:"migration",t:"153 migrated course pages restored into planning copy",s:"Courses moved over without planning documents. The same collect-and-clean approach pulled their page copy, including text inside images, back into the planning sheet."};
PP.ko.sub={id:"migration",t:"이관 과정 153개를 기획 문안으로 복원",s:"기획 문서 없이 넘어온 과정이 있었습니다. 같은 수집·정제 방식으로 이미지 속 문구까지 꺼내 기획 시트 문안으로 되살렸습니다."};

/* Order: four lead case studies, VOC first in line to swap in. Migration and the academy tracker move out of the list. */
PROJECT_ORDER.splice(0,PROJECT_ORDER.length,"braze-custom","x-migration","launch-workspace","page-pipeline","voc","crm-dashboard","meta-x","solapi","crm-report","refund","ga4-gtm","cx-automation","best-creative","promotion","lg-thinq","rfm-crm");
LISTED.splice(0,LISTED.length,...PROJECT_ORDER.map(id=>g(id)));
LISTED.forEach((p,i)=>{p.rank=i+1;p.featured=i<4?1:0});
})();
/* Pages that exist but are not listed on their own. */
const UNLISTED=["migration","academy"].map(id=>PROJECTS.find(p=>p.id===id));

/* Home: proof lines, the four headline numbers, and the collection work framed by where the data went. */
const PROOF={en:[["braze-custom","+26.7% conversion vs holdout from in-app experiments"],["x-migration","7,990 X targeting rules migrated by script before the deadline"],["page-pipeline","3,838 course pages turned into ad copy data in 3 regions"]],
ko:[["braze-custom","인앱 실험으로 대조군 대비 전환율 +26.7%"],["x-migration","X 타게팅 7,990건을 스크립트로 마감 안에 이관"],["page-pipeline","3개 리전 강의 페이지 3,838개를 광고 카피 데이터로"]]};
const STATS={en:[["x-migration","7,990","X targeting rules migrated by the deadline"],["braze-custom","+26.7%","conversion vs holdout"],["refund","5.5% → 2.7%","refund rate in three months"],["page-pipeline","3,838","course pages turned into LLM-ready data"]],
ko:[["x-migration","7,990건","마감 안에 이관한 X 타게팅"],["braze-custom","+26.7%","대조군 대비 전환율"],["refund","5.5% → 2.7%","3개월 만의 환불률"],["page-pipeline","3,838개","LLM용으로 정제한 강의 페이지"]]};
const COLLECT={
en:{title:"Scattered information, turned into data the team uses",lead:"Collection was never the goal. Each source fed a specific piece of work.",head:["Source","Scale","Used for","Case"],
rows:[["Course pages in 3 regions","3,838 pages","Catalog-feed ad copy","page-pipeline"],["Migrated course pages","153 pages","Planning-sheet copy","migration"],["Course detail pages","1,600+ pages","SMS copy generator","launch-workspace"],["Community posts and comments","~72K","VOC dashboard","voc"],["Outside academies (partly my work)","11 sites","Instructor scoring","academy"]]},
ko:{title:"흩어진 정보를 팀이 쓰는 데이터로",lead:"수집 자체가 목적이었던 적은 없습니다. 모은 데이터는 모두 정해진 업무에 쓰였습니다.",head:["수집 대상","규모","쓰인 곳","사례"],
rows:[["3개 리전 상세페이지","3,838개","카탈로그 광고 카피","page-pipeline"],["이관 과정 상세페이지","153개","기획 시트 문안","migration"],["강의 상세페이지","1,600개+","문자 생성기","launch-workspace"],["커뮤니티 글·댓글","약 7.2만 건","VOC 대시보드","voc"],["외부 아카데미 (일부 참여)","11곳","연사 스코어링","academy"]]}};
Object.assign(UI.en,{work:"Case studies",moreWork:"More projects",data:"Data work",lang:"KO",open:"Read the case"});
Object.assign(UI.ko,{work:"대표 사례",moreWork:"다른 프로젝트",data:"데이터 작업",lang:"EN",open:"사례 보기"});

/* Dec 27 update: academy tracker rewritten from the latest work log (no keys, sheet IDs or tokens), listed again. */
(()=>{const A=PROJECTS.find(p=>p.id==="academy");
A.tools="Python · Selenium · Gemini API · Google Apps Script · Slack API";
A.en={org:"Coloso",t:"Weekly instructor tracker for 11 academies",s:"Replaced the planning team's weekly manual check of 11 academy sites with automatic collection and a weekly summary of what changed.",
p:"Every Thursday, the planning team opened 11 outside academies (8 Naver Cafe boards, 3 websites) one by one and recorded each instructor's classes, breaks, level and social follower counts. That meant about 740 instructors a week.",
r:"Built and run the pipeline: collection monitoring, loading into sheets, status rules, the planning-sheet sync, the weekly Slack summary and follower collection.",
b:["Gemini reads timetable images on the 8 cafe boards; the 3 websites are parsed from HTML","A monitor wraps the existing scrapers without changing them, rechecks posts that were missed and retries failed sends","Status per instructor: active, new, on break, returning, moved academy, likely left","Planning-sheet columns (last update, full or open, schedule) filled automatically; columns are found by their header, and the source sheet is read-only","Weekly Slack summary every Thursday at 5 p.m.; collection errors go only to me","Level, style, social links and X, Instagram and YouTube follower counts for new instructors"],
o:["98.8–99.9% of found posts collected each week across about 740 instructors","The weekly manual check became an automatic collection and a summary of changes"],
d:["The same image was read differently week to week, so the output format is fixed, unchanged images are not re-read, and changed ones are read up to three times by majority vote. If readings still disagree, the previous value stays and the case is logged.","Day order, wording and small time shifts are not treated as changes, and only the net change over the week is reported.","Moves between academies are matched per person; holding two academies is watched for 8 weeks before a move is confirmed.","Flagging an existing instructor as new was treated as the worst error, so candidates are checked against every sheet the team keeps."]};
A.ko={org:"콜로소",t:"외부 아카데미 강사 현황 주간 자동화",s:"기획팀이 매주 아카데미 11곳을 직접 돌며 적던 강사 정보를 자동으로 수집하고, 바뀐 것만 주간 요약으로 보냅니다.",
p:"기획팀이 매주 목요일 외부 아카데미 11곳(네이버 카페 8곳, 자체 사이트 3곳)에 하나씩 들어가 강사별 강의, 휴강, 난이도, SNS 팔로워 수를 기록했습니다. 대상 강사는 매주 약 740명이었습니다.",
r:"수집 모니터, 시트 적재와 상태 판정, 관리 시트 동기화, 주간 슬랙 요약, 팔로워 수집까지 파이프라인을 구축하고 운영합니다.",
b:["카페 8곳은 게시글 시간표 이미지를 Gemini가 읽고, 사이트 3곳은 HTML을 직접 파싱","기존 수집기는 고치지 않고 바깥에서 감싸는 모니터로 빠진 글을 다시 확인하고 전송 실패를 재시도","강사별 상태 판정: 운영 중, 신규, 휴강, 복귀, 학원 이적, 퇴사 추정","관리 시트의 업데이트 일자·대기불가·스케줄 열을 자동 기입(열은 제목으로 찾고, 원본 시트는 읽기만)","매주 목요일 17시 슬랙 요약, 수집 오류는 본인에게만 따로 알림","신규 강사의 난이도·스타일·SNS 주소와 X·인스타그램·유튜브 팔로워 수 수집"],
o:["강사 약 740명 기준 주별 수집률 98.8~99.9%","매주 하던 수기 확인을 자동 수집과 변동 요약으로 전환"],
d:["같은 이미지를 매주 다르게 읽는 문제가 있어, 출력 형식을 고정하고 그대로인 이미지는 다시 읽지 않게 했습니다. 바뀐 이미지만 최대 3번 읽어 다수결로 정하고, 끝까지 엇갈리면 이전 값을 유지한 채 기록으로 남깁니다.","요일 순서, 같은 뜻의 다른 표현, 작은 시간 조정은 변동으로 보지 않고, 한 주 동안의 최종 변화만 보냅니다.","학원 이적은 강사 단위로 비교하고, 두 곳을 겸임하면 8주 동안 지켜본 뒤 이적으로 확정합니다.","이미 있는 강사를 신규로 잘못 잡는 것을 가장 큰 오류로 보고, 팀이 관리하는 모든 시트와 대조합니다."]};
A.en.m=["~740","instructors collected every week"];A.ko.m=["약 740명","매주 자동으로 수집하는 강사"];
FLOWS.academy=[
["a","Selenium","Collect 11 academies","8 cafe boards and 3 websites, with missed posts rechecked at the end.","11곳 수집","카페 8곳과 사이트 3곳을 돌고, 빠진 글은 끝에 다시 확인합니다."],
["a","Gemini","Read timetables","Images become class, day, time and status; changed images are read up to 3 times.","시간표 판독","이미지를 반·요일·시간·상태로 읽고, 바뀐 이미지는 최대 3번 대조합니다."],
["a","Apps Script","Load and judge status","One row per instructor; active, new, on break, moved or likely left.","적재·상태 판정","강사별 행을 갱신하고 운영 중·신규·휴강·이적·퇴사 추정을 판정합니다."],
["c","","Filter noise","Day order, wording and small time shifts are not counted as changes.","노이즈 거르기","요일 순서, 표현 차이, 작은 시간 조정은 변동으로 보지 않습니다."],
["a","Apps Script","Fill team sheets","Planning-sheet columns, new-instructor level and style, follower counts.","팀 시트 기입","관리 시트 열, 신규 강사 난이도·스타일, 팔로워 수를 채웁니다."],
["o","Slack","Weekly summary","Thursday 5 p.m.: net changes for the team, errors only to me.","주간 요약","목요일 17시, 팀에는 최종 변동만, 오류는 본인에게만 보냅니다."]];
COLLECT.en.rows[4]=["Outside academies","11 sites, ~740 instructors","Planning team's weekly instructor status","academy"];
COLLECT.ko.rows[4]=["외부 아카데미","11곳, 강사 약 740명","기획팀 주간 강사 현황","academy"];
COLLECT.en.title="Where the collected data went";COLLECT.ko.title="모은 데이터는 어디에 쓰였나";
COLLECT.en.lead="Each collection job fed a specific piece of work. The table shows what was collected and who used it.";
COLLECT.ko.lead="수집은 모두 정해진 업무를 위해 했습니다. 무엇을 모았고 어디에 쓰였는지 한 표로 정리했습니다.";
const i=PROJECT_ORDER.indexOf("crm-report")+1;PROJECT_ORDER.splice(i,0,"academy");
LISTED.splice(0,LISTED.length,...PROJECT_ORDER.map(id=>PROJECTS.find(p=>p.id===id)));
LISTED.forEach((p,k)=>{p.rank=k+1;p.featured=k<4?1:0});
UNLISTED.splice(UNLISTED.indexOf(A),1);
Object.assign(UI.en,{flowHint:"It runs on its own. Tap a step to stop and look closer."});
Object.assign(UI.ko,{flowHint:"단계가 차례로 흘러갑니다. 궁금한 단계를 누르면 멈춰서 볼 수 있어요."});
})();

/* Jan 2, 2027 update: numbers and status from the Dec 30 work log, and design diagrams for two cases.
   DIAGRAMS: [file name, title, one-line summary for the image text, width, height]. Files are public copies without
   internal file names, academy names or keys. The English pages show the diagrams that have an English version. */
const DIAGRAMS={
"meta-x":{
ko:[["dg-meta-x-1","전체 흐름","메타·GA4 수집, 라벨링, 이미지 추출, 후보 선별까지 자동으로 이어지고 승인과 업로드는 사람이 하는 전체 흐름",1440,1924],
["dg-meta-x-2","실행 시간표","매일 05:28 메타, 06:34 GA4 수집을 시작으로 무엇이 언제 실행되는지 정리한 시간표",1440,1440],
["dg-meta-x-3","소재 선별 로직","고성과 판별, 제외 규칙, 순위와 슬롯, 긴 문구를 줄이는 방법",1440,1440],
["dg-meta-x-4","데이터와 실패 대응","시트마다 한 행의 기준과 이어 주는 키, 실패했을 때의 동작",1440,1342]],
en:[["dg-meta-x-1-en","Full pipeline","Collection, labeling, image extraction and candidate selection run by themselves; people approve and upload",1440,1924],
["dg-meta-x-3-en","Selection logic","High-performer rules, exclusions, rank and slots, and how long copy gets shortened",1440,1440]]},
"academy":{
ko:[["dg-academy-1","전체 흐름","11곳 수집, 시트 적재와 상태 판정, 슬랙 알림으로 이어지는 전체 흐름",1440,1480],
["dg-academy-2","실행 시간표","예약 실행, 시트 버튼, 매주 목요일 17시 요약이 언제 무엇을 실행하는지 정리한 표",1440,1180],
["dg-academy-3","판단 로직","오탐을 거르는 장치와 강사·강의 상태를 판정하는 기준",1440,1984],
["dg-academy-4","데이터와 실패 대응","시트마다 한 행의 기준과 쓰기 방식, 실패했을 때의 동작",1440,1518]],
en:[["dg-academy-1-en","Full pipeline","Collection from 11 academies, loading and status rules, then Slack notifications",1440,1480]]}};
(()=>{const P=id=>PROJECTS.find(p=>p.id===id);
Object.assign(UI.ko,{diagrams:"설계 도표",diagramHint:"누르면 크게 볼 수 있어요.",openDiagram:"크게 보기",close:"닫기",prevDiagram:"이전 도표",nextDiagram:"다음 도표"});
Object.assign(UI.en,{diagrams:"Design diagrams",diagramHint:"Tap one to see it full size.",openDiagram:"View full size",close:"Close",prevDiagram:"Previous diagram",nextDiagram:"Next diagram"});

/* KakaoTalk alerts: 1,991 counted test rows. The send log gives 2,308 for Dec 8 to 24. */
const S=P("solapi");
S.ko.o=["신청 후 약 1분 안에 알림톡 도착","12월 8일~24일 강의 2개에 2,308건 발송(발송 로그 기준)","같은 번호 중복 신청 152건은 발송 전에 차단, 이중 발송 0건","GAS 자체 비용 0원, 구독료 절감액은 청구서로 확정 예정"];
S.en.o=["Messages arrive within about a minute of sign-up","2,308 messages for 2 courses, Dec 8–24 (from the send log)","152 repeat sign-ups from the same number stopped before sending, no message sent twice","Apps Script itself costs nothing; the subscription saving will be confirmed from the invoice"];
S.ko.b.push("라이브 당일 리마인드 알림톡 추가 중(템플릿 2종 검수 통과)");
S.en.b.push("Adding a reminder on the day of the live session (2 templates approved)");
Object.assign(FLOWS.solapi[5],{3:"Arrives within about a minute; 2,308 sent Dec 8–24.",5:"약 1분 안에 도착하고, 12월 8일~24일에 2,308건이 나갔습니다."});
IMPACT.ko.forEach(x=>{if(x[1].includes("1,991"))x[1]="신청 후 알림톡 도착, 17일간 2,308건"});
IMPACT.en.forEach(x=>{if(x[1].includes("1,991"))x[1]="From sign-up to KakaoTalk message, 2,308 sent in 17 days"});

/* Meta to X: tested, launch on hold */
const M=P("meta-x");M.tools="Python · GitHub Actions · Google Apps Script · Meta API · GA4 API · Gemini API · X Ads MCP";
M.ko.status="운영 시작 전";M.en.status="Not live yet";
M.ko.b[3]="카테고리 9개마다 비어 있는 자리만큼만 후보 등록";M.en.b[3]="Candidates fill only the open slots in each of 9 categories";
M.ko.d[1]="팀의 고성과 기준(지출 5만 원 이상, 구매 3건 이상, 10만 원당 결제수 상위 30%, 프로모션 제외)을 적용했습니다. 종료된 광고를 빼자 후보가 없는 카테고리가 생겨, X 후보는 구매 2건·상위 50%로 낮췄습니다.";
M.en.d[1]="Applied the team's high-performer rules: at least KRW 50K spend, 3 purchases and top 30% per KRW 100K spend, excluding promotions. Removing ended ads left some categories empty, so X candidates use 2 purchases and the top 50%.";
M.ko.d[3]="X가 링크 단축 전 원문 기준으로 글자 수를 세는 것을 발견해 웹사이트 카드로 바꿨습니다. 긴 문구는 Gemini가 줄이고, 글자 수와 원문에 없는 숫자·단어를 검사해 통과한 안만 씁니다.";
M.en.d[3]="Found that X counts ad text before link shortening, then moved to website cards. Gemini shortens long copy, and a draft is used only if it passes checks on length, new numbers and new words.";

/* Academy tracker: two readings instead of three, and the scrapers were taken over */
const A=P("academy");
A.ko.r="기존 학원별 수집기를 이어받아 수집 모니터, 시트 적재와 상태 판정, 관리 시트 반영, 주간 슬랙 요약, 팔로워 수집을 만들고 운영합니다.";
A.en.r="Took over the existing scrapers, then built and run the rest: collection monitoring, loading into sheets, status rules, the planning-sheet sync, the weekly Slack summary and follower collection.";
A.ko.b[3]="관리 시트의 업데이트 일자·대기불가·스케줄 열을 검토용 탭에 자동 기입(원본 시트는 읽기만)";
A.en.b[3]="Planning-sheet columns (last update, full or open, schedule) filled automatically in a review tab; the source sheet is read-only";
A.ko.d[0]="같은 이미지를 매주 다르게 읽는 문제가 있어, 출력 형식을 고정하고 그대로인 이미지는 다시 읽지 않게 했습니다. 두 번 읽어 결과가 다르면 '판독 불일치'로 남겨 사람이 확인합니다.";
A.en.d[0]="The same image was read differently week to week, so the output format is fixed and unchanged images are not re-read. If two readings differ, the case is marked as a mismatch for a person to check.";
A.ko.d.splice(1,0,"목록이 덜 읽혀 강사가 그만둔 것처럼 보이는 일을 막으려고, 찾은 글이 직전의 70%보다 적으면 그 회차는 판정을 미룹니다.");
A.en.d.splice(1,0,"A half-read list can look like instructors leaving, so if a run finds under 70% of the previous count, status is not judged that time.");
Object.assign(FLOWS.academy[1],{3:"Images become class, day, time and status; two readings that differ go to a person.",5:"이미지를 반·요일·시간·상태로 읽고, 두 번 읽어 다르면 사람이 확인합니다."});

/* VOC data reused for ad copy; totals in the career section; one more row in the data table */
P("voc").ko.o.push("게시글 9,183건과 댓글 표본 3,000건의 말투·관심사로 12개 분야 광고 카피 제작(광고 효과는 측정 전)");
P("voc").en.o.push("Tone and interests from 9,183 posts and a 3,000-comment sample went into ad copy for 12 fields (effect not measured yet)");
EXPERIENCE.ko[0][3][0]="강의 오픈, CRM, 광고, 데이터 파이프라인을 생성형 AI로 기획·구축했습니다(2026년 12월 기준 과제 34개, 진행 중 포함).";
EXPERIENCE.en[0][3][0]="Built internal launch, CRM, ad and data pipelines with generative AI: 34 projects as of December 2026, including ones in progress.";
COLLECT.ko.rows.push(["버튜버 유튜브 댓글","약 11만 건 → 정제 7.7만 건","팬덤 말투 광고 카피 초안",""]);
COLLECT.en.rows.push(["VTuber YouTube comments","~110,000, cleaned to 77,000","Draft ad copy in the fandom's tone",""]);
})();

/* Jan 2, 2027: course error report box, in testing. No results are claimed. Public copies of the diagrams leave out how requests are verified. */
(()=>{const R={id:"report-box",cat:"automation",featured:0,images:[],demo:null,tools:"HTML · JavaScript · Cloudflare Workers · Google Apps Script · Google Sheets · Slack API · Dropbox API",
ko:{org:"콜로소",status:"진행 중",t:"강의 오류 제보함: 접수부터 담당 팀 전달까지",s:"강의 영상과 자료의 오류 제보를 한 화면에서 받아, 담당 팀 슬랙으로 바로 보내는 도구를 만들고 있습니다.",
p:"강의 오류 제보가 상담 채널, 외부 커뮤니티, 연사 문의로 흩어져 들어왔습니다. 전담 인력이 없어도 접수에서 수정 요청까지 이어지는 통로가 필요했습니다.",
r:"PM으로 접수 항목, 팀별 전달 규칙, 처리 흐름을 정하고 접수 화면부터 슬랙 전달까지 구축하고 있습니다.",
b:["강의·회차, 문제 유형, 위치·내용, 제출로 이어지는 4단계 접수 화면","강의·회차·자료는 시트 데이터로 채운 목록에서 선택","문제 유형에 따라 영상팀, 디자인팀, 기획, 연사 확인으로 나눠 슬랙 전달","슬랙 스레드에 상세 내용과 강의 원본 폴더 링크 첨부","발송에 실패한 건은 매시 다시 발송","접수 후 체감 난이도와 화면 이탈 지점 기록"],
o:["접수부터 담당 팀 슬랙 전달까지 테스트 운영 중","고객에게 노출하기 전이라 아직 성과 수치는 없음"],
d:["제보자가 강의명을 직접 쓰지 않고 목록에서 고르게 해, 어느 강의 문제인지 바로 알 수 있게 했습니다.","담당자를 확실히 찾지 못하면 태그 없이 '확인 필요'로 팀 채널에 보내, 엉뚱한 사람을 부르지 않게 했습니다.","슬랙 발송이 실패해도 접수 기록은 남기고, 실패한 건만 다시 보냅니다.","원본 강의 데이터는 읽기만 하고, 제보 기록은 별도 시트에 쌓습니다."]},
en:{org:"Coloso",status:"In progress",t:"Course error reports: from form to the right team",s:"Building one place to report errors in course videos and materials, with each report sent straight to the right team on Slack.",
p:"Error reports came in through support chat, outside communities and instructors. They needed one route from report to fix that runs without a dedicated person.",
r:"As PM, I set the form fields, the routing rules and the handling process, and I am building it from the form to the Slack message.",
b:["Four-step form: course and lesson, problem type, place and details, submit","Courses, lessons and files are picked from lists filled by sheet data","Reports go to video, design, planning or an instructor check, depending on the problem type","The Slack thread carries the details and a link to the course's source folder","Failed messages are sent again every hour","Records perceived difficulty and where people leave the form"],
o:["In testing, from the form to the team's Slack channel","Not shown to customers yet, so there are no results to report"],
d:["Reporters pick the course from a list instead of typing it, so the team knows at once which course has the problem.","If the owner cannot be matched with certainty, the message goes to the team channel marked \"needs checking\", without tagging anyone.","If Slack fails, the report is still saved and only the failed message is sent again.","Source course data is read-only; reports are stored in a separate sheet."]}};
PROJECTS.push(R);
FLOWS["report-box"]=[
["h","","Report","A learner or instructor fills in a four-step form.","제보","수강생이나 연사가 4단계 화면에 입력합니다."],
["c","Cloudflare Workers · Apps Script","Check","Required fields and possible duplicates are checked.","입력 검증","필수값과 중복 의심 여부를 확인합니다."],
["a","Google Sheets","Save","Each report gets a number and one row.","접수 기록","접수번호를 발급하고 한 행으로 남깁니다."],
["a","Slack API","Send to the team","Routed by problem type.","담당 팀 전달","문제 유형에 맞는 팀 채널로 보냅니다."],
["h","","Fix","The team opens the source folder and fixes it.","수정","담당 팀이 원본 폴더를 열어 수정합니다."],
["o","","Close and reply","Status is recorded; reporters who agreed are told.","처리·안내","상태를 기록하고, 동의한 제보자에게 알립니다."]];
DIAGRAMS["report-box"]={
ko:[["dg-report-box-1","전체 흐름","제보 접수, 검증과 저장, 담당 팀 전달, 처리와 안내까지의 전체 흐름",1440,1240],
["dg-report-box-2","실행 시간표","제출 즉시 실행되는 일과 예약 작업을 정리한 시간표",1440,1080],
["dg-report-box-3","판단 로직","제보를 거르는 단계와 받는 팀·담당자를 정하는 규칙",1440,1330],
["dg-report-box-4","데이터와 실패 대응","데이터가 쌓이는 곳과 실패했을 때의 동작",1440,1310]],
en:[["dg-report-box-1-en","Full pipeline","From the report form through checks, saving and Slack delivery to the fix and reply",1440,1240]]};
PROJECT_ORDER.splice(PROJECT_ORDER.indexOf("best-creative"),0,"report-box");
LISTED.splice(0,LISTED.length,...PROJECT_ORDER.map(id=>PROJECTS.find(p=>p.id===id)));
LISTED.forEach((p,k)=>{p.rank=k+1;p.featured=k<4?1:0});
})();
