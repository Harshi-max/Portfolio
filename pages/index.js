import Head from "next/head";
import Portfolio from "./Portfolio";

export default function Home() {
  return (
    <>
      <Head>
        <title>Harshitha Arava | Software Engineer | Backend & AI/LLM</title>
        <meta
          name="description"
          content="Harshitha Arava is a software engineer focused on backend systems, AI/LLM applications, full-stack development, and competitive programming."
        />
        <meta
          name="keywords"
          content="Software Engineer, Backend, AI, LLM, Full Stack, React, Node.js, Python, Machine Learning"
        />
        <meta name="author" content="Harshitha Arava" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* Open Graph */}
        <meta
          property="og:title"
          content="Harshitha Arava | Software Engineer | Backend & AI/LLM"
        />
        <meta
          property="og:description"
          content="Harshitha Arava is a software engineer focused on backend systems, AI/LLM applications, full-stack development, and competitive programming."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://harshitha-arava.vercel.app" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Harshitha Arava | Software Engineer | Backend & AI/LLM"
        />
        <meta
          name="twitter:description"
          content="Harshitha Arava is a software engineer focused on backend systems, AI/LLM applications, full-stack development, and competitive programming."
        />
      </Head>
      <Portfolio />
    </>
  );
}

