// Типы для импорта изображений
declare module '*.jpg' {
  const value: string
  export default value
}

declare module '*.jpeg' {
  const value: string
  export default value
}

declare module '*.png' {
  const value: string
  export default value
}

declare module '*.gif' {
  const value: string
  export default value
}

declare module '*.svg' {
  const value: string
  export default value
}

declare module '*.ico' {
  const value: string
  export default value
}

// Типы для импорта аудио
declare module '*.mp3' {
  const value: string
  export default value
}

declare module '*.wav' {
  const value: string
  export default value
}

declare module '*.ogg' {
  const value: string
  export default value
}

// Типы для импорта стилей
declare module '*.scss' {
  const content: { [className: string]: string }
  export default content
}

declare module '*.css' {
  const content: { [className: string]: string }
  export default content
}


