import type { Car, Game, Id, Reply } from './model'

export type Page = Id | 'map' | 'journal' | 'bag' | 'settings' | 'guide' | 'restart' | 'hint'
  | 'locked' | 'awardKey' | 'awardStory' | 'ending'
export type Options = 'reduced' | 'audio' | 'glints' | 'guided'
export type Controls = {
  game: Game
  page: Page
  saved: boolean
  backTo?: Page
  show: (page?: Page, backTo?: Page) => void
  close: () => void
  back: () => void
  inspect: (id: Id) => void
  follow: () => void
  travel: (car: Car) => void
  toggle: (option: Options) => void
  solve: (id: 'key' | 'pass' | Reply) => void
  reset: () => void
}
