import React from 'react'
import {LayoutGrid, Clapperboard, Film, Package, Settings, Users} from "lucide-react"

function SideBar({clients}) {
    const productionLinks = [
        {
            label: "All Work",
            icon: LayoutGrid
        },
        {
            label: "Shoots",
            icon: Clapperboard
        },
        {
            label: "Post",
            icon: Film
        },
        {
            label: "Deliveries",
            icon: Package
        }
    ]

  return (
     <aside className="sidebar">
      <div className="brand">
        Workspace<span>.</span>
      </div>

      <nav>
        <p className="nav-label">Production</p>

        {productionLinks.map(({ label, icon: Icon }, index) => (
          <a
            key={label}
            href="#"
            className={`nav-link ${index === 0 ? "is-active" : ""}`}
            onClick={(event) => event.preventDefault()}
          >
            <Icon size={16} />
            {label}
          </a>
        ))}

        <p className="nav-label">Clients</p>

        {clients.map((client) => (
          <a
            key={client.name}
            href="#"
            className="nav-link"
            onClick={(event) => event.preventDefault()}
          >
            <Users size={15} />
            {client.name}
          </a>
        ))}

        <p className="nav-label">Internal</p>

        <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>
          <Settings size={15} />
          Admin
        </a>
      </nav>
    </aside>
  )
}

export default SideBar