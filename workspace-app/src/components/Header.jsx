import React from 'react'
import {Sun, Moon} from "lucide-react"

function Header({isDark, toggleTheme}) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Production / All work
      </div>

      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}

        <span>
          {isDark ? "Light mode" : "Dark mode"}
        </span>
      </button>
    </header>
  )
}

export default Header