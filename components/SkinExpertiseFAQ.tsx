'use client'

import { useState } from 'react'
import { skinExpertiseFaqs } from '@/lib/faqs'
import styles from './SkinExpertiseFAQ.module.css'

export default function SkinExpertiseFAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}>Preguntas frecuentes</p>
        <h2 className={styles.heading}>Antes de reservar tu experiencia</h2>

        <div className={styles.list}>
          {skinExpertiseFaqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className={styles.item}>
                <h3>
                  <button
                    type="button"
                    className={styles.question}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M2 9h14M9 2v14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className={`${styles.answerWrap} ${isOpen ? styles.answerWrapOpen : ''}`}>
                  <p className={styles.answer}>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
