import dynamic from 'next/dynamic'

export const BLOCKS: { [x: string]: any } = {
  RichText: dynamic(() => import('./RichText')),
  Search: dynamic(() => import('./Search')),
  Hero: dynamic(() => import('./Hero')),
  ContactForm: dynamic(() => import('./ContactForm')),
  Map: dynamic(() => import('./Map')),
  HeroSearch: dynamic(() => import('./HeroSearch')),
  List: dynamic(() => import('./List')),
  Links: dynamic(() => import('./Links')),
  Section: dynamic(() => import('./Section')),
  SectionSlider: dynamic(() => import('./SectionSlider')),
  SectionShowCase: dynamic(() => import('./SectionShowCase')),
  SectionCTA: dynamic(() => import('./SectionCTA')),
  Margin: dynamic(() => import('./Margin')),

  // Properties
  PropertyHero: dynamic(() => import('./_properties/PropertyHero')),
  PropertyInfo: dynamic(() => import('./_properties/PropertyInfo')),
  PropertyGallery: dynamic(() => import('./_properties/PropertyGallery')),
  PropertyRelated: dynamic(() => import('./_properties/PropertyRelated')),
  PropertyMap: dynamic(() => import('./_properties/PropertyMap')),
  PropertyContact: dynamic(() => import('./_properties/PropertyContact')),

  // Agents
  AgentHero: dynamic(() => import('./_agents/AgentHero')),
  AgentContact: dynamic(() => import('./_agents/AgentContact')),
  AgentListProperties: dynamic(() => import('./_agents/AgentListProperties')),
}