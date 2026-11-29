import Container from "@/shared/ui/Container";
import { Link, NavLink } from "react-router/internal/react-server-client";
import styles from "./SiteHeader.module.css";

function SiteHeader() {
  const NAV_ITEMS = [
    { to: "/", label: "Главная", number: "01", end: true },
    { to: "/projects", label: "Проекты", number: "02", end: false },
    { to: "/skills", label: "Навыки", number: "03", end: false },
  ];

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandName}>otiosumax</span>
          <span className={styles.brandTag}>
            Коллекция/{new Date().getFullYear()}
          </span>
        </Link>
        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
              }
            >
              <span className={styles.navNumber}>{item.number}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </Container>
    </header>
  );
}

export default SiteHeader;
