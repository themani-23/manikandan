import './App.css'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-5xl bg-white p-8 md:p-12">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-gray-900">LOOFICATS</h1>
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded font-medium">saas</span>
          </div>

          {/* Intro */}
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>hi, welcome! Looficats is a SaaS startup built to solve real problems faced by businesses.</p>
            <p>we focus on simple, useful tools, not just flashy tech. our goal is to reduce everyday stress at work.</p>
            <p>our first product is <a href="#" className="text-blue-600 hover:text-blue-800 border-b border-transparent hover:border-blue-600 transition-colors">invoicesnapshot.com</a> to make invoice management quick and easy.</p>
          </div>

          {/* Problems We Solve */}
          <div className="space-y-4">
            <p className="text-gray-700">we're solving issues like:</p>
            <div className="text-gray-600 space-y-1 ml-4">
              <p>- time-consuming invoice work</p>
              <p>- data entry mistakes</p>
              <p>- no real-time business info</p>
              <p>- GST and compliance confusion</p>
              <p>- slow workflows</p>
            </div>
          </div>

          {/* Philosophy */}
          <div className="space-y-4 text-gray-700">
            <p>tech should make work easier, not harder. every feature we build is based on real problems.</p>
            <p>more tools are coming soon. stay tuned!</p>
          </div>

          {/* Contact */}
          <div className="pt-6">
            <p className="text-gray-700">
              want to try invoicesnapshot or share a problem?
            </p>
            <p>reach out <a href="mailto:hello@looficats.com" className="text-blue-600 hover:text-blue-800 border-b border-transparent hover:border-blue-600 transition-colors">hello@looficats.com</a></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
