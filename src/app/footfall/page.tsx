import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/retro/BreadcrumbBar";
import RetroFooter from "@/components/retro/RetroFooter";
import styles from "@/components/retro/retro.module.css";

export const metadata: Metadata = {
    title: "Footfall",
    description: "The private dashboard I built to see how my own websites are doing.",
};

export default function FootfallPage() {
    return (
        <div className={styles.container}>
            <BreadcrumbBar items={[{ label: "footfall" }]} />
            <div className={styles.main}>
                <main style={{ maxWidth: "66ch" }}>
                    <h1 className={styles.title}>Footfall</h1>
                    <p className={styles.subtitle}>{"// how my own websites are doing"}</p>
                    <article className={`${styles.content} mt-6`}>
                        <p>
                            Footfall is a dashboard I built for my own projects. It counts visits, catches errors, and
                            shows which searches bring people to each site. It’s private, so nobody else can sign in.
                        </p>
                        <p>
                            The search numbers come from Google Search Console and Google Analytics. I sign in with my own
                            Google account, and Footfall can only read.
                        </p>
                        <p>
                            <Link href="/footfall/privacy">Read its privacy policy</Link>
                        </p>
                    </article>
                </main>
            </div>
            <RetroFooter />
        </div>
    );
}
