interface ButtonProps{
   text: string;  
   backgroundColor: string; 
   width?: string;
}

export default function Button(props: ButtonProps) {
  return <button style={{backgroundColor: `${props?.backgroundColor}`}}>{props?.text}</button>;
}