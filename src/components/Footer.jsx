const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>Built with curiosity in Kathmandu, Nepal.</span>
      <span>© {currentYear} Prabhat Bhattarai</span>
    </footer>
  )
}
