import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import './App.css'

function Landing() {
  const navigate = useNavigate()
  return (
    <div className="centered">
      <h1>Artopia</h1>
      <button className="primary" onClick={() => navigate('/login')}>Get Started</button>
    </div>
  )
}

function Login() {
  const navigate = useNavigate()
  return (
    <div className="card narrow">
      <h2>Welcome back</h2>
      <input className="input" placeholder="Email" />
      <input className="input" placeholder="Password" type="password" />
      <button className="primary" onClick={() => navigate('/roles')}>Login</button>
      <Link to="/">Back</Link>
    </div>
  )
}

function RoleSelection() {
  const navigate = useNavigate()
  const roles = [
    { key: 'artist', label: 'Artist' },
    { key: 'visitor', label: 'Visitor' },
    { key: 'curator', label: 'Curator' },
    { key: 'admin', label: 'Admin' },
  ]
  return (
    <div className="card roles">
      <h2>Who are you?</h2>
      {roles.map(r => (
        <button key={r.key} className="pill" onClick={() => navigate(`/home/${r.key}`)}>{r.label}</button>
      ))}
      <Link to="/login">Back</Link>
    </div>
  )
}

function HomeLayout({ title, actions }) {
  return (
    <div className="home">
      <header className="toolbar">
        <h3>{title}</h3>
        <nav className="actions">
          {actions?.map(a => (
            <button key={a} className="chip">{a}</button>
          ))}
        </nav>
      </header>
      <main className="grid">
        {[1,2,3].map(i => (
          <article key={i} className="card">
            <div className="thumb" />
            <div className="row">
              <span>Artwork {i}</span>
              <button className="link">Details</button>
            </div>
          </article>
        ))}
      </main>
      <footer className="footer">Help | About | Terms | Contact us</footer>
    </div>
  )
}

function ArtistHome() {
  return <HomeLayout title="Welcome, Artist" actions={["Total Submits","Total Sales","Pending Orders"]} />
}
function VisitorHome() {
  return <HomeLayout title="Welcome, Visitor" actions={["Followed Artists","Wishlist","Visited Items"]} />
}
function CuratorHome() {
  return <HomeLayout title="Welcome, Curator" actions={["Total Exhibits","Pending Approvals","Chatbox"]} />
}
function AdminHome() {
  return <HomeLayout title="Welcome, Admin" actions={["Manage Users","Reports","Gallery Settings"]} />
}

export default function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/roles" element={<RoleSelection />} />
        <Route path="/home/artist" element={<ArtistHome />} />
        <Route path="/home/visitor" element={<VisitorHome />} />
        <Route path="/home/curator" element={<CuratorHome />} />
        <Route path="/home/admin" element={<AdminHome />} />
      </Routes>
    </div>
  )
}
