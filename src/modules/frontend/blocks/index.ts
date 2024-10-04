import dynamic from 'next/dynamic'

export const BLOCKS: { [x: string]: any } = {
  RichText: dynamic(() => import('./RichText')),
  Search: dynamic(() => import('./Search')),
  HeroSearch: dynamic(() => import('./HeroSearch')),
  List: dynamic(() => import('./List')),
  Links: dynamic(() => import('./Links')),
  Section: dynamic(() => import('./Section')),
  SectionSlider: dynamic(() => import('./SectionSlider')),
  SectionShowCase: dynamic(() => import('./SectionShowCase')),
  SectionCTA: dynamic(() => import('./SectionCTA')),
  Margin: dynamic(() => import('./Margin')),

  // Properties
  Hero: dynamic(() => import('./_properties/Hero')),
  Info: dynamic(() => import('./_properties/Info')),
  Gallery: dynamic(() => import('./_properties/Gallery')),
  Related: dynamic(() => import('./_properties/Related')),
  Map: dynamic(() => import('./_properties/Map')),
  Contact: dynamic(() => import('./_properties/Contact')),

  // Agents
  HeroAgent: dynamic(() => import('./_agents/HeroAgent')),
  ContactAgent: dynamic(() => import('./_agents/ContactAgent')),
  ListProperties: dynamic(() => import('./_agents/ListProperties')),
}