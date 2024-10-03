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
}