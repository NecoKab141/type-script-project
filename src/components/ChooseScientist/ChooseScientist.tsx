import { useState } from "react";
import styles from "./ChooseScientist.module.scss";

const scientists = [
  { 
    name: "Albert", 
    surname: "Einstein", 
    born: 1879, 
    dead: 1955, 
    id: "one" 
  },
  { 
    name: "Isaac", 
    surname: "Newton", 
    born: 1643, 
    dead: 1727, 
    id: "two" 
  },
  { 
    name: "Galileo", 
    surname: "Galilei", 
    born: 1564, 
    dead: 1642, 
    id: "three" 
  },
  { 
    name: "Marie", 
    surname: "Curie", 
    born: 1867, 
    dead: 1934, 
    id: "four" 
  },
  { 
    name: "Johannes", 
    surname: "Kepler", 
    born: 1571, 
    dead: 1630, 
    id: "five" 
  },
  {
    name: "Nicolaus",
    surname: "Copernicus",
    born: 1473,
    dead: 1543,
    id: "six",
  },
  { name: "Max", 
    surname: "Planck", 
    born: 1858, 
    dead: 1947, 
    id: "seven" 
  },
  {
    name: "Katherine",
    surname: "Blodgett",
    born: 1898,
    dead: 1979,
    id: "eight",
  },
  { name: "Ada", 
    surname: "Lovelace", 
    born: 1815, 
    dead: 1852, 
    id: "nine" 
  },
  { name: "Sarah E.", 
    surname: "Goode", 
    born: 1855, 
    dead: 1905, 
    id: "ten" 
  },
  { 
    name: "Lise", 
    surname: "Meitner", 
    born: 1878, 
    dead: 1968, 
    id: "eleven" 
  },
  {
    name: "Hanna",
    surname: "Hammarström",
    born: 1829,
    dead: 1909,
    id: "twelve",
  },
];

export const ChooseScientist = () => {
  const [filteredScientists, setFilteredScientists] = useState(scientists);
  const [activeFilter, setActiveFilter] = useState("");

  const showBornIn19th = () => {
    const filtered = scientists.filter((s) => s.born >= 1801 && s.born <= 1900);
    setFilteredScientists(filtered);
    setActiveFilter("19 століття");
  };

  const showEinsteinBirth = () => {
    const filtered = scientists.filter((s) => s.surname === "Einstein");
    setFilteredScientists(filtered);
    setActiveFilter("Albert Einstein");
  };

  const sortByAlphabet = () => {
    const sorted = [...scientists].sort((a, b) =>
      a.surname.localeCompare(b.surname),
    );
    setFilteredScientists(sorted);
    setActiveFilter("за алфавітом");
  };

  const showByLetterC = () => {
    const filtered = scientists.filter((s) =>
      s.surname.toLowerCase().startsWith("c"),
    );
    setFilteredScientists(filtered);
    setActiveFilter('прізвище на "С"');
  };

  const sortByAge = () => {
    const sorted = [...scientists].sort(
      (a, b) => b.dead - b.born - (a.dead - a.born),
    );
    setFilteredScientists(sorted);
    setActiveFilter("за віком");
  };

  const removeByLetterA = () => {
    const filtered = scientists.filter(
      (s) => !s.name.toLowerCase().startsWith("a"),
    );
    setFilteredScientists(filtered);
    setActiveFilter('ім\'я не на "А"');
  };

  const showLatestBorn = () => {
    const latest = [...scientists].sort((a, b) => b.born - a.born)[0];
    setFilteredScientists([latest]);
    setActiveFilter("народився найпізніше");
  };

  const showLongestShortest = () => {
    const withAge = [...scientists].map((s) => ({
      ...s,
      age: s.dead - s.born,
    }));
    const longest = withAge.sort((a, b) => b.age - a.age)[0];
    const shortest = withAge.sort((a, b) => a.age - b.age)[0];
    setFilteredScientists([longest, shortest]);
    setActiveFilter("найдовше і найменше життя");
  };

  const showSameLetters = () => {
    const filtered = scientists.filter(
      (s) => s.name[0].toLowerCase() === s.surname[0].toLowerCase(),
    );
    setFilteredScientists(filtered);
    setActiveFilter("перші літери співпадають");
  };

  const resetFilters = () => {
    setFilteredScientists(scientists);
    setActiveFilter("");
  };

  return (
    <section id="ten2" className={styles.chooseScientist}>
      <div className={styles.chooseScientistContainer}>
        <div className={styles.chooseScientistLine}></div>

        <div className={styles.chooseScientistHeader}>
          <h2 className={styles.chooseScientistTitle}>Вчені</h2>
          {activeFilter && (
            <span className={styles.activeFilter}>Фільтр: {activeFilter}</span>
          )}
          <button
            className={styles.chooseScientistReset}
            onClick={resetFilters}
          >
            🔄 Скинути фільтри
          </button>
        </div>

        <div className={styles.scientistsGrid}>
          {filteredScientists.map((scientist) => (
            <div key={scientist.id} className={styles.scientistCard}>
              <h3 className={styles.scientistName}>
                {scientist.name} {scientist.surname}
              </h3>
              <p className={styles.scientistDates}>
                {scientist.born} - {scientist.dead}
              </p>
              <p className={styles.scientistAge}>
                Вік: {scientist.dead - scientist.born} років
              </p>
            </div>
          ))}
        </div>

        {filteredScientists.length === 0 && (
          <p className={styles.noScientists}>Немає вчених за цим фільтром</p>
        )}

        <div className={styles.chooseScientistContent}>
          <ul className={styles.chooseScientistList}>
            <li>
              <button
                onClick={showBornIn19th}
                className={styles.chooseScientistButton}
              >
                Які вчені народилися в 19 ст.
              </button>
            </li>
            <li>
              <button
                onClick={showEinsteinBirth}
                className={styles.chooseScientistButton}
              >
                Знайти рік народження Albert Einstein
              </button>
            </li>
            <li>
              <button
                onClick={sortByAlphabet}
                className={styles.chooseScientistButton}
              >
                Відсортувати вчених за алфавітом
              </button>
            </li>
            <li>
              <button
                onClick={showByLetterC}
                className={styles.chooseScientistButton}
              >
                Знайти вчених, прізвища яких починаються на літеру "С"
              </button>
            </li>
            <li>
              <button
                onClick={sortByAge}
                className={styles.chooseScientistButton}
              >
                Відсортувати вчених за кількістю прожитих років
              </button>
            </li>
            <li>
              <button
                onClick={removeByLetterA}
                className={styles.chooseScientistButton}
              >
                Видалити всіх вчених, ім'я яких починається на "А"
              </button>
            </li>
            <li>
              <button
                onClick={showLatestBorn}
                className={styles.chooseScientistButton}
              >
                Знайти вченого, який народився найпізніше
              </button>
            </li>
            <li>
              <button
                onClick={showLongestShortest}
                className={styles.chooseScientistButton}
              >
                Знайти вченого, який прожив найдовше і вченого, який прожив
                найменше
              </button>
            </li>
            <li>
              <button
                onClick={showSameLetters}
                className={styles.chooseScientistButton}
              >
                Знайти вчених, в яких співпадають перші літери імені і прізвища
              </button>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
