import React from "react";
import s from "./cv.module.scss";
import photo from "../zdenek.jpg";
import {cv} from "../data/cv";
import {profile} from "../data/profile";
import {LANG_PATH, Lang} from "../i18n";
import {CV_PATH, CV_PDF, SITE_URL} from "../seo";

/*
 * Životopis jako obyčejná, rychlá HTML stránka bez 3D — pro recruitery,
 * vyhledávače a tisk. Stejný HTML se přes scripts/build-cv-pdf.mjs tiskne
 * do PDF ke stažení (public/cv/*.pdf), takže co je tady, je i v PDF.
 */

function period(from: string, to: string | null, present: string) {
    return (
        <>
            <time dateTime={from}>{from.slice(0, 4)}</time>
            <span aria-hidden="true"> – </span>
            {to ? <time dateTime={to}>{to.slice(0, 4)}</time> : <span>{present}</span>}
        </>
    );
}

export function CvPage({lang}: {lang: Lang}) {
    const c = cv[lang];
    const other: Lang = lang === "cs" ? "en" : "cs";
    const email = profile.emails[0];
    return (
        <div className={s.page}>
            <nav className={s.toolbar} aria-label={c.labels.toolbar}>
                <a className={s.back} href={LANG_PATH[lang]}>← {c.labels.back}</a>
                <div className={s.toolbarRight}>
                    <a className={s.lang} href={CV_PATH[other]} hrefLang={other} lang={other}>{c.labels.otherLang}</a>
                    {c.labels.downloads.map((d) => (
                        <a key={d.href} className={d.primary ? s.btnPrimary : s.btnGhost} href={d.href} download>
                            {d.label}
                        </a>
                    ))}
                </div>
            </nav>

            <article className={s.paper} itemScope itemType="https://schema.org/Person">
                <header className={s.head}>
                    <img className={s.photo} src={photo.src} alt="Zdeněk Mazurák" width={112} height={142} itemProp="image"/>
                    <div className={s.headText}>
                        <h1 className={s.name}>
                            <span className={s.degree} itemProp="honorificPrefix">Bc.</span>{" "}
                            <span itemProp="name">Zdeněk Mazurák</span>
                        </h1>
                        <p className={s.headline} itemProp="jobTitle">{c.headline}</p>
                        <p className={s.subline}>{c.subline}</p>
                        <ul className={s.contacts}>
                            <li><a href={`mailto:${email}`} itemProp="email">{email}</a></li>
                            <li><a href={SITE_URL} itemProp="url">killov.github.io</a></li>
                            <li><a href={profile.github} rel="me">github.com/killov</a></li>
                            <li><a href={profile.linkedin} rel="me">LinkedIn</a></li>
                            <li itemProp="address">{c.location}</li>
                        </ul>
                    </div>
                </header>

                <section className={s.summary} aria-labelledby="cv-summary">
                    <h2 id="cv-summary" className={s.h2}>{c.labels.summary}</h2>
                    {c.summary.map((p) => <p key={p.slice(0, 24)} dangerouslySetInnerHTML={{__html: p}}/>)}
                    <ul className={s.stats}>
                        {c.stats.map((st) => (
                            <li key={st.label}><strong>{st.value}</strong><span>{st.label}</span></li>
                        ))}
                    </ul>
                </section>

                <div className={s.cols}>
                    <div className={s.main}>
                        <section aria-labelledby="cv-exp">
                            <h2 id="cv-exp" className={s.h2}>{c.labels.experience}</h2>
                            {c.experience.map((job) => (
                                <div key={job.company + job.from} className={s.job} itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
                                    <div className={s.jobHead}>
                                        <h3 className={s.jobTitle}>{job.title}</h3>
                                        <span className={s.period}>{period(job.from, job.to, c.labels.present)}</span>
                                    </div>
                                    <div className={s.company}>
                                        {job.url ? <a href={job.url} itemProp="url"><span itemProp="name">{job.company}</span></a> : <span itemProp="name">{job.company}</span>}
                                        {job.where && <span className={s.where}> · {job.where}</span>}
                                    </div>
                                    {job.intro && <p className={s.jobIntro}>{job.intro}</p>}
                                    {job.groups.map((g) => (
                                        <div key={g.title ?? g.items[0]} className={s.group}>
                                            {g.title && <h4 className={s.groupTitle}>{g.title}</h4>}
                                            <ul className={s.bullets}>
                                                {g.items.map((b) => <li key={b.slice(0, 32)} dangerouslySetInnerHTML={{__html: b}}/>)}
                                            </ul>
                                        </div>
                                    ))}
                                    {job.stack && <p className={`${s.jobStack} ${s.jobTech}`}>{job.stack.join(" · ")}</p>}
                                </div>
                            ))}
                        </section>

                        <section aria-labelledby="cv-projects" className={s.projectsSection}>
                            <h2 id="cv-projects" className={s.h2}>{c.labels.projects}</h2>
                            {c.projects.map((p) => (
                                <div key={p.name} className={s.project}>
                                    <div className={s.jobHead}>
                                        <h3 className={s.projectName}>
                                            {p.url ? <a href={p.url}>{p.name}</a> : p.name}
                                            <span className={s.projectRole}> — {p.role}</span>
                                        </h3>
                                        {p.period && <span className={s.period}>{p.period}</span>}
                                    </div>
                                    <p className={s.projectDesc} dangerouslySetInnerHTML={{__html: p.desc}}/>
                                    <p className={s.jobStack}>{p.stack.join(" · ")}</p>
                                </div>
                            ))}
                        </section>
                    </div>

                    <aside className={s.side}>
                        <section aria-labelledby="cv-skills">
                            <h2 id="cv-skills" className={s.h2}>{c.labels.skills}</h2>
                            {c.skills.map((g) => (
                                <div key={g.title} className={s.skillGroup}>
                                    <h3 className={s.skillTitle}>{g.title}</h3>
                                    <ul className={s.chips}>
                                        {g.items.map((it) => <li key={it} itemProp="knowsAbout">{it}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </section>

                        <section aria-labelledby="cv-strengths">
                            <h2 id="cv-strengths" className={s.h2}>{c.labels.strengths}</h2>
                            <ul className={s.sideList}>
                                {c.strengths.map((x) => <li key={x.slice(0, 24)} dangerouslySetInnerHTML={{__html: x}}/>)}
                            </ul>
                        </section>

                        <section aria-labelledby="cv-edu">
                            <h2 id="cv-edu" className={s.h2}>{c.labels.education}</h2>
                            {c.education.map((e) => (
                                <div key={e.school} className={s.edu} itemProp="alumniOf" itemScope itemType="https://schema.org/EducationalOrganization">
                                    <h3 className={s.skillTitle}>{e.title}</h3>
                                    <div className={s.eduSchool} itemProp="name">{e.school}</div>
                                    <div className={s.period}>{e.period}</div>
                                </div>
                            ))}
                        </section>

                        <section aria-labelledby="cv-lang">
                            <h2 id="cv-lang" className={s.h2}>{c.labels.languages}</h2>
                            <ul className={s.sideList}>
                                {c.languages.map((l) => <li key={l}>{l}</li>)}
                            </ul>
                        </section>

                        <section aria-labelledby="cv-more">
                            <h2 id="cv-more" className={s.h2}>{c.labels.beyond}</h2>
                            <p className={s.sideText}>{c.beyond}</p>
                        </section>
                    </aside>
                </div>

                <footer className={s.foot}>
                    <span>{c.labels.footer}</span>
                    <a href={`${SITE_URL}${CV_PATH[lang]}`}>killov.github.io{CV_PATH[lang]}</a>
                </footer>
            </article>
            <p className={s.pdfNote}>
                <a href={CV_PDF.en} download>{c.labels.pdfNote}</a>
            </p>
        </div>
    );
}
