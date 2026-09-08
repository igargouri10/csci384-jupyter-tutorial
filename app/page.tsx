import Link from '@/components/site-link';
import {
  Monitor,
  Laptop,
  Terminal,
  ArrowUpRight,
  BookOpen,
  Cloud,
  Code2,
  FolderCode,
  Braces,
} from 'lucide-react';
export const dynamic = 'force-static';
const systems = [
  { id: 'windows', name: 'Windows', desc: 'Windows PC', Icon: Monitor },
  {
    id: 'macos',
    name: 'macOS',
    desc: 'MacBook, iMac, or Mac mini',
    Icon: Laptop,
  },
  {
    id: 'linux',
    name: 'Linux',
    desc: 'Ubuntu, Fedora, and other distributions',
    Icon: Terminal,
  },
];
export default function Home() {
  return (
    <main id="main">
      <div className="home-heading">
        <div>
          <p className="eyebrow">
            <span className="signal" /> CSCI 384 / NOTEBOOK LAB
          </p>
          <h1>
            From setup
            <br />
            to <span className="accent">first cell.</span>
          </h1>
          <p className="lead">
            Your route into Python. Choose your system, find your workspace, and
            start running code.
          </p>
        </div>
        <div className="cell-preview" aria-label="Example Python notebook cell">
          <div className="cell-toolbar">
            <Braces size={17} aria-hidden="true" />
            <span>first-notebook.ipynb</span>
            <span className="cell-tag">PYTHON</span>
          </div>
          <div className="cell-code">
            <span className="prompt">[1]</span>
            <code>
              <span className="syntax">print</span>("Hello, Python!")
              <br />
              <span className="syntax">print</span>(2 + 3)
            </code>
          </div>
          <div className="cell-output">
            <span className="prompt">out</span>
            <span>
              Hello, Python!
              <br />5
            </span>
          </div>
          <p className="cell-caption">CODE → RUN → RESULT</p>
        </div>
      </div>
      <div className="section-label">
        <h2>
          <span>01</span> Choose your operating system
        </h2>
        <span>THREE SYSTEMS. ONE STARTING POINT.</span>
      </div>
      <div className="os-grid">
        {systems.map(({ id, name, desc, Icon }, i) => (
          <Link className="os-card" href={`/${id}`} key={id}>
            <div className="card-top">
              <Icon size={27} strokeWidth={1.5} aria-hidden="true" />
              <span className="card-number">0{i + 1}</span>
            </div>
            <h3>{name}</h3>
            <p>{desc}</p>
            <strong>
              Open guide <ArrowUpRight size={18} aria-hidden="true" />
            </strong>
          </Link>
        ))}
      </div>
      <Link className="concept-banner" href="/concepts">
        <span className="concept-banner-icon">
          <BookOpen size={25} aria-hidden="true" />
        </span>
        <div>
          <h2>Understand the pieces.</h2>
          <p>
            Python, notebooks, kernels, and environments — five definitions and
            one clear map.
          </p>
        </div>
        <ArrowUpRight size={24} aria-hidden="true" />
      </Link>
      <section className="intro">
        <div className="section-label">
          <h2>
            <span>02</span> Pick a way to work
          </h2>
        </div>
        <div className="overview">
          <div>
            <Cloud aria-hidden="true" />
            <h3>In your browser</h3>
            <p>
              Start with Google Colab. No local installation; you need internet
              access and a Google account.
            </p>
          </div>
          <div>
            <FolderCode aria-hidden="true" />
            <h3>On your computer</h3>
            <p>
              Use VS Code or JupyterLab. Miniconda offers another way to install
              and manage your Python environment.
            </p>
          </div>
          <div>
            <Code2 aria-hidden="true" />
            <h3>With a text editor</h3>
            <p>
              Write a Python file in Notepad++ or another editor, then run it
              from a notebook.
            </p>
          </div>
        </div>
      </section>
      <p className="note">
        Using a school computer without installation permission? Choose your OS,
        then select Google Colab.
      </p>
    </main>
  );
}
