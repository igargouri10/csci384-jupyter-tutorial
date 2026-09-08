import Link from 'next/link';
export default function Home() {
  return (
    <main id="main">
      <p className="eyebrow">CSCI 384 · SETUP GUIDE</p>
      <h1>Your first Python notebook.</h1>
      <p className="lead">
        Choose your operating system, pick one workspace, and run your first
        cell. No slides. Just the steps you need.
      </p>
      <h2>01 / Choose your operating system</h2>
      <div className="os-grid">
        {[
          ['windows', 'Windows', 'Windows PC'],
          ['macos', 'macOS', 'MacBook, iMac, or Mac mini'],
          ['linux', 'Linux', 'Ubuntu, Fedora, and other distributions'],
        ].map(([id, name, desc], i) => (
          <Link className="os-card" href={`/${id}`} key={id}>
            <span className="card-number">0{i + 1}</span>
            <h3>
              {name} <span aria-hidden="true">↗</span>
            </h3>
            <p>{desc}</p>
            <strong>View setup guide →</strong>
          </Link>
        ))}
      </div>
      <section className="intro">
        <h2>One notebook. Several ways to get there.</h2>
        <p>
          A Jupyter notebook (<code>.ipynb</code>) combines Python code, its
          output, and written notes. A <strong>kernel</strong> is the Python
          process that runs its cells.
        </p>
        <div className="overview">
          <div>
            <h3>In your browser</h3>
            <p>
              Google Colab needs no local installation. A Google account and
              internet connection get you started.
            </p>
          </div>
          <div>
            <h3>On your computer</h3>
            <p>
              Use VS Code, JupyterLab, or Miniconda. Install once, then keep
              notebooks and files on your computer.
            </p>
          </div>
          <div>
            <h3>With a text editor</h3>
            <p>
              Write a Python script in Notepad++ or another editor, then run it
              from a real notebook environment.
            </p>
          </div>
        </div>
      </section>
      <p className="note">
        New to Python or using a school computer without installation
        permission? Choose your OS, then select Google Colab.
      </p>
    </main>
  );
}
