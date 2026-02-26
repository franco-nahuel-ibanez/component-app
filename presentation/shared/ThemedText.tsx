import React from 'react';
import { Text, TextProps } from 'react-native';

type TextType = "normal" | "h1" | "h2" | "semi-bold" | "link"

interface Props extends TextProps {
  type?: TextType;
}

const ThemedText = ({ type = "normal", children, className, ...rest }: Props) => {

  const baseThemeColor = 'text-light-text dark:text-dark-text'

  const textType = {
    normal: "text-normal",
    h1: "text-3xl",
    h2: "text-xl",
    "semi-bold": "font-bold",
    link: "font-normal underline"
  }[type]

  return (
    <Text
      className={[baseThemeColor, textType, className].join(" ")}
      {...rest}
    >
      {children}
    </Text>
  )
}

export default ThemedText