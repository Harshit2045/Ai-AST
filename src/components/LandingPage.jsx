import React from 'react'
import Header from './Header'
import WhatIsAiast from './WhatIsAiast'
import WhyAiastMatters from './WhyAiastMatters'
import OwaspAlignment from './OwaspAlignment'
import WhyChooseEntersoft from './WhyChooseEntersoft'
import TestingWorkflow from './TestingWorkflow'
import DeliverablesSection from './DeliverablesSection'
import CtaBanner from './CtaBanner'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-dark-blue">
      <Header />
      <div id="services">
        <WhatIsAiast />
      </div>
      <div id="why-aiast">
        <WhyAiastMatters />
      </div>
      <OwaspAlignment />
      <WhyChooseEntersoft />
      <div id="workflow">
        <TestingWorkflow />
      </div>
      <DeliverablesSection />
      <div id="contact">
        <CtaBanner />
      </div>
    </div>
  )
}

export default LandingPage

