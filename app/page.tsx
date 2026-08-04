"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Award,
  BrainCircuit,
  Database,
  MousePointer2,
  Trophy,
  Users,
} from "lucide-react";
import { useRef } from "react";

const fadeUp = {
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.72, ease: [0.25, 0.1, 0.25, 1] as const },
};

const projects = [
  {
    number: "01",
    type: "3 MONTH · PERSONAL",
    title: "택배 라벨 기반\n지역 분류",
    description:
      "택배 라벨 데이터를 활용해 지역을 분류하는 과정을 설계한 3개월 개인 프로젝트입니다. 데이터 처리 과정과 모델 성능은 추후 상세 기록으로 보완할 예정입니다.",
    tags: ["Computer Vision", "Classification", "Python"],
    theme: "label",
  },
  {
    number: "02",
    type: "IMAGE PROCESSING",
    title: "웹캠을 이용한\n실시간 그림판",
    description:
      "OpenCV로 웹캠 영상 위에 마우스로 선을 그리고 키보드로 색상을 바꾸는 인터랙티브 도구를 구현했습니다. 완성 이미지를 저장하는 기능까지 연결했습니다.",
    tags: ["OpenCV", "Python 3.10", "Jupyter"],
    theme: "vision",
  },
  {
    number: "03",
    type: "SPORTS ANALYTICS",
    title: "NBA 우승\n예측",
    description:
      "NBA 데이터를 바탕으로 우승 가능성을 예측하는 프로젝트를 진행했습니다. 사용 데이터와 모델 선택 과정, 평가 결과는 프로젝트 기록과 함께 업데이트할 예정입니다.",
    tags: ["Prediction", "Sports Data", "ML"],
    theme: "nba",
  },
  {
    number: "04",
    type: "PUBLIC DATA",
    title: "응급의료센터\n데이터 분석",
    description:
      "응급의료센터 관련 데이터를 분석하고 시각화해 현황을 이해하기 쉽게 표현했습니다. 분석 질문과 인사이트를 보강해 포트폴리오 사례로 발전시키고 있습니다.",
    tags: ["Data Analysis", "Visualization", "Public Data"],
    theme: "medical",
  },
];

const expertise = [
  ["01", "Data Analysis", "데이터를 정리하고 비교하며, 질문에 답할 수 있는 근거를 찾습니다."],
  ["02", "Machine Learning", "예측과 분류 문제를 프로젝트로 구현하며 모델링 경험을 쌓고 있습니다."],
  ["03", "Computer Vision", "OpenCV 기반 실시간 영상 처리와 이미지 분류 문제를 다뤘습니다."],
  ["04", "Visualization", "복잡한 데이터를 그래프와 시각적 이야기로 명확하게 전달합니다."],
  ["05", "Team Leadership", "두 번의 팀 프로젝트에서 리더를 맡아 역할과 진행 과정을 조율했습니다."],
];

const marqueeItems = [
  "택배 라벨 지역 분류",
  "NBA 우승 예측",
  "영어 발음 분류",
  "응급의료센터 분석",
  "웹캠 그림판",
  "빅데이터 날씨 콘테스트",
];

function ContactButton() {
  return (
    <a className="contact-button" href="#contact">
      Contact <ArrowDownRight size={18} aria-hidden="true" />
    </a>
  );
}

function DataOrb() {
  return (
    <motion.div
      className="data-orb"
      initial={{ opacity: 0, scale: 0.82, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.9 }}
    >
      <div className="orb-ring ring-one" aria-hidden="true" />
      <div className="orb-ring ring-two" aria-hidden="true" />
      <img
        className="hero-portrait"
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/hero-portrait.png`}
        alt="권나은 포트폴리오 프로필"
      />
      <span className="orbit-chip chip-one">PYTHON</span>
      <span className="orbit-chip chip-two">VISION</span>
      <span className="orbit-chip chip-three">ANALYSIS</span>
    </motion.div>
  );
}

function ProjectVisual({ theme }: { theme: string }) {
  if (theme === "vision") {
    return (
      <div className="project-visual visual-vision" aria-hidden="true">
        <div className="webcam-frame">
          <MousePointer2 className="cursor-icon" size={28} />
          <span className="paint-line line-a" />
          <span className="paint-line line-b" />
          <span className="paint-line line-c" />
          <div className="color-dots"><i /><i /><i /><i /></div>
        </div>
      </div>
    );
  }
  if (theme === "nba") {
    return (
      <div className="project-visual visual-nba" aria-hidden="true">
        <div className="score-card"><strong>86%</strong><span>MODEL SIGNAL</span></div>
        <div className="court"><span /><span /><span /></div>
      </div>
    );
  }
  if (theme === "medical") {
    return (
      <div className="project-visual visual-medical" aria-hidden="true">
        <div className="pulse-line" />
        <div className="chart-bars">{[42, 72, 54, 86, 64, 93, 58].map((h) => <i key={h} style={{ height: `${h}%` }} />)}</div>
      </div>
    );
  }
  return (
    <div className="project-visual visual-label" aria-hidden="true">
      <div className="shipping-label">
        <span className="label-kicker">REGION CLASSIFIER</span>
        <strong>SEOUL → ?</strong>
        <div className="barcode" />
        <div className="label-grid"><i /><i /><i /></div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0.2, 0.8], [1, 0.94 + index * 0.012]);

  return (
    <div className="project-card-space" ref={cardRef}>
      <motion.article className="project-card" style={{ scale, top: 72 + index * 9 }}>
        <div className="project-card-top">
          <span className="project-number">{project.number}</span>
          <div>
            <span className="project-type">{project.type}</span>
            <h3>{project.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
          </div>
          <span className="status-pill">Case Study</span>
        </div>
        <div className="project-card-bottom">
          <div className="project-copy">
            <p>{project.description}</p>
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
          <ProjectVisual theme={project.theme} />
        </div>
      </motion.article>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} aria-label="주요 메뉴">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </motion.nav>

        <div className="hero-title-wrap">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>AI DATA SCIENCE · PORTFOLIO 2026</motion.p>
          <motion.h1 className="hero-heading" initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.78 }}>
            HI, I&apos;M NAEUN
          </motion.h1>
        </div>

        <DataOrb />

        <div className="hero-bottom">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}>
            데이터를 탐색하고<br />사람이 이해할 수 있는<br />이야기로 만듭니다.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.56 }}><ContactButton /></motion.div>
        </div>
      </section>

      <section className="marquee-section" aria-label="프로젝트 목록">
        {[false, true].map((reverse) => (
          <div className={`marquee-row ${reverse ? "reverse" : ""}`} key={String(reverse)}>
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <div className="marquee-tile" key={`${item}-${i}`}><span>0{(i % marqueeItems.length) + 1}</span>{item}</div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="about" id="about">
        <div className="decor decor-one"><Database size={52} /></div>
        <div className="decor decor-two"><BrainCircuit size={64} /></div>
        <div className="decor decor-three"><Users size={50} /></div>
        <div className="decor decor-four"><Trophy size={54} /></div>
        <motion.div {...fadeUp} className="section-intro">
          <span className="section-label">WHO I AM</span>
          <h2 className="hero-heading">ABOUT ME</h2>
          <p>
            AI데이터사이언스학과 3학년으로, 분석과 예측, 영상처리 프로젝트를 통해 배운 것을 직접 구현하고 있습니다. 낯선 문제를 구조화하고 끝까지 결과물로 만드는 과정에 흥미를 느낍니다.
          </p>
          <ContactButton />
        </motion.div>
      </section>

      <section className="skills" id="skills">
        <motion.div {...fadeUp}>
          <span className="section-label dark-label">WHAT I DO</span>
          <h2>SKILLS</h2>
        </motion.div>
        <div className="expertise-list">
          {expertise.map(([num, title, text], index) => (
            <motion.article {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.07 }} key={num}>
              <span>{num}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="projects" id="projects">
        <motion.div {...fadeUp} className="projects-heading">
          <span className="section-label">SELECTED WORK</span>
          <h2 className="hero-heading">PROJECTS</h2>
        </motion.div>
        <div className="project-stack">
          {projects.map((project, index) => <ProjectCard project={project} index={index} key={project.number} />)}
        </div>
      </section>

      <section className="experience">
        <motion.div {...fadeUp} className="experience-title">
          <span className="section-label">BEYOND PROJECTS</span>
          <h2>EXPERIENCE<br />& GROWTH</h2>
        </motion.div>
        <div className="experience-grid">
          <motion.article {...fadeUp}><Award /><strong>ADsP</strong><span>데이터분석 준전문가 보유</span></motion.article>
          <motion.article {...fadeUp}><Users /><strong>2× LEADER</strong><span>수업 팀 프로젝트 리더 2회</span></motion.article>
          <motion.article {...fadeUp}><Trophy /><strong>2× SCHOLARSHIP</strong><span>멘토·멘티 장학금 2회</span></motion.article>
          <motion.article {...fadeUp}><BrainCircuit /><strong>AI BOOTCAMP</strong><span>방학 중 AI 부트캠프 참여</span></motion.article>
        </div>
        <p className="experience-note">빅데이터 날씨 콘테스트 첫 도전 · 카페 아르바이트 · TOEIC 학습 중</p>
      </section>

      <footer id="contact">
        <span className="section-label">LET&apos;S CONNECT</span>
        <h2 className="hero-heading">NEXT<br />CHAPTER</h2>
        <p>배우고, 분석하고, 더 나은 답을 만들어가는 중입니다.</p>
        <div className="contact-placeholder">EMAIL & GITHUB · COMING SOON</div>
        <div className="footer-bottom"><span>KWON NAEUN</span><a href="#top">BACK TO TOP ↑</a><span>© 2026</span></div>
      </footer>
    </main>
  );
}
