import Head from 'next/head';
import Quiz from '../components/Quiz';

export default function Home() {
  return (
    <>
      <Head>
        <title>Celigo Certification Quiz</title>
        <meta name="description" content="Interactive Celigo platform certification quiz" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Quiz />
      </main>
    </>
  );
}
