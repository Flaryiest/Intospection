import styles from './experiences.module.css'

export default function Experiences() {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Experiences</h1>
                <p className={styles.subtitle}>
                    A running log of things I've done, am doing, and hope
                    to do. Roughly in order of recency.
                </p>
            </div>

            <div className={styles.columns}>
                <div className={styles.main}>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Work</h2>
                        <div className={styles.entry}>
                            <div className={styles.entryHeader}>
                                <h3 className={styles.entryTitle}>
                                    <a
                                        href="https://hamming.ai"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.link}
                                    >
                                        Hamming AI
                                    </a>
                                </h3>
                                <span className={styles.entryMeta}>
                                    YC S24 SWE Intern
                                </span>
                            </div>
                            <p className={styles.entryDesc}>
                                Testing for AI voice agents. Breaking,
                                testing, and red teaming them before you
                                talk to them.
                            </p>
                        </div>

                        <div className={styles.entry}>
                            <div className={styles.entryHeader}>
                                <h3 className={styles.entryTitle}>
                                    <a
                                        href="https://magichour.ai"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.link}
                                    >
                                        Magic Hour
                                    </a>
                                </h3>
                                <span className={styles.entryMeta}>
                                    YC W24 SWE Intern
                                </span>
                            </div>
                            <p className={styles.entryDesc}>
                                AI video generation platform. Helped build
                                things that make pixels move in ways they
                                probably shouldn't.
                            </p>
                        </div>

                        <div className={styles.entry}>
                            <div className={styles.entryHeader}>
                                <h3 className={styles.entryTitle}>
                                    <a
                                        href="https://nwplus.io"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.link}
                                    >
                                        nwPlus
                                    </a>
                                </h3>
                                <span className={styles.entryMeta}>
                                    Developer
                                </span>
                            </div>
                            <p className={styles.entryDesc}>
                                Hosting the largest hackathons in Western
                                Canada.
                            </p>
                        </div>

                        <div className={styles.entry}>
                            <div className={styles.entryHeader}>
                                <h3 className={styles.entryTitle}>
                                    <a
                                        href="https://heartline.app"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.link}
                                    >
                                        Heartline
                                    </a>
                                </h3>
                                <span className={styles.entryMeta}>
                                    SWE Intern
                                </span>
                            </div>
                            <p className={styles.entryDesc}>
                                AI-powered mental health app. Worked on the
                                intervention pipeline and helped redesign
                                the interface with the design team. React
                                Native and Golang.
                            </p>
                        </div>

                        <div className={styles.entry}>
                            <div className={styles.entryHeader}>
                                <h3 className={styles.entryTitle}>
                                    <a
                                        href="https://futurlign.org"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.link}
                                    >
                                        Futurlign
                                    </a>
                                </h3>
                                <span className={styles.entryMeta}>
                                    Technical Director · Co-Founder
                                </span>
                            </div>
                            <p className={styles.entryDesc}>
                                AI education nonprofit. Led workshops for
                                300+ students on practical AI and coding.
                                Secured $5,000+ in funding for curriculum
                                development and outreach.
                            </p>
                        </div>


                    </section>

                    <div className={styles.divider}></div>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Learning</h2>

                        <div className={styles.entry}>
                            <div className={styles.entryHeader}>
                                <h3 className={styles.entryTitle}>
                                    Probability
                                </h3>
                                <span className={styles.entryMeta}>
                                    currently
                                </span>
                            </div>
                            <p className={styles.entryDesc}>
                                Learning to reason about uncertainty,
                                which turns out to be most things.
                            </p>
                        </div>

                        <div className={styles.entry}>
                            <div className={styles.entryHeader}>
                                <h3 className={styles.entryTitle}>
                                    Research
                                </h3>
                                <span className={styles.entryMeta}>
                                    exploring
                                </span>
                            </div>
                            <p className={styles.entryDesc}>
                                Looking into research opportunities.
                                Still figuring out the exact direction,
                                but the pull toward understanding things
                                deeply is hard to ignore.
                            </p>
                        </div>
                    </section>

                    <div className={styles.divider}></div>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Someday</h2>

                        <div className={styles.entry}>
                            <p className={styles.entryDesc}>
                                Travel the world. Become a great person,
                                or at least an interesting one.
                            </p>
                        </div>
                    </section>

                    <div className={styles.divider}></div>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Log</h2>
                        <p className={styles.logSubtitle}>
                            Small but unique parts of my life.
                        </p>

                        <div className={styles.log}>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    YC Startup School 2026
                                </span>
                                <span className={styles.logNote}>
                                    Flown out to SF
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    Hack The Change 2025
                                </span>
                                <span className={styles.logNote}>
                                    3rd Place Winner. Won $2,000, ran it back
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    Hack The Change 2024
                                </span>
                                <span className={styles.logNote}>
                                    1st Place Winner. Won $5,000
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    MiniMedi Hacks 2024
                                </span>
                                <span className={styles.logNote}>
                                    1st Place Winner. 300 participants
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    Undercity Hackathon
                                </span>
                                <span className={styles.logNote}>
                                    Flown out to SF for a hackathon
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    GenTalks
                                </span>
                                <span className={styles.logNote}>
                                    Web Developer
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    Calgary Science Spelling Challenge
                                </span>
                                <span className={styles.logNote}>
                                    IT Director
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    Elvaria Music Foundation
                                </span>
                                <span className={styles.logNote}>
                                    IT Director
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    Honours with Distinction
                                </span>
                                <span className={styles.logNote}>
                                    Every semester, every year
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    Vex Robotics
                                </span>
                                <span className={styles.logNote}>
                                    3388A
                                </span>
                            </div>
                            <div className={styles.logItem}>
                                <span className={styles.logTitle}>
                                    Ascend
                                </span>
                                <span className={styles.logNote}>
                                    Catch me building on Saturdays
                                </span>
                            </div>
                        </div>
                    </section>
                </div>

                <aside className={styles.aside}>
                    <div className={styles.asideCard}>
                        <h3 className={styles.asideLabel}>Now</h3>
                        <ul className={styles.asideList}>
                            <li>Breaking voice agents at Hamming AI</li>
                            <li>Studying science at UBC</li>
                            <li>Exploring anything that seems interesting</li>
                        </ul>
                    </div>

                    <div className={styles.asideCard}>
                        <h3 className={styles.asideLabel}>Interests</h3>
                        <ul className={styles.asideList}>
                            <li>AI and agents</li>
                            <li>React</li>
                            <li>Reading</li>
                            <li>Going for long walks</li>
                        </ul>
                    </div>

                    <div className={styles.asideCard}>
                        <h3 className={styles.asideLabel}>Values</h3>
                        <p className={styles.asideText}>
                            Build things that matter. Learn in public.
                            Stay curious. Be kind.
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    )
}
