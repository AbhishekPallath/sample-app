import React from 'react'
import styles from './ProfileCard.module.css'

export default function ProfileCard({ user }) {
  return (
    <div className={styles.card}>
      <div className={styles.cover} style={{ backgroundImage: `url(${user.coverPic})` }} />
      <div className={styles.avatarWrapper}>
        <img className={styles.avatar} src={user.profilePic || user.avatar} alt={`${user.name} avatar`} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{user.name}</h3>
        <p className={styles.info}>{user.city}, {user.country} • {user.age} yrs</p>
        <p className={styles.email}>{user.email}</p>
        <p className={styles.hobby}><strong>Hobby:</strong> {user.hobby}</p>
        <div className={styles.skills}>
          {user.skills && user.skills.map((s, i) => (
            <span key={i} className={styles.skill}>{s}</span>
          ))}
        </div>
      </div>
      <div className={styles.footer}>
        <span className={user.status === 'active' ? styles.statusActive : styles.statusInactive}>{user.status}</span>
      </div>
    </div>
  )
}
