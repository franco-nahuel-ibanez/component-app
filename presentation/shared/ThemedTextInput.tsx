import React from 'react'
import { TextInput, TextInputProps } from 'react-native'

const ThemedTextInput = ({ className, ...rest }: TextInputProps) => {
  return (
    <TextInput
      className={`py-4 px-2 text-black dark:text-white`}
      placeholderTextColor="gray"
      {...rest}
    />

  )
}

export default ThemedTextInput