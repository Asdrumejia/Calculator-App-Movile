import { globalStyles } from "@/styles/global-styles";
import { Text, type TextProps } from "react-native";


//Ejemplo de extender properties en React-Native
interface Props extends TextProps {
    // children: string;
    variant: 'h1' | 'h2';
}


const ThemeText = ({ children, variant = 'h1', ...restProps }: Props) => {
  return (
  <Text
    style={[
       { color: "white", fontFamily: 'SpaceMono' },
       variant === 'h1' && globalStyles.mainResult,
       variant === 'h2' && globalStyles.subResult,
]}
    numberOfLines={1} 
    adjustsFontSizeToFit
    {...restProps}
  >
    {children}
  </Text>
  );
};


export default ThemeText;
