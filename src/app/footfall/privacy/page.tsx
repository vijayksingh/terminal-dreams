import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/retro/BreadcrumbBar";
import RetroFooter from "@/components/retro/RetroFooter";
import styles from "@/components/retro/retro.module.css";

// Google shows this page to anyone who is asked to sign in to Footfall. When Footfall changes what it reads or keeps, change it here.
export const metadata: Metadata = {
    title: "Footfall privacy policy",
    description: "What Footfall reads from Google, what it keeps, and how to disconnect it.",
};

export default function FootfallPrivacyPage() {
    return (
        <div className={styles.container}>
            <BreadcrumbBar items={[{ label: "footfall", href: "/footfall" }, { label: "privacy" }]} />
            <div className={styles.main}>
                <main style={{ maxWidth: "66ch" }}>
                    <h1 className={styles.title}>Footfall privacy policy</h1>
                    <p className={styles.subtitle}>{"// last changed 24 December 2026"}</p>
                    <article className={`${styles.content} mt-6`}>
                        <p>
                            Footfall is a private dashboard. It shows the person who runs it how their own websites are
                            doing. Nobody else can sign in to it.
                        </p>

                        <h2>Data from Google</h2>
                        <p>
                            When the owner signs in with Google, Footfall may read two things: Search Console and Google
                            Analytics, for that person’s own websites. It asks for permission to read only, so it can’t
                            change anything in either.
                        </p>
                        <p>
                            From Search Console it reads searches, views, clicks, positions, and which pages Google has
                            listed. From Analytics it reads totals, such as the number of visits and where they came from.
                        </p>

                        <h2>How the numbers are used</h2>
                        <p>
                            Footfall shows the numbers to the owner and suggests what to improve on their sites. The owner
                            can also let their own AI assistant read them. They are never sold or used for ads.
                        </p>
                        <p>
                            Footfall’s use of information received from Google’s APIs follows the{" "}
                            <a href="https://developers.google.com/terms/api-services-user-data-policy">
                                Google API Services User Data Policy
                            </a>
                            , including the Limited Use requirements.
                        </p>

                        <h2>Storage and disconnecting</h2>
                        <p>
                            The Google sign-in is stored encrypted on Footfall’s own server. The numbers are stored in its
                            database there.
                        </p>
                        <p>
                            Pressing Disconnect in Footfall deletes the sign-in and tells Google that it is over. The owner
                            can also end it from their <a href="https://myaccount.google.com/connections">Google Account</a>.
                            Numbers that were already read stay until the owner deletes them.
                        </p>

                        <h2>Visitors to the owner’s websites</h2>
                        <p>
                            Footfall counts visits on some of those sites, including this one. It doesn’t store a visitor’s
                            IP address, their browser’s identification text, or the part of a page address after the
                            question mark. It doesn’t count browsers that send Global Privacy Control.
                        </p>

                        <h2>Contact</h2>
                        <p>The address to write to is on Google’s sign-in page for Footfall.</p>
                    </article>
                </main>
            </div>
            <RetroFooter />
        </div>
    );
}
