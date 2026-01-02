import { createFileRoute } from '@tanstack/react-router'
import Hero from '../components/landing/Hero'
import FeatureSteps from '../components/landing/FeatureSteps'
import Previews from '../components/landing/Previews'
import VendorCTA from '../components/landing/VendorCTA'

export const Route = createFileRoute('/')({ component: LandingPage })

function LandingPage() {
  return (
    <>
      <Hero />
      <FeatureSteps />
      <Previews />
      <VendorCTA />
    </>
  )
}
