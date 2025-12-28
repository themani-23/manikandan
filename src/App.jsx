import './App.css'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-3xl bg-white p-8 md:p-12">
        <div className="space-y-6">

          {/* Header */}
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Manikandan P
            </h1>
            <p className="text-gray-500 mt-1">
              building useful things on the internet
            </p>
          </div>

          {/* Intro */}
          <div className="text-gray-700 leading-relaxed space-y-4">
            <p>
              hi, i’m Manikandan. i like building software that quietly makes
              work a little easier. not loud tools, not over-engineered systems —
              just things that feel obvious once they exist.
            </p>

            <p>
              i spend most of my time thinking about problems people deal with
              every day, especially around operations, finance, and internal
              workflows. if something feels repetitive, confusing, or fragile,
              i’m usually interested in fixing it.
            </p>
          </div>

          {/* Philosophy */}
          <div className="text-gray-700 leading-relaxed space-y-4">
            <p>
              i believe good software should reduce mental load. it should help
              you move faster without making you think harder. when tools do
              their job well, you almost forget they’re there.
            </p>

            <p>
              i’m currently working on a few products and experiments, learning
              in public, and iterating as i go. some ideas stick, some don’t —
              that’s part of the process.
            </p>
          </div>

          {/* Contact */}
          <div className="pt-6">
            <p className="text-gray-700">
              if something here resonates, or you just want to say hi —
            </p>
            <p>
              reach me at{" "}
              <a
                href="mailto:manikandanpmail@gmail.com"
                className="text-blue-600 hover:text-blue-800 border-b border-transparent hover:border-blue-600 transition-colors"
              >
                manikandanpmail@gmail.com
              </a>
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default App
