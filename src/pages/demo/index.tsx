import Head from "next/head";
import styles from "./demo.module.scss";
import { Container } from "react-bootstrap";
import NextImage from "@/component/Image/NextImage";
import { Header } from "@/layout/header";
import Link from "next/link";

export default function Careers({ ...props }) {
  return (
    <>
      <Head>
        <title>Demo | Rootficus</title>
      </Head>
      <main className={styles.main}>
        <Header />
        <section className={styles.banner}>
          <Container className={styles.container}>
            <div className={styles.wrapper}>
              <div className={styles.item}>
                <Link className={styles.image} href="/demo/rf-restaurant">
                  <NextImage src={"/images/rf-rest.jpeg"} alt={""} />
                  <h2>RF Restaurant</h2>
                </Link>
              </div>
              <div className={styles.item}>
                <Link className={styles.image} href="/demo/rf-store">
                  <NextImage src={"/images/rf_store.png"} alt={""} />
                  <h2>RF Store</h2>
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
