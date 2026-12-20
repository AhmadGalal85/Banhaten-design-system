// The renderer and the editor use the same stage sizes and pixel dimensions.
export const formats = {
  landscape: { width: 1920, height: 1080, stageWidth: 480, stageHeight: 270 },
  square: { width: 1080, height: 1080, stageWidth: 360, stageHeight: 360 },
  vertical: { width: 1080, height: 1920, stageWidth: 288, stageHeight: 512 },
} as const

export type Aspect = keyof typeof formats
