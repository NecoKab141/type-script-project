import { useState } from "react";
import styles from "./Team.module.scss";

export const Team = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const teamMembers = [
    { name: "User", role: "Team Leader", emoji: "👩‍💼" },
    { name: "User", role: "Scrum Master", emoji: "👨‍💻" },
    { name: "User", role: "Developer", emoji: "👩‍💻" },
    { name: "User", role: "Developer", emoji: "👨‍🔧" },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + teamMembers.length) % teamMembers.length,
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="nine2" className={styles.team}>
      <div className={styles.teamContainer}>
        <h2 className={styles.teamTitle}>Наша команда</h2>
        <div className={styles.teamSlider}>
          <button className={styles.teamArrow} onClick={prevSlide}>
            ←
          </button>
          <div className={styles.teamContent}>
            <div className={styles.teamItem}>
              <div className={styles.teamImg}>
                <span className={styles.teamEmoji}>
                  {teamMembers[currentIndex].emoji}
                </span>
              </div>
              <h3 className={styles.teamName}>
                {teamMembers[currentIndex].name}
              </h3>
              <p className={styles.teamRole}>
                {teamMembers[currentIndex].role}
              </p>
            </div>
          </div>
          <button className={styles.teamArrow} onClick={nextSlide}>
            →
          </button>
        </div>
        <ul className={styles.teamDots}>
          {teamMembers.map((_, index) => (
            <li
              key={index}
              className={`${styles.teamDot} ${currentIndex === index ? styles.teamDotActive : ""}`}
              onClick={() => goToSlide(index)}
            ></li>
          ))}
        </ul>
      </div>
    </section>
  );
};
