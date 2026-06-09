import type { NextPage } from 'next'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import LazyComponent from '../components/LazyComponent'
import { useDebounce } from '../helper'
import { useTodoServices } from '../services'
import styles from '../styles/Home.module.css'

const Home: NextPage = () => {
  const router = useRouter()
  const todoServices = useTodoServices()

  const [val, setVal] = useState("")
  const [status, setStatus] = useState("")
  const [debouncedPreview, setDebouncedPreview] = useState("Menunggu input...")

  useDebounce((newVal, newStatus) => {
    setDebouncedPreview(`Keyword: "${newVal || "-"}" | Status: ${newStatus || "ALL"}`)
  }, [val, status], 400)

  useEffect(() => {
    todoServices.getTodos()
      .then((res) => {
        console.log(res)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [todoServices])

  return (
    <div className={styles.container}>
      <Head>
        <title>Next Template | Home</title>
        <meta name="description" content="Next.js template dengan dashboard dan master data demo" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.badge}>Next.js 12 Template</p>
          <h1 className={styles.title}>Selamat datang di Next Template</h1>
          <p className={styles.description}>
            Demo debounce, lazy loading, dan navigasi dashboard dalam satu halaman.
          </p>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Filter Demo</h2>
          <div className={styles.controls}>
            <input
              type="text"
              placeholder="Ketik keyword (debounce 400ms)"
              value={val}
              className={styles.input}
              onChange={(e) => setVal(e.target.value)}
            />
            <select
              value={status}
              className={styles.select}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Semua status</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
          <p className={styles.preview}>{debouncedPreview}</p>
          <button className={styles.primaryBtn} onClick={() => router.push("/dashboard/home")}>
            Buka Dashboard
          </button>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Lazy Load Blocks</h2>
          <div className={styles.lazyGrid}>
            {Array.from({ length: 8 }).map((_, index) => (
              <LazyComponent key={index}>
                <div className={styles.lazyCard}>
                  <strong>Block #{index + 1}</strong>
                  <span>Konten dimuat saat terlihat di viewport.</span>
                </div>
              </LazyComponent>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home
