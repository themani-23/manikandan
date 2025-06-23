import { useState } from 'react'
import './App.css'

function App() {

  return (
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="max-w-5xl bg-white p-8 md:p-12">
        <div class="space-y-6">
          {/* <!-- Header --> */}
          <div class="flex items-center gap-3">
            <h1 class="text-2xl font-semibold text-gray-900">looficats</h1>
            <span class="bg-red-500 text-white text-xs px-2 py-1 rounded font-medium">saas</span>
          </div>

          {/* <!-- Introduction --> */}
          <div class="space-y-4 text-gray-700 leading-relaxed">
            <p>hi. if you're here, it's probably because you're curious about what we're building, or you're dealing with business pain points that feel impossible to solve. i'm building looficats to change that.</p>

            <p>we're a saas company focused on solving real problems for business people. not the flashy stuff that gets headlines, but the daily frustrations that eat away at productivity and sanity.</p>

            <p>our first product is <a href="#" class="text-blue-600 hover:text-blue-800 border-b border-transparent hover:border-blue-600 transition-colors">invoicesnapshot.com</a> - because invoice management shouldn't make you want to throw your laptop out the window.</p>
          </div>

          {/* <!-- Problems Section --> */}
          <div class="space-y-4">
            <p class="text-gray-700">some problems we're tackling:</p>
            <div class="text-gray-600 space-y-1 ml-4">
              <p>-manual invoice processing that takes forever</p>
              <p>-data entry errors that compound into bigger issues</p>
              <p>-lack of real-time business insights</p>
              <p>-compliance headaches that keep you up at night</p>
              <p>-workflow bottlenecks that slow everything down</p>
            </div>
          </div>

          {/* <!-- Philosophy --> */}
          <div class="space-y-4 text-gray-700">
            <p>we believe technology should make business simpler, not more complicated. every feature we build starts with a real pain point from real users.</p>

            <p>built for indian businesses, by people who understand the unique challenges here. gst compliance, multiple payment methods, diverse business structures - we get it.</p>

            <p>i'll keep updating this space as we build more solutions.</p>
          </div>

          {/* <!-- Contact --> */}
          <div class="pt-6 border-t border-gray-200">
            <p class="text-gray-700">
              want to try invoicesnapshot or share your business pain points?
            </p>
            <p>reach out: <a href="mailto:hello@looficats.com" class="text-blue-600 hover:text-blue-800 border-b border-transparent hover:border-blue-600 transition-colors">hello@looficats.com</a></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
