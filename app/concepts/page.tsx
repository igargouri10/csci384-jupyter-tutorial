import Link from '@/components/site-link';
import {
  Code2,
  BookOpen,
  Cpu,
  Package,
  Boxes,
  ArrowRight,
  ArrowLeftRight,
  ExternalLink,
} from 'lucide-react';
export const dynamic = 'force-static';
export const metadata = {
  title: 'Concepts & relationship map | Python Notebook Guide',
  description:
    'Official-source definitions of Python, Jupyter Notebook, kernel, Miniconda, and conda, with a beginner-friendly relationship diagram.',
};
const definitions = [
  {
    id: 'python',
    name: 'Python',
    role: 'THE PROGRAMMING LANGUAGE',
    Icon: Code2,
    quote:
      'Python is an interpreted, object-oriented, high-level programming language with dynamic semantics.',
    source: 'Python Software Foundation · What is Python?',
    url: 'https://www.python.org/doc/essays/blurb/',
    plain:
      'You write instructions in Python. A Python interpreter executes them; in a notebook, a Python kernel handles that execution.',
  },
  {
    id: 'jupyter',
    name: 'Jupyter Notebook',
    role: 'THE NOTEBOOK APPLICATION',
    Icon: BookOpen,
    quote:
      'Jupyter Notebook is a notebook authoring application, under the Project Jupyter umbrella.',
    source: 'Project Jupyter · The Jupyter Notebook',
    url: 'https://jupyter-notebook.readthedocs.io/en/stable/notebook.html',
    plain:
      'The application lets you edit and run notebooks. A notebook document (.ipynb) stores code, notes, and outputs. JupyterLab and VS Code can also open notebook documents.',
  },
  {
    id: 'kernel',
    name: 'Kernel',
    role: 'THE RUNNING PROCESS',
    Icon: Cpu,
    quote:
      'Kernels are programming language specific processes that run independently and interact with the Jupyter Applications and their user interfaces.',
    source: 'Project Jupyter · Kernels',
    url: 'https://docs.jupyter.org/en/latest/projects/kernels.html',
    plain:
      'The kernel receives code, runs it, and sends results back. For Python, ipykernel is a common choice. Restarting it clears variables from memory, but does not erase your saved notebook.',
  },
  {
    id: 'miniconda',
    name: 'Miniconda',
    role: 'THE MINIMAL INSTALLER',
    Icon: Package,
    quote:
      'Miniconda installs only conda, Python, and their dependencies into a minimal base environment, with no extra packages and no graphical interface.',
    source: 'Anaconda · Miniconda',
    url: 'https://www.anaconda.com/docs/getting-started/concepts/anaconda-or-miniconda#miniconda',
    plain:
      'Use it to get conda and an initial Python installation. You then install tools such as JupyterLab into a project environment. Miniconda does not include a ready-to-use Jupyter installation.',
  },
  {
    id: 'conda',
    name: 'conda',
    role: 'THE PACKAGE & ENVIRONMENT MANAGER',
    Icon: Boxes,
    quote:
      'Conda provides package, dependency, and environment management for any language.',
    source: 'conda · Official documentation',
    url: 'https://docs.conda.io/projects/conda/en/stable/index.html',
    plain:
      'Use conda to create separate environments and install their Python versions and packages. Miniconda is one way to install conda; conda is the tool you use afterward.',
  },
];
export default function Concepts() {
  return (
    <main id="main">
      <Link className="back" href="/">
        ← Back to setup
      </Link>
      <div className="concepts-intro">
        <p className="eyebrow">NOTEBOOK LAB / THE BASICS</p>
        <h1>
          Five pieces.
          <br />
          <span className="accent">One working notebook.</span>
        </h1>
        <p className="lead">
          Learn what each tool does before you install it. Each definition below
          includes a short quotation from its official documentation, followed
          by our plain-language explanation.
        </p>
      </div>
      <nav className="concept-nav" aria-label="Jump to concept">
        {definitions.map((d) => (
          <a key={d.id} href={`#${d.id}`}>
            {d.name}
          </a>
        ))}
        <a href="#relationship">Relationship map ↓</a>
      </nav>
      <section className="definitions" aria-label="Official definitions">
        {definitions.map(
          ({ id, name, role, Icon, quote, source, url, plain }) => (
            <article className="definition" id={id} key={id}>
              <div className="definition-heading">
                <Icon aria-hidden="true" />
                <div>
                  <h2>{name}</h2>
                  <p className="role">{role}</p>
                </div>
              </div>
              <blockquote cite={url}>“{quote}”</blockquote>
              <a className="source-link" href={url}>
                {source}
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <p className="plain">
                <strong>IN PLAIN LANGUAGE · OUR EXPLANATION</strong>
                {plain}
              </p>
            </article>
          ),
        )}
      </section>
      <section id="relationship">
        <p className="eyebrow">THE RELATIONSHIP MAP</p>
        <h2>Installing tools and running code are two different steps.</h2>
        <p>
          This simplified map shows one local setup using Miniconda. It is an
          explanation based on the sources above, not an official vendor
          diagram.
        </p>
        <figure className="diagram">
          <h3>01 / SET UP YOUR TOOLS — OPTIONAL CONDA ROUTE</h3>
          <div className="flow">
            <div className="flow-node">
              <Package aria-hidden="true" />
              <div>
                <strong>Miniconda</strong>
                <small>The installer</small>
              </div>
            </div>
            <div className="flow-arrow">
              <span>installs</span>
              <ArrowRight aria-hidden="true" />
            </div>
            <div className="flow-node">
              <Boxes aria-hidden="true" />
              <div>
                <strong>conda + Python</strong>
                <small>In a minimal base environment</small>
              </div>
            </div>
          </div>
          <div className="environment-box">
            <p>↓ THEN USE CONDA TO CREATE A PROJECT ENVIRONMENT AND INSTALL:</p>
            <div className="flow">
              <div className="flow-node">
                <Code2 aria-hidden="true" />
                <div>
                  <strong>Python</strong>
                  <small>The interpreter & packages</small>
                </div>
              </div>
              <div className="flow-node">
                <Cpu aria-hidden="true" />
                <div>
                  <strong>ipykernel</strong>
                  <small>Python kernel software</small>
                </div>
              </div>
              <div className="flow-node">
                <BookOpen aria-hidden="true" />
                <div>
                  <strong>Jupyter Notebook / Lab</strong>
                  <small>The notebook application</small>
                </div>
              </div>
            </div>
          </div>
          <div className="execution">
            <h3>02 / RUN A CELL — WHAT HAPPENS EACH TIME</h3>
            <div className="flow">
              <div className="flow-node">
                <BookOpen aria-hidden="true" />
                <div>
                  <strong>Notebook application</strong>
                  <small>You edit a .ipynb document</small>
                </div>
              </div>
              <div className="flow-arrow">
                <span>code →</span>
                <ArrowLeftRight aria-hidden="true" />
                <span>← results</span>
              </div>
              <div className="flow-node">
                <Cpu aria-hidden="true" />
                <div>
                  <strong>Running Python kernel</strong>
                  <small>
                    Executes code with Python from the selected environment
                  </small>
                </div>
              </div>
            </div>
            <p className="diagram-note">
              The application displays the returned output beside your code. The
              live kernel holds your variables; saving the notebook keeps its
              code, notes, and displayed results.
            </p>
          </div>
          <figcaption>
            Miniconda and conda are optional: Python + venv + pip can set up the
            same notebook tools. Colab provides a hosted runtime. The map omits
            server messaging details to keep the relationship clear.{' '}
            <a href="https://docs.jupyter.org/en/latest/projects/kernels.html">
              Jupyter kernels
            </a>{' '}
            ·{' '}
            <a href="https://docs.conda.io/projects/conda/en/latest/user-guide/tasks/manage-environments.html">
              Conda environments
            </a>{' '}
            ·{' '}
            <a href="https://research.google.com/colaboratory/faq.html">
              Colab runtimes
            </a>
          </figcaption>
        </figure>
      </section>
      <Link className="concept-banner" href="/">
        <BookOpen aria-hidden="true" />
        <div>
          <h2>Ready to run your first cell?</h2>
          <p>Choose your operating system and follow one setup path.</p>
        </div>
        <ArrowRight aria-hidden="true" />
      </Link>
    </main>
  );
}
