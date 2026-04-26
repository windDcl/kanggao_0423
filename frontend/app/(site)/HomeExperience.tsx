"use client";

import Lenis from "lenis";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/Button";

import styles from "./HomePage.module.css";

const heroImages = ["/images/site/home/hero1.jpg", "/images/site/home/hero2.jpg", "/images/site/home/hero3.jpg"];

const teamMembers = [
  { name: "张敏", role: "合伙人", image: "/images/site/team/member-1.jpg" },
  { name: "李若思", role: "合伙人", image: "/images/site/team/member-2.jpg" },
  { name: "王津", role: "合伙人", image: "/images/site/team/member-3.jpg" },
  { name: "陈昱", role: "合伙人", image: "/images/site/team/member-4.jpg" },
];

const insights = [
  {
    title: "康诰助力某企业完成复杂股权结构重组",
    excerpt: "本次项目涉及多层股权的路径选择和治理，康诰团队为客户提供了全面的法律支持与解决方案。",
    date: "2024/05/20",
    image: "/images/site/home/news-1.png",
  },
  {
    title: "康诰律师受邀出席行业法律研讨会",
    excerpt: "就企业合规与风险管理等热点议题分享观点，与业内同仁深入交流。",
    date: "2024/05/15",
    image: "/images/site/home/news-2.png",
  },
  {
    title: "康诰为客户提供常年法律顾问服务",
    excerpt: "通过系统化的服务机制，帮助客户识别风险、优化流程，提升治理效率。",
    date: "2024/05/10",
    image: "/images/site/home/news-3.png",
  },
];

export function HomeExperience() {
  const [heroIndex, setHeroIndex] = useState(0);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.35,
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.75,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };

    frame = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      sectionRefs.current.forEach((section) => section?.classList.add(styles.isVisible));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.isVisible);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroImages.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, []);

  const setSectionRef = (index: number) => (node: HTMLElement | null) => {
    sectionRefs.current[index] = node;
  };

  return (
    <main className={styles.home}>
      <section className={[styles.hero, styles.isVisible].join(" ")} ref={setSectionRef(0)}>
        <div className={styles.heroSlides} aria-hidden="true">
          {heroImages.map((src, index) => (
            <div className={[styles.heroSlide, index === heroIndex ? styles.activeSlide : ""].join(" ")} key={src}>
              <Image alt="" fill priority={index === 0} sizes="100vw" src={src} />
            </div>
          ))}
        </div>
        <div className={styles.heroVeil} />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1>在不确定中，提供确定性的法律解决方案</h1>
            <p>以审慎、结构化与长期主义的方式，为企业与机构客户提供可执行的法律支持。</p>
            <span className={styles.goldLine} />
            <Button href="/about">了解更多　→</Button>
          </div>
        </div>
      </section>

      <section className={[styles.section, styles.aboutSection].join(" ")} ref={setSectionRef(1)}>
        <div className={styles.shell}>
          <div className={styles.sectionCopy}>
            <h2>关于我们</h2>
            <span className={styles.shortLine} />
            <p>
              康诰律师事务所是一家致力于为客户提供高品质法律服务的律师事务所。我们秉持专业、审慎、诚信的服务理念，以客户的长期利益为核心，在复杂的商业环境中提供切实可行的法律解决方案。
            </p>
            <Button href="/about">了解更多　→</Button>
          </div>
          <div className={styles.aboutImage}>
            <Image alt="康诰律师事务所办公空间" fill sizes="(max-width: 768px) 100vw, 48vw" src="/images/site/home/about-space.png" />
          </div>
        </div>
      </section>

      <section className={[styles.section, styles.teamSection].join(" ")} ref={setSectionRef(2)}>
        <div className={styles.shell}>
          <div className={styles.sectionCopy}>
            <h2>专业团队</h2>
            <span className={styles.shortLine} />
            <p>我们的律师团队汇聚了在各个专业领域拥有丰富经验的法律专业人士，能够在多元化的法律场景中为客户提供精准、高效的法律服务。</p>
            <Button href="/team">查看团队　→</Button>
          </div>
          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <Link className={styles.teamCard} href="/team" key={member.name} style={{ "--delay": `${index * 85}ms` } as CSSProperties}>
                <Image alt={member.name} fill sizes="(max-width: 768px) 45vw, 15vw" src={member.image} />
                <span>{member.name}</span>
                <small>{member.role}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={[styles.section, styles.insightsSection].join(" ")} ref={setSectionRef(3)}>
        <div className={styles.shellBlock}>
          <div className={styles.sectionTop}>
            <div>
              <h2>专业资讯</h2>
              <span className={styles.shortLine} />
            </div>
            <Link href="/insights">查看更多资讯　→</Link>
          </div>
          <div className={styles.insightGrid}>
            {insights.map((item, index) => (
              <Link className={styles.insightCard} href="/insights" key={item.title} style={{ "--delay": `${index * 90}ms` } as CSSProperties}>
                <div className={styles.insightImage}>
                  <Image alt={item.title} fill sizes="(max-width: 768px) 100vw, 31vw" src={item.image} />
                </div>
                <div className={styles.insightBody}>
                  <time>{item.date}</time>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={[styles.section, styles.careerSection].join(" ")} ref={setSectionRef(4)}>
        <div className={styles.shell}>
          <div className={styles.sectionCopy}>
            <h2>加入我们</h2>
            <span className={styles.shortLine} />
            <p>我们始终相信，优秀的人才是成就客户与团队的核心力量。如果你追求专业成长，认同我们的价值观，欢迎加入康诰。</p>
            <Button href="/careers">查看职位　→</Button>
          </div>
          <div className={styles.careerImage}>
            <Image alt="加入康诰" fill sizes="(max-width: 768px) 100vw, 50vw" src="/images/site/home/career.png" />
          </div>
        </div>
      </section>
    </main>
  );
}
