'use client';
import Link from '@/components/site-link';
import { Cloud, Code2, BookOpen, Package, FileCode } from 'lucide-react';
const methodIcons = {
  colab: Cloud,
  vscode: Code2,
  lab: BookOpen,
  conda: Package,
  editor: FileCode,
};
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { ReactNode } from 'react';
type OS = 'windows' | 'macos' | 'linux';
const names = { windows: 'Windows', macos: 'macOS', linux: 'Linux' };
const links = {
  python: 'https://www.python.org/downloads/',
  vscode: 'https://code.visualstudio.com/download',
  jupyter: 'https://jupyter.org/install',
  conda: 'https://www.anaconda.com/docs/getting-started/installation',
  colab: 'https://colab.research.google.com/',
  notepad: 'https://notepad-plus-plus.org/downloads/',
};
function Code({ children }: { children: string }) {
  return (
    <pre>
      <code>{children}</code>
    </pre>
  );
}
function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li>
      <h3>{title}</h3>
      {children}
    </li>
  );
}
function FirstCell() {
  return (
    <>
      <p>
        Type this into a <strong>code cell</strong>, then press{' '}
        <kbd>Shift + Enter</kbd> or click its run button.
      </p>
      <Code>{'message = "Hello, Python!"\nprint(message)\nprint(2 + 3)'}</Code>
      <p className="success">You should see: Hello, Python! followed by 5.</p>
      <p>
        Add another code cell with <code>message.upper()</code> and run it.
        Cells share variables: run them from top to bottom after restarting the
        kernel.
      </p>
    </>
  );
}
function PythonSetup({ os }: { os: OS }) {
  return (
    <>
      {os === 'windows' ? (
        <>
          <p>
            Download the{' '}
            <a href={links.python}>
              official Python installer or Python install manager
            </a>
            . Install a stable Python 3 release (use your instructor’s version
            if specified). With the traditional installer, enable “Add
            python.exe to PATH.” With the install manager, follow its setup
            prompts to install a Python runtime.
          </p>
          <p>
            Open <strong>Command Prompt</strong> from the Start menu, then
            check:
          </p>
          <Code>py --version</Code>
          <p>
            Expect <code>Python 3.x.x</code>. These Windows commands use Command
            Prompt, not PowerShell.
          </p>
        </>
      ) : os === 'macos' ? (
        <>
          <p>
            Download the stable{' '}
            <a href="https://www.python.org/downloads/macos/">
              Python 3 macOS installer
            </a>
            , open the <code>.pkg</code> file, and follow the installer. Use
            your instructor’s version if specified. Open{' '}
            <strong>Terminal</strong> from Applications → Utilities.
          </p>
          <Code>python3 --version</Code>
          <p>
            Expect <code>Python 3.x.x</code>. Use your installed Python; do not
            remove or modify Apple’s system Python.
          </p>
        </>
      ) : (
        <>
          <p>
            Open Terminal and check <code>python3 --version</code>. Install
            Python, pip, and virtual-environment support with your
            distribution’s package manager if needed.
          </p>
          <p>
            <strong>Ubuntu / Debian:</strong>
          </p>
          <Code>
            {
              'sudo apt update\nsudo apt install python3 python3-pip python3-venv'
            }
          </Code>
          <p>
            <strong>Fedora:</strong>
          </p>
          <Code>sudo dnf install python3 python3-pip</Code>
          <p>
            Other distributions: follow your distribution’s Python package
            instructions, or choose the Miniconda path. The commands below
            assume a bash/zsh-compatible shell.
          </p>
        </>
      )}
    </>
  );
}
function Environment({ os }: { os: OS }) {
  return (
    <>
      <p>
        In {os === 'windows' ? 'Command Prompt' : 'Terminal'}, run these lines
        one at a time. Start in a folder where you can save your class work; the
        commands create a new <code>python-notebooks</code> folder.
      </p>
      <Code>{`mkdir python-notebooks\ncd python-notebooks\n${os === 'windows' ? 'py' : 'python3'} -m venv .venv\n${os === 'windows' ? '.venv\\Scripts\\activate' : 'source .venv/bin/activate'}\npython -m pip install --upgrade pip\npython -m pip install jupyterlab notebook ipykernel`}</Code>
      <p>
        The <code>.venv</code> folder keeps this project’s Python packages
        separate. Keep this terminal open. All later terminal commands in this
        path use this activated environment.
      </p>
    </>
  );
}
function LabOpen() {
  return (
    <>
      <Code>python -m jupyterlab</Code>
      <p>
        Keep the terminal running. In the browser that opens, choose{' '}
        <strong>Python 3 (ipykernel)</strong> under Notebook in the Launcher. If
        no browser opens, paste the full local URL printed in the terminal into
        your browser; keep its token private.
      </p>
      <p>
        Prefer the classic Notebook interface? Run{' '}
        <code>python -m notebook</code> instead, then choose New → Python 3.
      </p>
    </>
  );
}
function Save({ os, vs = false }: { os: OS; vs?: boolean }) {
  return (
    <>
      <p>
        Save as <code>first-notebook.ipynb</code> in your{' '}
        <code>python-notebooks</code> folder using{' '}
        {os === 'macos' ? 'Cmd' : 'Ctrl'} + S
        {!vs ? ' (rename the notebook tab if needed)' : ''}. A notebook is not a{' '}
        <code>.py</code> script.
      </p>
      {vs ? (
        <p>
          Next time, reopen this folder in VS Code, open the notebook, select
          the same <code>.venv</code> kernel, and run cells from the top.
        </p>
      ) : (
        <>
          <p>
            When finished, save your notebook, return to the terminal, press
            Ctrl + C, and confirm shutdown if asked. To return later, open a
            terminal in your project folder and run:
          </p>
          <Code>{`${os === 'windows' ? '.venv\\Scripts\\activate' : 'source .venv/bin/activate'}\npython -m jupyterlab`}</Code>
          <p>
            Open your saved notebook from the file browser and run its cells
            from top to bottom.
          </p>
        </>
      )}
    </>
  );
}
function Help({ os, cloud = false }: { os: OS; cloud?: boolean }) {
  return (
    <section className="help">
      <h2>Something not working?</h2>
      {cloud ? (
        <>
          <details>
            <summary>Colab will not connect</summary>
            <p>
              Check your internet connection and Google sign-in. School accounts
              may restrict Colab; ask your instructor or school administrator.
              Free runtime availability varies. See the{' '}
              <a href="https://research.google.com/colaboratory/faq.html">
                Colab FAQ
              </a>
              .
            </p>
          </details>
          <details>
            <summary>My uploaded files or variables disappeared</summary>
            <p>
              Runtime storage and variables are temporary. Reconnect, upload
              your files again, and rerun the notebook from the top. Save
              important results to your computer or Drive before the runtime
              ends.
            </p>
          </details>
        </>
      ) : (
        <>
          <details>
            <summary>Python or pip is not found</summary>
            <p>
              Close and reopen the terminal after installation. Check{' '}
              <code>
                {os === 'windows' ? 'py --version' : 'python3 --version'}
              </code>
              . Activate your project environment before installing packages,
              and use <code>python -m pip</code> rather than a bare pip command.{' '}
              <a href="https://docs.python.org/3/using/index.html">
                Python installation help
              </a>
              .
            </p>
          </details>
          <details>
            <summary>The virtual environment will not activate</summary>
            <p>
              Make sure the terminal is inside <code>python-notebooks</code> and
              that <code>.venv</code> exists.{' '}
              {os === 'windows'
                ? 'Use Command Prompt with .venv\\Scripts\\activate as shown; PowerShell uses different activation syntax.'
                : os === 'linux'
                  ? 'On Ubuntu/Debian, install python3-venv, then create the environment again.'
                  : 'Use source .venv/bin/activate in Terminal.'}{' '}
              <a href="https://docs.python.org/3/library/venv.html">
                Virtual environment help
              </a>
              .
            </p>
          </details>
          <details>
            <summary>No kernel, or the wrong Python is selected</summary>
            <p>
              In VS Code, choose Select Kernel → Python Environments and select
              your project’s <code>.venv</code>. If it is missing, reopen the
              project folder and restart VS Code. In the activated terminal, run{' '}
              <code>python -m pip install ipykernel</code>. In JupyterLab, use
              Kernel → Change Kernel.
            </p>
          </details>
          <details>
            <summary>
              ModuleNotFoundError or an externally-managed environment error
            </summary>
            <p>
              Install missing packages in the same environment as the notebook.
              For example, run <code>%pip install pandas</code> in a notebook
              code cell, then restart the kernel if asked. For an
              externally-managed environment error, use the virtual environment
              steps above; do not install into your system Python.
            </p>
          </details>
          <details>
            <summary>The browser cannot open localhost</summary>
            <p>
              Keep the Jupyter terminal running and use its exact URL. If the
              port is busy, run <code>python -m jupyterlab --port 8889</code>.
              On a managed computer, ask your instructor or use Colab if local
              servers are blocked.
            </p>
          </details>
        </>
      )}
      <details>
        <summary>NameError, a stuck cell, or unexpected output</summary>
        <p>
          Run cells from the top: a variable exists only after its defining cell
          runs. Interrupt a stuck cell with the stop button. Restart the
          kernel/runtime and run all cells to check that the notebook works
          without old variables. Restarting clears variables; saving keeps code
          and displayed output.
        </p>
      </details>
    </section>
  );
}
export default function Guide({ os }: { os: OS }) {
  const editor = os === 'windows' ? 'Notepad++' : 'Text editor';
  return (
    <main id="main">
      <Link className="back" href="/">
        ← All operating systems
      </Link>
      <p className="eyebrow">SETUP GUIDE / {names[os]}</p>
      <h1>Python notebooks on {names[os]}.</h1>
      <p className="lead">
        Choose one path below. Each starts from the beginning and ends with a
        working notebook. You do not need to complete all five.
      </p>
      <h2>02 / Choose your workspace</h2>
      <Tabs defaultValue="colab" className="guide-tabs">
        <TabsList aria-label="Notebook setup method">
          {[
            ['colab', 'Google Colab'],
            ['vscode', 'VS Code'],
            ['lab', 'JupyterLab'],
            ['conda', 'Miniconda'],
            ['editor', editor],
          ].map(([id, label]) => {
            const Icon = methodIcons[id as keyof typeof methodIcons];
            return (
              <TabsTrigger value={id} key={id}>
                <Icon size={20} aria-hidden="true" />
                {label}
              </TabsTrigger>
            );
          })}
        </TabsList>
        <TabsContent value="colab">
          <div className="path-head">
            <h2>Google Colab</h2>
            <p>
              No installation · Internet and Google account required · A good
              first choice
            </p>
          </div>
          <ol className="steps">
            <Step title="Open a new notebook">
              <p>
                Visit <a href={links.colab}>Google Colab</a>, sign in, and
                choose <strong>New notebook</strong> (or File → New notebook).
                Rename it <code>first-notebook.ipynb</code> by clicking the
                title.
              </p>
            </Step>
            <Step title="Connect to Python">
              <p>
                Click <strong>Connect</strong> in the upper-right corner and
                wait for the runtime to connect. Python is already installed.
                The default CPU runtime is enough for this guide.
              </p>
            </Step>
            <Step title="Run your first cells">
              <FirstCell />
            </Step>
            <Step title="Save and come back later">
              <p>
                Use File → Save, and check that the notebook has saved to Google
                Drive. For a local backup or submission, choose File → Download
                → Download .ipynb.
              </p>
              <p>
                Reopen it from Drive or Colab’s recent notebooks. For an
                instructor’s notebook, use File → Upload notebook; save a copy
                in Drive if needed. Reconnect and rerun cells from the top.
              </p>
              <p>
                Uploaded data files and installed packages belong to the
                temporary runtime. Download results you need before
                disconnecting.
              </p>
            </Step>
          </ol>
          <Help os={os} cloud />
          <div className="resources">
            <a href="https://research.google.com/colaboratory/faq.html">
              Colab help & limitations ↗
            </a>
            <a href="https://colab.research.google.com/notebooks/basic_features_overview.ipynb">
              Colab notebook tutorial ↗
            </a>
          </div>
        </TabsContent>
        <TabsContent value="vscode">
          <div className="path-head">
            <h2>VS Code</h2>
            <p>
              A local editor with notebooks, Python files, and project folders
              together.
            </p>
          </div>
          <ol className="steps">
            <Step title="Install Python">
              <PythonSetup os={os} />
            </Step>
            <Step title="Create your project and install notebook support">
              <Environment os={os} />
            </Step>
            <Step title="Install VS Code and its extensions">
              <p>
                Download <a href={links.vscode}>VS Code for {names[os]}</a> and
                install it.{' '}
                {os === 'macos'
                  ? 'Move the extracted app into Applications.'
                  : os === 'linux'
                    ? 'Choose the package for your distribution (.deb for Ubuntu/Debian, .rpm for Fedora).'
                    : 'Run the Windows installer.'}{' '}
                Open VS Code, then File → Open Folder and select{' '}
                <code>python-notebooks</code>.
              </p>
              <p>
                In Extensions, install{' '}
                <a href="https://marketplace.visualstudio.com/items?itemName=ms-python.python">
                  Python
                </a>{' '}
                and{' '}
                <a href="https://marketplace.visualstudio.com/items?itemName=ms-toolsai.jupyter">
                  Jupyter
                </a>
                , both published by Microsoft. Trust the folder you created when
                prompted.
              </p>
            </Step>
            <Step title="Create a notebook and select its kernel">
              <p>
                Choose File → New File, then save it as{' '}
                <code>first-notebook.ipynb</code>. Click{' '}
                <strong>Select Kernel</strong> at the top right → Python
                Environments → the Python inside your project’s{' '}
                <code>.venv</code> folder. If prompted to install notebook
                dependencies, accept.
              </p>
            </Step>
            <Step title="Run Python">
              <FirstCell />
            </Step>
            <Step title="Save and reopen">
              <Save os={os} vs />
            </Step>
          </ol>
          <Help os={os} />
          <div className="resources">
            <a href="https://code.visualstudio.com/docs/datascience/jupyter-notebooks">
              Official VS Code notebook guide ↗
            </a>
            <a href="https://code.visualstudio.com/docs/datascience/notebooks-kernel-management">
              Kernel selection help ↗
            </a>
          </div>
        </TabsContent>
        <TabsContent value="lab">
          <div className="path-head">
            <h2>JupyterLab / Jupyter Notebook</h2>
            <p>
              Runs on your computer and opens in your browser. No VS Code
              required.
            </p>
          </div>
          <ol className="steps">
            <Step title="Install Python">
              <PythonSetup os={os} />
            </Step>
            <Step title="Create an isolated environment">
              <Environment os={os} />
            </Step>
            <Step title="Launch Jupyter and create a notebook">
              <LabOpen />
            </Step>
            <Step title="Run Python">
              <FirstCell />
            </Step>
            <Step title="Save, stop, and reopen">
              <Save os={os} />
            </Step>
          </ol>
          <Help os={os} />
          <div className="resources">
            <a href={links.jupyter}>Jupyter installation guide ↗</a>
            <a href="https://jupyterlab.readthedocs.io/en/stable/user/notebook.html">
              Using notebooks in JupyterLab ↗
            </a>
          </div>
        </TabsContent>
        <TabsContent value="conda">
          <div className="path-head">
            <h2>Miniconda</h2>
            <p>
              An alternative Python installation with environment management. No
              separate Python download required.
            </p>
          </div>
          <ol className="steps">
            <Step title="Install Miniconda">
              <p>
                Follow the{' '}
                <a href={links.conda}>official Miniconda installation guide</a>{' '}
                for {names[os]} and your computer’s processor.{' '}
                {os === 'macos'
                  ? 'Choose Apple silicon (arm64) for M-series Macs, or an Intel installer if supported for your Mac.'
                  : os === 'windows'
                    ? 'Use the Windows installer and its recommended per-user settings.'
                    : 'Use the Linux installer matching your architecture and follow the shell initialization instructions.'}
              </p>
              <p>
                Open{' '}
                {os === 'windows'
                  ? 'Anaconda Prompt (Miniconda) from the Start menu'
                  : 'a new Terminal window after installation'}
                . Check <code>conda --version</code>. If the installer has not
                initialized your shell, follow the linked instructions before
                continuing.
              </p>
            </Step>
            <Step title="Create a class environment">
              <p>
                Run one line at a time and confirm the package installation when
                prompted. This creates a new environment called{' '}
                <code>csci384</code>.
              </p>
              <Code>
                {
                  'conda create -n csci384 python=3.12 jupyterlab notebook ipykernel\nconda activate csci384\nmkdir python-notebooks\ncd python-notebooks\njupyter lab'
                }
              </Code>
              <p>
                Python 3.12 is used here as a stable baseline; follow a
                different version if your course requires it. Read and follow
                any repository terms presented by the installer.
              </p>
            </Step>
            <Step title="Create a notebook and run Python">
              <p>
                In the JupyterLab Launcher, select Python 3 (ipykernel) under
                Notebook.
              </p>
              <FirstCell />
            </Step>
            <Step title="Save and reopen">
              <p>
                Save the notebook as <code>first-notebook.ipynb</code>. Stop
                Jupyter with Ctrl + C in its terminal when finished. Next time,
                open the same kind of terminal, navigate to your project folder,
                and run:
              </p>
              <Code>{'conda activate csci384\njupyter lab'}</Code>
              <p>
                Open your saved notebook and run its cells from the top. If you
                already use Anaconda Distribution, you can create this
                environment from Anaconda Prompt/Terminal without installing
                Miniconda again.
              </p>
            </Step>
          </ol>
          <section className="help">
            <h2>Miniconda help</h2>
            <details>
              <summary>
                conda is not recognized or packages install in the wrong place
              </summary>
              <p>
                On Windows, use Anaconda Prompt (Miniconda). On macOS/Linux,
                reopen Terminal after shell initialization. Run{' '}
                <code>conda activate csci384</code> before installing packages
                or launching Jupyter. See{' '}
                <a href="https://docs.conda.io/projects/conda/en/latest/user-guide/tasks/manage-environments.html">
                  Managing conda environments
                </a>
                .
              </p>
            </details>
          </section>
        </TabsContent>
        <TabsContent value="editor">
          <div className="path-head">
            <h2>{editor} + JupyterLab</h2>
            <p>
              Edit a .py file, then run it inside a notebook. A text editor
              alone cannot execute notebook cells.
            </p>
          </div>
          <ol className="steps">
            <Step title="Install Python and a text editor">
              <PythonSetup os={os} />
              {os === 'windows' ? (
                <p>
                  Install <a href={links.notepad}>Notepad++ for Windows</a>, or
                  use the built-in Notepad app.
                </p>
              ) : os === 'macos' ? (
                <p>
                  Use TextEdit and choose Format → Make Plain Text, or install{' '}
                  <a href={links.vscode}>VS Code</a> as your editor. Notepad++
                  has no native macOS version.
                </p>
              ) : (
                <p>
                  Use your distribution’s text editor or{' '}
                  <a href={links.vscode}>VS Code</a>. Notepad++ has no native
                  Linux version.
                </p>
              )}
            </Step>
            <Step title="Set up JupyterLab">
              <Environment os={os} />
            </Step>
            <Step title="Write a Python script">
              <p>
                In your text editor, enter the following and save it inside{' '}
                <code>python-notebooks</code> as <code>hello.py</code>. Use
                plain text, UTF-8, and make sure the name does not end in{' '}
                <code>.txt</code>.
              </p>
              <Code>{'print("Hello from my script!")\nprint(2 + 3)'}</Code>
            </Step>
            <Step title="Run your script from a notebook">
              <LabOpen />
              <p>
                Create the notebook in the same folder as <code>hello.py</code>.
                In a code cell, run:
              </p>
              <Code>%run hello.py</Code>
              <p className="success">
                You should see: Hello from my script! followed by 5.
              </p>
              <p>
                Edit the script in your editor, save it, then rerun this
                notebook cell to see your changes. Renaming a .py file to .ipynb
                does not convert it to a notebook.
              </p>
            </Step>
            <Step title="Save and reopen">
              <Save os={os} />
            </Step>
          </ol>
          <section className="help">
            <h2>Script not found?</h2>
            <p>
              Run <code>%pwd</code> and <code>%ls</code> in notebook cells to
              inspect the current folder. Move <code>hello.py</code> there,
              check spelling and the file extension, or pass its full quoted
              path to <code>%run</code>.
            </p>
          </section>
          <Help os={os} />
        </TabsContent>
      </Tabs>
      <p className="note">
        Finished? You should have a saved .ipynb file and a cell with visible
        Python output. Download or submit the notebook file requested by your
        instructor.
      </p>
    </main>
  );
}
