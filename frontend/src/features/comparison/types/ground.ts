export interface PracticeGround {
  id: string
  name: string
  latitude: number
  longitude: number
}

export const DEFAULT_GROUND: PracticeGround = {
  id: 'coep-college-ground',
  name: 'COEP College Ground',
  latitude: 18.5280529,
  longitude: 73.853224,
}