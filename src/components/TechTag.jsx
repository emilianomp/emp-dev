import s from './TechTag.module.css'

export default function TechTag({ children }) {
  return <span className={s.tag}>{children}</span>
}
