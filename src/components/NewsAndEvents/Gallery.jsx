import React, { useEffect, useState } from 'react'
import axios from 'axios'
import styles from './Gallery.module.css'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import config from '../../config'

function Gallery() {
  const [gallery, setGallery] = useState([])
  const [years, setYears] = useState([])
  const [selectedYear, setSelectedYear] = useState(null)
  const [loading, setLoading] = useState(false)

  const BASE_URL = config.BASE_URL

  const getArray = (data) =>
    Array.isArray(data) ? data : data?.results || []

  // ================= YEARS =================
  const fetchYears = async () => {
    const res = await axios.get(`${BASE_URL}/api/Notices/gallery-years/`)
    const data = getArray(res.data)

    const sorted = data.sort((a, b) => b.id - a.id)
    setYears(sorted)

    if (sorted.length > 0) {
      handleYearClick(sorted[0].id)
    }
  }

  // ================= GALLERY =================
  const fetchGallery = async (yearId) => {
    setLoading(true)

    const url = yearId
      ? `${BASE_URL}/api/Notices/gallery/?year=${yearId}`
      : `${BASE_URL}/api/Notices/gallery/`

    const res = await axios.get(url)
    setGallery(getArray(res.data))

    setLoading(false)
  }

  const handleYearClick = (id) => {
    setSelectedYear(id)
    fetchGallery(id)
  }

  const handleOpen = (item) => {
    if (item.link) window.open(item.link, '_blank')
  }

  useEffect(() => {
    fetchYears()
  }, [])

  return (
    <div>
      <Navbar />

      <div className="introduction-header">
        <h4>Latest Updates &gt; Gallery</h4>
      </div>

      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Captured Moments Last Forever</h1>
        </div>

        <div className={styles.content}>

          {/* ================= GALLERY ================= */}
          <div className={styles.images}>
            {loading ? (
              <p>Loading...</p>
            ) : (
              gallery.map((item) => (
                <div
                  key={item.id}
                  className={styles.imageContainer}
                  onClick={() => handleOpen(item)}
                  style={{ cursor: 'pointer' }}
                >
                  <img src={item.image} alt={item.title_en} />
                  <p>{item.title_en}</p>
                </div>
              ))
            )}
          </div>

          {/* ================= SIDEBAR ================= */}
          <div className={styles.sidebar}>
            <div className={styles.sidebarHeader}>
              <h2>Durgalaxmi Captures</h2>
            </div>

            {years.map((year) => (
              <div
                key={year.id}
                onClick={() => handleYearClick(year.id)}
                className={`${styles.sidebarItem} ${
                  selectedYear === year.id ? styles.active : ''
                }`}
              >
                {year.year_en}
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Gallery