import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Geo-Fenced Attendance System</title>
        <meta name="description" content="Secure QR and Face Recognition Attendance System" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}>
        <main className={styles.main}>
          <Image
            className={styles.logo}
            src="/next.svg"
            alt="App Logo"
            width={180}
            height={38}
            priority
          />
          <h1>Welcome to the Smart Attendance System</h1>
          <p>Use Geo-Fencing, QR Code, and Face Recognition to verify identity securely.</p>

          <ol>
            <li>Step 1: Location Check</li>
            <li>Step 2: QR Code Scan</li>
            <li>Step 3: Face Recognition</li>
          </ol>

          <div className={styles.ctas}>
            <Link href="/scan" className={styles.primary}>
              🚀 Start Attendance
            </Link>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              Read Next.js Docs
            </a>
          </div>
        </main>

        <footer className={styles.footer}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src="/globe.svg" alt="GitHub" width={16} height={16} />
            View on GitHub
          </a>
        </footer>
      </div>
    </>
  );
}
